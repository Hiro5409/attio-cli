import assert from "node:assert/strict";
import { join } from "node:path";

import { ast, defineExtension, getResolver, operationKey } from "kubb/kit";
import { sample } from "openapi-sampler";

// The sampler needs the original JSON Schema and the document that owns its references.
type SourceOperation = {
  summary: string;
  requestBody?: { content: Record<string, { schema: object }> };
};
type Document = { paths: Record<string, Record<string, SourceOperation>> };

const kebab = (text: string) =>
  text
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export function commands(spec: Document) {
  return defineExtension({
    kind: "plugin",
    meta: { name: "attio-commands" },
    dependencies: { "plugin-fetch": {} },
    hooks: {
      async "kubb:plugin:visit:end"(ctx) {
        const resolver = getResolver("plugin-fetch");
        // Downloads redirect and uploads require multipart data. The CLI exchanges JSON.
        const skip = new Set(["GET /v2/files/{file_id}/download", "POST /v2/files/upload"]);
        const groups = new Map<string, Map<string, string>>();
        const tags = new Map<string, string>();
        for (const tag of ctx.meta.tags ?? []) {
          const text = (tag.description ?? "").replaceAll(/\[([^\]]+)\]\([^)]*\)/g, "$1");
          tags.set(kebab(tag.name), text.match(/^.*?\.(?=\s+[A-Z]|\s*$)/)?.[0] ?? text);
        }

        // Keep the schema's path order, with commands for each path ordered by method.
        for (const operations of Map.groupBy(ctx.operations, (op) => op.path).values()) {
          for (const op of operations.sort((a, b) =>
            String(a.method).localeCompare(String(b.method)),
          )) {
            assert(op.method, op.operationId);
            const key = op.method + " " + op.path;
            if (skip.delete(key)) continue;
            const [tag] = op.tags;
            assert(
              tag && op.tags.length === 1 && op.summary,
              key + " needs one tag and a summary.",
            );
            const responses = op.responses.filter((r) => /^[123]/.test(String(r.statusCode)));
            assert(
              responses.length &&
                responses.every(
                  (r) =>
                    String(r.statusCode).startsWith("2") &&
                    (r.content ?? []).every((m) => m.contentType === "application/json"),
                ),
              key + " needs a JSON or empty success response.",
            );
            const group = kebab(tag);
            const name = kebab(op.summary);
            const call = resolver.resolveName({
              key: operationKey(op),
              name: resolver.name(op.operationId),
            });
            const data = commandDetails(op, spec, key);
            const members = groups.get(group) ?? new Map<string, string>();
            assert(!members.has(name), key + " repeats " + group + " " + name);
            members.set(name, "operation(sdk." + call + "," + JSON.stringify(data) + ")");
            groups.set(group, members);
          }
        }
        assert.equal(skip.size, 0, "Unknown exclusions: " + [...skip].join(", "));
        const source = render(groups, tags);
        const { factory } = ast;
        const baseName = "commands.gen.ts";
        await ctx.addFile(
          factory.createFile({
            baseName,
            path: join(ctx.root, baseName),
            sources: [
              factory.createSource({ name: "groups", nodes: [factory.createText(source)] }),
            ],
          }),
        );
      },
    },
  })();
}

function commandDetails(op: ast.HttpOperationNode, spec: Document, key: string) {
  const params = op.parameters.toSorted((a, b) => a.in.localeCompare(b.in));
  const names = new Set(["body", "profile", "version", "help"]);
  const options = params.map((p) => {
    const type = p.schema.primitive;
    const flag = p.name.replaceAll("_", "-");
    assert(
      !names.has(flag) &&
        (p.in === "path" || p.in === "query") &&
        (type === "integer" || type === "string" || type === "boolean"),
      key + " cannot expose parameter " + p.name + " as a CLI option.",
    );
    names.add(flag);
    return {
      description: p.schema.description ?? "",
      in: p.in,
      name: p.name,
      required: p.required,
      type,
    };
  });
  const example = params
    .filter((p) => p.required)
    .flatMap((p) => [
      "--" + p.name.replaceAll("_", "-"),
      String(p.schema.examples?.[0] ?? "<" + p.name + ">"),
    ]);

  if (op.requestBody) {
    const media = op.requestBody.content?.find((m) => m.contentType === "application/json");
    const schema =
      spec.paths[op.path]?.[op.method.toLowerCase()]?.requestBody?.content["application/json"]
        ?.schema;
    assert(media && schema, key + " requires a JSON request body.");
    const provided = media.examples?.[0]?.value;
    example.push(
      "--body",
      JSON.stringify(
        provided === undefined ? sample(schema, { skipReadOnly: true }, spec) : provided,
      ),
    );
  }
  return {
    body: op.requestBody ? (op.requestBody.required ? "required" : "optional") : "none",
    description: op.summary,
    example,
    options,
  };
}

function render(groups: Map<string, Map<string, string>>, tags: Map<string, string>) {
  const fields = (map: ReadonlyMap<string, string>) =>
    Array.from(map, ([name, value]) => JSON.stringify(name) + ":" + value).join(",\n");
  const body = fields(
    new Map(
      Array.from(groups, ([g, members]) => [
        g,
        "{description:" +
          JSON.stringify(tags.get(g) ?? "") +
          ",commands:{" +
          fields(members) +
          "}}",
      ]),
    ),
  );
  return (
    "// Generated by Kubb. Edit openapi/commands-plugin.ts to change command generation.\nimport {operation} from '../../commands/operation.ts'\nimport * as sdk from './clients.ts'\nexport const groups={" +
    body +
    "}\n"
  );
}
