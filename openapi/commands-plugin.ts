import assert from "node:assert/strict";
import { join } from "node:path";

import { ast, defineExtension, getResolver, operationKey } from "kubb/kit";
import { sample } from "openapi-sampler";
import * as v from "valibot";

const BodySchema = v.custom<Parameters<typeof sample>[0]>(
  (input) => typeof input === "object" && input !== null,
);

/** What the generator reads from the schema itself; the rest is kept for resolving references. */
const Spec = v.looseObject({
  paths: v.record(
    v.string(),
    v.record(
      v.string(),
      v.object({
        tags: v.strictTuple([v.string()]),
        summary: v.string(),
        responses: v.record(
          v.string(),
          v.object({ content: v.optional(v.record(v.string(), v.unknown())) }),
        ),
        parameters: v.optional(
          v.array(
            v.object({
              name: v.string(),
              description: v.optional(v.string()),
              in: v.picklist(["path", "query"]),
              required: v.optional(v.boolean()),
              schema: v.object({
                description: v.optional(v.string()),
                example: v.optional(v.unknown()),
                type: v.union([v.string(), v.array(v.string())]),
              }),
            }),
          ),
        ),
        requestBody: v.optional(
          v.object({
            required: v.optional(v.boolean()),
            content: v.object({
              "application/json": v.optional(
                v.object({
                  example: v.optional(v.unknown()),
                  examples: v.optional(v.record(v.string(), v.object({ value: v.unknown() }))),
                  schema: BodySchema,
                }),
              ),
            }),
          }),
        ),
      }),
    ),
  ),
  tags: v.optional(v.array(v.object({ description: v.optional(v.string()), name: v.string() }))),
});

export function commands() {
  return defineExtension({
    kind: "plugin",
    meta: { name: "attio-commands" },
    dependencies: { "plugin-fetch": {} },
    hooks: {
      async "kubb:plugin:visit:end"(ctx) {
        const resolver = getResolver("plugin-fetch");
        const symbols = new Map<string, string>();
        for (const node of ctx.operations) {
          assert(node.method, node.operationId);
          const key = node.method.toUpperCase() + " " + node.path;
          assert(!symbols.has(key), "Duplicate operation: " + key);
          symbols.set(
            key,
            resolver.resolveName({
              key: operationKey(node),
              name: resolver.name(node.operationId),
            }),
          );
        }
        const source = render(v.parse(Spec, ctx.config.input), symbols);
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

function render(spec: v.InferOutput<typeof Spec>, symbols: ReadonlyMap<string, string>) {
  // Downloads redirect and uploads require multipart data. The CLI exchanges JSON.
  const skip = new Set(["GET /v2/files/{file_id}/download", "POST /v2/files/upload"]);
  const kebab = (s: string) =>
    s
      .toLowerCase()
      .replaceAll(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  const groups = new Map<string, Map<string, string>>();
  const tags = new Map<string, string>();
  for (const tag of spec.tags ?? []) {
    const text = (tag.description ?? "").replaceAll(/\[([^\]]+)\]\([^)]*\)/g, "$1");
    tags.set(kebab(tag.name), text.match(/^.*?\.(?=\s+[A-Z]|\s*$)/)?.[0] ?? text);
  }
  for (const [path, item] of Object.entries(spec.paths))
    for (const [method, op] of Object.entries(item).sort(([a], [b]) => a.localeCompare(b))) {
      const key = method.toUpperCase() + " " + path;
      if (skip.delete(key)) continue;

      assert(op.summary, `${key} needs a summary to name its command.`);
      const ok = Object.entries(op.responses).filter(([status]) => /^[123]/.test(status));
      assert(
        ok.length &&
          ok.every(
            ([status, r]) =>
              status.startsWith("2") &&
              Object.keys(r.content ?? {}).every((m) => m === "application/json"),
          ),
        `${key} needs a JSON or empty success response.`,
      );
      const group = kebab(op.tags[0]);
      const name = kebab(op.summary);
      const call = symbols.get(key);
      assert(call, `No Fetch client for ${key}`);
      const params = (op.parameters ?? []).sort((a, b) => a.in.localeCompare(b.in));
      const names = new Set(["body", "profile", "version", "help"]);
      const options = params.map((p) => {
        const type = [p.schema.type].flat().filter((t) => t !== "null");
        assert(
          !names.has(p.name) &&
            type.length === 1 &&
            type[0] !== undefined &&
            ["string", "integer", "boolean"].includes(type[0]),
          `${key} cannot expose ${p.in} parameter "${p.name}" as a CLI option.`,
        );
        names.add(p.name);
        return {
          description: p.description ?? p.schema.description ?? "",
          in: p.in,
          name: p.name,
          required: p.required ?? false,
          type: type[0],
        };
      });
      const example = params
        .filter((p) => p.required)
        .flatMap((p) => [
          "--" + p.name.replaceAll("_", "-"),
          String(p.schema.example ?? "<" + p.name + ">"),
        ]);
      const media = op.requestBody?.content["application/json"];
      if (op.requestBody) assert(media, `${key} requires a JSON request body.`);
      if (media) {
        const provided =
          media.example !== undefined
            ? media.example
            : Object.values(media.examples ?? {})[0]?.value;
        example.push(
          "--body",
          JSON.stringify(
            provided === undefined ? sample(media.schema, { skipReadOnly: true }, spec) : provided,
          ),
        );
      }
      const data = {
        body: media ? (op.requestBody?.required ? "required" : "optional") : "none",
        description: op.summary,
        example,
        options,
      };
      const members = groups.get(group) ?? new Map<string, string>();
      assert(!members.has(name), key + " repeats " + group + " " + name);
      members.set(name, "operation(sdk." + call + "," + JSON.stringify(data) + ")");
      groups.set(group, members);
    }
  assert.equal(skip.size, 0, "Unknown exclusions: " + [...skip].join(", "));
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
