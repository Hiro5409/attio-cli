import { http, HttpResponse } from "msw";
import { assert, describe, expect, test, vi } from "vite-plus/test";

import schema from "../openapi/attio-api.json" with { type: "json" };
import { main } from "./cli.ts";
import { server } from "./test/server.ts";
import { groups } from "./types/attio/commands.gen.ts";

async function run(argv: string[], env: Record<string, string | undefined> = {}) {
  const stdout: string[] = [];
  const stderr: string[] = [];
  const log = vi.spyOn(console, "log").mockImplementation((...parts) => {
    stdout.push(parts.join(" "));
  });
  const error = vi.spyOn(console, "error").mockImplementation((...parts) => {
    stderr.push(parts.join(" "));
  });
  try {
    const exitCode = await main(argv, env);
    return { exitCode, stderr: stderr.join("\n"), stdout: stdout.join("\n") };
  } finally {
    log.mockRestore();
    error.mockRestore();
  }
}

const activeToken = {
  active: true,
  aud: "5d8a1f0c-2b3e-4a6d-9c7f-0e1b2a3c4d5e",
  authorized_by_workspace_member_id: "a1b2c3d4-e5f6-4a7b-8c9d-0e1f2a3b4c5d",
  client_id: "5d8a1f0c-2b3e-4a6d-9c7f-0e1b2a3c4d5e",
  exp: null,
  iat: 1_760_270_000,
  iss: "attio.com",
  scope: "object_configuration:read record_permission:read-write",
  sub: "9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f",
  token_level: "workspace",
  token_type: "Bearer",
  workspace_id: "9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f",
  workspace_logo_url: null,
  workspace_name: "Example",
  workspace_slug: "example",
};

describe("attio-api meta identify", () => {
  test("prints the access token's workspace and scopes as JSON", async () => {
    server.use(
      http.get("https://api.attio.com/v2/self", ({ request }) =>
        request.headers.get("authorization") === "Bearer test-token"
          ? HttpResponse.json(activeToken)
          : HttpResponse.json({ active: false }),
      ),
    );

    const result = await run(["meta", "identify"], { ATTIO_ACCESS_TOKEN: "test-token" });

    expect(result).toEqual({
      exitCode: 0,
      stderr: "",
      stdout: JSON.stringify(activeToken, null, 2),
    });
  });

  test.each([
    ["--profile", "acme", "meta", "identify"],
    ["meta", "--profile", "acme", "identify"],
    ["meta", "identify", "--profile=acme"],
  ])("selects the named profile with %j", async (...argv) => {
    const tokens: (string | null)[] = [];
    server.use(
      http.get("https://api.attio.com/v2/self", ({ request }) => {
        tokens.push(request.headers.get("authorization"));
        return HttpResponse.json(activeToken);
      }),
    );

    const result = await run(argv, {
      ATTIO_ACCESS_TOKEN: "default-token",
      ATTIO_ACCESS_TOKEN_ACME: "acme-token",
    });

    expect(result.exitCode).toBe(0);
    expect(tokens).toEqual(["Bearer acme-token"]);
  });

  test("rejects a missing profile token without falling back to the default token", async () => {
    const requests: Request[] = [];
    server.use(
      http.get("https://api.attio.com/v2/self", ({ request }) => {
        requests.push(request);
        return HttpResponse.json(activeToken);
      }),
    );

    const result = await run(["meta", "identify", "--profile", "missing"], {
      ATTIO_ACCESS_TOKEN: "default-token",
      ATTIO_ACCESS_TOKEN_ACME: "acme-token",
    });

    expect(result.exitCode).toBe(2);
    expect(result.stdout).toBe("");
    expect(JSON.parse(result.stderr)).toEqual({
      error: {
        code: "AUTH_REQUIRED",
        hint: "Set ATTIO_ACCESS_TOKEN_MISSING to an Attio access token.",
        message: 'No Attio access token is configured for profile "missing".',
      },
    });
    expect(requests).toEqual([]);
  });

  test.each(["", "Acme", "acme-inc", "../acme"])(
    "rejects an invalid profile name %j before making a request",
    async (profile) => {
      const result = await run(["meta", "identify", `--profile=${profile}`], {
        ATTIO_ACCESS_TOKEN: "default-token",
      });

      expect(result.exitCode).toBe(2);
      expect(result.stdout).toBe("");
      expect(JSON.parse(result.stderr)).toMatchObject({ error: { code: "INVALID_ARGUMENT" } });
    },
  );

  test.each([
    { argv: ["meta", "identify"], variable: "ATTIO_ACCESS_TOKEN" },
    { argv: ["meta", "identify", "--profile", "acme"], variable: "ATTIO_ACCESS_TOKEN_ACME" },
  ])("does not disclose malformed $variable in errors", async ({ argv, variable }) => {
    const token = "fake-token-prefix\nfake-token-suffix";
    const result = await run(argv, { [variable]: token });

    expect(result.stderr).not.toContain("fake-token-prefix");
    expect(result.stderr).not.toContain("fake-token-suffix");
    expect(result.exitCode).toBe(2);
    expect(result.stdout).toBe("");
    expect(JSON.parse(result.stderr)).toMatchObject({ error: { code: "AUTH_REQUIRED" } });
  });

  test("asks for an access token before sending anything when none is configured", async () => {
    const result = await run(["meta", "identify"]);

    expect(result.exitCode).toBe(2);
    expect(result.stdout).toBe("");
    expect(JSON.parse(result.stderr)).toEqual({
      error: {
        code: "AUTH_REQUIRED",
        hint: "Set ATTIO_ACCESS_TOKEN to an Attio access token.",
        message: "No Attio access token is configured.",
      },
    });
  });

  test.each([
    { code: "BAD_REQUEST", exitCode: 2, hinted: true, status: 400 },
    { code: "UNAUTHORIZED", exitCode: 2, hinted: true, status: 401 },
    { code: "FORBIDDEN", exitCode: 3, hinted: true, status: 403 },
    { code: "NOT_FOUND", exitCode: 1, hinted: false, status: 404 },
    { code: "RATE_LIMITED", exitCode: 4, hinted: true, status: 429 },
    { code: "API_ERROR", exitCode: 1, hinted: false, status: 409 },
    { code: "API_ERROR", exitCode: 1, hinted: true, status: 500 },
  ])("reports HTTP $status from Attio as $code", async ({ code, exitCode, hinted, status }) => {
    server.use(
      http.get("https://api.attio.com/v2/self", () =>
        HttpResponse.json(
          {
            code: "attio_reason",
            message: "Attio explains the failure.",
            status_code: status,
            type: "attio_error_type",
          },
          { status },
        ),
      ),
    );

    const result = await run(["meta", "identify"], { ATTIO_ACCESS_TOKEN: "test-token" });

    expect(result.exitCode).toBe(exitCode);
    expect(result.stdout).toBe("");
    expect(JSON.parse(result.stderr)).toMatchObject({
      error: {
        attio: { code: "attio_reason", type: "attio_error_type" },
        code,
        message: "Attio explains the failure.",
        status,
      },
    });
    expect("hint" in JSON.parse(result.stderr).error).toBe(hinted);
  });

  test("reports a server failure without error metadata with a retry warning", async () => {
    server.use(
      http.get("https://api.attio.com/v2/self", () => HttpResponse.json({}, { status: 500 })),
    );

    const result = await run(["meta", "identify"], { ATTIO_ACCESS_TOKEN: "test-token" });

    expect(result.exitCode).toBe(1);
    expect(result.stdout).toBe("");
    expect(JSON.parse(result.stderr)).toEqual({
      error: {
        attio: {},
        code: "API_ERROR",
        hint: "A write may have reached Attio, so check before retrying.",
        message: "Attio returned HTTP 500.",
        status: 500,
      },
    });
  });

  test("prints a response that departs from the published schema as Attio returned it", async () => {
    const response = { active: true, scope: null, undocumented: "field" };
    server.use(http.get("https://api.attio.com/v2/self", () => HttpResponse.json(response)));

    const result = await run(["meta", "identify"], { ATTIO_ACCESS_TOKEN: "test-token" });

    expect(result).toEqual({ exitCode: 0, stderr: "", stdout: JSON.stringify(response, null, 2) });
  });
});

describe("attio-api", () => {
  test.each([[], ["meta"], ["meta", "identify"]])(
    "explains --profile without credentials at %j",
    async (...argv) => {
      const result = await run([...argv, "--profile", "acme", "--help"]);

      expect(result.exitCode).toBe(0);
      expect(result.stderr).toBe("");
      expect(result.stdout).toContain("--profile");
    },
  );

  test.each([
    { argv: ["meta", "identify", "--format", "table"], name: "an unknown option" },
    { argv: ["meta", "identify", "extra"], name: "an unexpected argument" },
    { argv: ["nonexistent"], name: "an unknown command" },
    { argv: [], name: "no command" },
    { argv: ["records"], name: "a group without a command" },
  ])("rejects $name as a usage error without calling Attio", async ({ argv }) => {
    const result = await run(argv, { ATTIO_ACCESS_TOKEN: "test-token" });

    expect(result.exitCode).toBe(2);
    expect(result.stdout).toBe("");
    expect(JSON.parse(result.stderr)).toMatchObject({ error: { code: "INVALID_ARGUMENT" } });
  });

  test("reports an unreadable JSON response as UNEXPECTED", async () => {
    server.use(
      http.get(
        "https://api.attio.com/v2/self",
        () => new HttpResponse("invalid-json", { headers: { "Content-Type": "application/json" } }),
      ),
    );

    const result = await run(["meta", "identify"], { ATTIO_ACCESS_TOKEN: "test-token" });

    expect(result.exitCode).toBe(1);
    expect(result.stdout).toBe("");
    expect(JSON.parse(result.stderr)).toMatchObject({ error: { code: "UNEXPECTED" } });
  });

  test("reports a failed connection separately from an Attio error", async () => {
    server.use(http.get("https://api.attio.com/v2/self", () => HttpResponse.error()));

    const result = await run(["meta", "identify"], { ATTIO_ACCESS_TOKEN: "test-token" });

    expect(result.exitCode).toBe(1);
    expect(result.stdout).toBe("");
    expect(JSON.parse(result.stderr)).toMatchObject({ error: { code: "NETWORK_ERROR" } });
  });
});

describe("attio-api files list-files", () => {
  test("sends its options as the query and prints Attio's response", async () => {
    const requests: Request[] = [];
    const files = { data: [], pagination: { next_cursor: null } };
    server.use(
      http.get("https://api.attio.com/v2/files", ({ request }) => {
        requests.push(request);
        return HttpResponse.json(files);
      }),
    );

    const result = await run(
      [
        "files",
        "list-files",
        "--object",
        "companies",
        "--record-id",
        "9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f",
        "--limit",
        "10",
      ],
      { ATTIO_ACCESS_TOKEN: "test-token" },
    );

    expect(result).toEqual({ exitCode: 0, stderr: "", stdout: JSON.stringify(files, null, 2) });
    expect(requests).toHaveLength(1);
    const [request] = requests;
    const url = new URL(request?.url ?? "");
    expect(request?.method).toBe("GET");
    expect(request?.headers.get("authorization")).toBe("Bearer test-token");
    expect(request?.headers.get("accept")).toBe("application/json");
    expect(url.origin + url.pathname).toBe("https://api.attio.com/v2/files");
    expect(Object.fromEntries(url.searchParams)).toEqual({
      limit: "10",
      object: "companies",
      record_id: "9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f",
    });
  });
});

describe("attio-api files list-files --help", () => {
  test("quotes placeholder arguments so copied examples do not redirect the shell", async () => {
    const result = await run(["files", "list-files", "--help"]);

    expect(result.exitCode).toBe(0);
    expect(result.stderr).toBe("");
    expect(result.stdout).toContain("--object '<object>' --record-id '<record_id>'");
  });
});

describe("attio-api records delete-a-record", () => {
  const recordId = "9f8e7d6c-5b4a-4c3d-8e2f-1a0b9c8d7e6f";
  const argv = ["records", "delete-a-record", "--object", "companies", "--record-id", recordId];
  const url = `https://api.attio.com/v2/objects/companies/records/${recordId}`;

  test("deletes the record", async () => {
    const sent: string[] = [];
    server.use(
      http.delete("https://api.attio.com/v2/objects/:object/records/:record_id", ({ request }) => {
        sent.push(request.url);
        return HttpResponse.json({});
      }),
    );

    const result = await run(argv, { ATTIO_ACCESS_TOKEN: "test-token" });

    expect(result.exitCode).toBe(0);
    expect(sent).toEqual([url]);
  });
});

test("prints JSON null when deleting a call recording returns 204", async () => {
  server.use(
    http.delete(
      "https://api.attio.com/v2/meetings/:meeting_id/call_recordings/:call_recording_id",
      () => new HttpResponse(null, { status: 204 }),
    ),
  );
  const result = await run(
    [
      "call-recordings",
      "delete-call-recording",
      "--meeting-id",
      "meeting",
      "--call-recording-id",
      "recording",
    ],
    { ATTIO_ACCESS_TOKEN: "test-token" },
  );
  expect(result).toEqual({ exitCode: 0, stderr: "", stdout: "null" });
});

describe("attio-api tasks list-tasks", () => {
  test.each([
    { argv: ["--is-completed"], sent: "true" },
    { argv: ["--no-is-completed"], sent: "false" },
    { argv: ["--is-completed=false"], sent: "false" },
    { argv: [], sent: null },
  ])("sends is_completed=$sent for $argv", async ({ argv, sent }) => {
    const queries: (string | null)[] = [];
    server.use(
      http.get("https://api.attio.com/v2/tasks", ({ request }) => {
        queries.push(new URL(request.url).searchParams.get("is_completed"));
        return HttpResponse.json({ data: [] });
      }),
    );

    const result = await run(["tasks", "list-tasks", ...argv], {
      ATTIO_ACCESS_TOKEN: "test-token",
    });

    expect(result.exitCode).toBe(0);
    expect(queries).toEqual([sent]);
  });
});

describe("attio-api records list-records", () => {
  test("puts the object in the path and sends the body as given", async () => {
    const requests: { body: unknown; method: string; url: string }[] = [];
    server.use(
      http.post("https://api.attio.com/v2/objects/:object/records/query", async ({ request }) => {
        requests.push({ body: await request.json(), method: request.method, url: request.url });
        return HttpResponse.json({ data: [] });
      }),
    );

    const result = await run(
      ["records", "list-records", "--object", "companies", "--body", '{"limit":5,"offset":10}'],
      { ATTIO_ACCESS_TOKEN: "test-token" },
    );

    expect(result).toEqual({
      exitCode: 0,
      stderr: "",
      stdout: JSON.stringify({ data: [] }, null, 2),
    });
    expect(requests).toEqual([
      {
        body: { limit: 5, offset: 10 },
        method: "POST",
        url: "https://api.attio.com/v2/objects/companies/records/query",
      },
    ]);
  });
});

test.each([
  {
    group: "records",
    command: "upsert-a-record",
    path: "objects/companies/records",
    args: ["--object", "companies", "--matching-attribute", "domains"],
  },
  {
    group: "activity-records",
    command: "upsert-an-activity-record",
    path: "activities/phone_calls/records",
    args: ["--activity", "phone_calls", "--matching-attribute", "timestamp"],
  },
  {
    group: "entries",
    command: "upsert-a-list-entry-by-parent",
    path: "lists/leads/entries",
    args: ["--list", "leads"],
  },
])(
  "$group $command forwards additive updates and prints the upsert result",
  async ({ group, command, path, args }) => {
    const modes: (string | null)[] = [];
    const response = { data: { upsert_result: "unchanged" } };
    server.use(
      http.put("https://api.attio.com/v2/" + path, ({ request }) => {
        modes.push(new URL(request.url).searchParams.get("multiselect_values"));
        return HttpResponse.json(response);
      }),
    );
    const result = await run(
      [group, command, ...args, "--multiselect-values", "add", "--body", "{}"],
      { ATTIO_ACCESS_TOKEN: "test-token" },
    );
    expect(modes).toEqual(["add"]);
    expect(result.exitCode).toBe(0);
    expect(JSON.parse(result.stdout)).toEqual(response);
  },
);

describe("attio-api records upsert-a-record", () => {
  test("sends values in Attio's shorthand as given, leaving their validation to Attio", async () => {
    const requests: { body: unknown; method: string; url: string }[] = [];
    server.use(
      http.put("https://api.attio.com/v2/objects/:object/records", async ({ request }) => {
        requests.push({ body: await request.json(), method: request.method, url: request.url });
        return HttpResponse.json({ code: "x", message: "stop here", type: "x" }, { status: 400 });
      }),
    );
    const body = { data: { values: { domains: ["example.com"], name: "Example", priority: "A" } } };

    await run(
      [
        "records",
        "upsert-a-record",
        "--object",
        "companies",
        "--matching-attribute",
        "domains",
        "--body",
        JSON.stringify(body),
      ],
      { ATTIO_ACCESS_TOKEN: "test-token" },
    );

    expect(requests).toEqual([
      {
        body,
        method: "PUT",
        url: "https://api.attio.com/v2/objects/companies/records?matching_attribute=domains",
      },
    ]);
  });

  test.each([
    {
      argv: ["records", "upsert-a-record", "--object", "companies", "--body", "{}"],
      name: "a missing required option",
    },
    {
      argv: [
        "records",
        "upsert-a-record",
        "--object",
        "companies",
        "--matching-attribute",
        "domains",
      ],
      name: "a missing required body",
    },
    {
      argv: [
        "records",
        "upsert-a-record",
        "--object",
        "companies",
        "--matching-attribute",
        "domains",
        "--body",
        "{not json",
      ],
      name: "a body that is not JSON",
    },
  ])("rejects $name before sending anything", async ({ argv }) => {
    const result = await run(argv, { ATTIO_ACCESS_TOKEN: "test-token" });

    expect(result.exitCode).toBe(2);
    expect(result.stdout).toBe("");
    expect(JSON.parse(result.stderr)).toMatchObject({ error: { code: "INVALID_ARGUMENT" } });
  });
});

describe("rate limiting", () => {
  const rateLimited = () =>
    HttpResponse.json(
      {
        code: "rate_limit_exceeded",
        message: "Rate limit exceeded, please try again later",
        status_code: 429,
        type: "rate_limit_error",
      },
      { headers: { "Retry-After": "0" }, status: 429 },
    );

  test("retries a read that Attio rate limited", async () => {
    let calls = 0;
    server.use(
      http.get("https://api.attio.com/v2/self", () => {
        calls += 1;
        return calls === 1 ? rateLimited() : HttpResponse.json({ active: false });
      }),
    );

    const result = await run(["meta", "identify"], { ATTIO_ACCESS_TOKEN: "test-token" });

    expect(result).toEqual({
      exitCode: 0,
      stderr: "",
      stdout: JSON.stringify({ active: false }, null, 2),
    });
    expect(calls).toBe(2);
  });

  test("retries a write that Attio rate limited, because Attio did not process it", async () => {
    let calls = 0;
    server.use(
      http.post("https://api.attio.com/v2/objects/:object/records/query", () => {
        calls += 1;
        return calls === 1 ? rateLimited() : HttpResponse.json({ data: [] });
      }),
    );

    const result = await run(["records", "list-records", "--object", "companies", "--body", "{}"], {
      ATTIO_ACCESS_TOKEN: "test-token",
    });

    expect(result.exitCode).toBe(0);
    expect(calls).toBe(2);
  });

  test("reports a write that stays rate limited as RATE_LIMITED once the retries run out", async () => {
    let calls = 0;
    server.use(
      http.post("https://api.attio.com/v2/objects/:object/records/query", () => {
        calls += 1;
        return rateLimited();
      }),
    );

    const result = await run(["records", "list-records", "--object", "companies", "--body", "{}"], {
      ATTIO_ACCESS_TOKEN: "test-token",
    });

    expect(result.exitCode).toBe(4);
    expect(JSON.parse(result.stderr)).toMatchObject({
      error: { attio: { code: "rate_limit_exceeded" }, code: "RATE_LIMITED", status: 429 },
    });
    expect(calls).toBe(3);
  });

  test("does not repeat a PATCH after a server failure, even with Retry-After", async () => {
    let calls = 0;
    server.use(
      http.patch("https://api.attio.com/v2/objects/:object/records/:record_id", () => {
        calls += 1;
        return new HttpResponse("invalid-json", {
          status: 503,
          headers: { "Content-Type": "application/json", "Retry-After": "0" },
        });
      }),
    );

    const result = await run(
      [
        "records",
        "update-a-record-append-multiselect-values",
        "--object",
        "people",
        "--record-id",
        "record",
        "--body",
        "{}",
      ],
      { ATTIO_ACCESS_TOKEN: "test-token" },
    );

    expect(calls).toBe(1);
    expect(JSON.parse(result.stderr)).toMatchObject({ error: { code: "API_ERROR", status: 503 } });
  });

  test("sends a write once when the connection fails, because Attio may have processed it", async () => {
    let calls = 0;
    server.use(
      http.post("https://api.attio.com/v2/objects/:object/records/query", () => {
        calls += 1;
        return HttpResponse.error();
      }),
    );

    const result = await run(["records", "list-records", "--object", "companies", "--body", "{}"], {
      ATTIO_ACCESS_TOKEN: "test-token",
    });

    expect(JSON.parse(result.stderr)).toMatchObject({ error: { code: "NETWORK_ERROR" } });
    expect(calls).toBe(1);
  });
});

describe("attio-api --help", () => {
  test("summarizes group descriptions without truncating abbreviations", async () => {
    const result = await run(["--help"]);

    expect(result.stdout).toMatch(
      /^\s+records\s+Records are individual instances of objects e\.g\. a specific person or company\.$/m,
    );
    expect(result.stdout).toMatch(
      /^\s+activities\s+Activities model event-based data that can be logged against a record, for example a phone call\.$/m,
    );
  });
});

describe("attio-api records upsert-a-record --help", () => {
  test("documents the body with an API reference and a quoted Attio request example", async () => {
    const result = await run(["records", "upsert-a-record", "--help"]);

    expect(result.stdout).toContain(
      "https://docs.attio.com/rest-api/endpoint-reference/records/upsert-a-record",
    );
    expect(result.stdout).toContain("attio-api records upsert-a-record");
    const body = /--body '((?:[^'\n]|'\\'')+)'/.exec(result.stdout)?.[1];
    expect(body).toBeDefined();
    expect(JSON.parse((body ?? "").replaceAll("'\\''", "'"))).toHaveProperty(
      "data.values.email_addresses",
    );
  });
});

describe("attio-api activity-records", () => {
  test.each([
    { command: "create-an-activity-record", method: "POST", options: [] },
    {
      command: "upsert-an-activity-record",
      method: "PUT",
      options: ["--matching-attribute", "timestamp"],
    },
  ])("shows creation requirements and forwards activity values with $command", async (entry) => {
    const help = await run(["activity-records", entry.command, "--help"]);

    expect(help.stdout).toContain("data.values.timestamp");
    expect(help.stdout).toContain("https://docs.attio.com/rest-api/guides/activities");

    const requests: { body: unknown; method: string; url: string }[] = [];
    server.use(
      http.all("https://api.attio.com/v2/activities/phone_calls/records", async ({ request }) => {
        requests.push({ body: await request.json(), method: request.method, url: request.url });
        return HttpResponse.json({ data: {} });
      }),
    );
    const body = {
      data: {
        values: {
          timestamp: "2026-08-14T11:50:00.000Z",
          linked_records: [
            {
              target_object: "companies",
              target_record_reference: {
                match: { domains: ["example.com"] },
                if_unmatched: "create",
                create: { name: "Example" },
              },
            },
          ],
        },
      },
    };
    const result = await run(
      [
        "activity-records",
        entry.command,
        "--activity",
        "phone_calls",
        ...entry.options,
        "--body",
        JSON.stringify(body),
      ],
      { ATTIO_ACCESS_TOKEN: "test-token" },
    );

    expect(result).toEqual({
      exitCode: 0,
      stderr: "",
      stdout: JSON.stringify({ data: {} }, null, 2),
    });
    expect(requests).toEqual([
      {
        body,
        method: entry.method,
        url:
          "https://api.attio.com/v2/activities/phone_calls/records" +
          (entry.method === "PUT" ? "?matching_attribute=timestamp" : ""),
      },
    ]);
  });
});

describe("every generated command", () => {
  const routes = new Map<string, { method: string; path: string }>();
  for (const [path, item] of Object.entries(schema.paths)) {
    for (const [method, op] of Object.entries(item)) {
      if (
        (method === "post" && path === "/v2/files/upload") ||
        (method === "get" && path === "/v2/files/{file_id}/download")
      )
        continue;
      routes.set(op.summary, { method: method.toUpperCase(), path });
    }
  }
  const commands = Object.entries(groups).flatMap(([group, members]) =>
    Object.entries(members.commands).map(([name, op]) => ({
      group,
      name,
      example: op.example,
      summary: op.description,
    })),
  );

  test("covers each JSON operation once", () => {
    expect(commands.map((c) => c.summary).sort()).toEqual([...routes.keys()].sort());
  });

  test.each(commands)(
    "attio-api $group $name sends its example to the documented endpoint",
    async (command) => {
      const route = routes.get(command.summary);
      assert.isDefined(route);
      const path = route.path.replace(/\{(\w+)\}/g, (_, key: string) => {
        const index = command.example.indexOf("--" + key.replaceAll("_", "-"));
        assert.isAtLeast(index, 0);
        const value = command.example[index + 1];
        assert.isDefined(value);
        return encodeURIComponent(value);
      });
      const requests: string[] = [];
      server.use(
        http.all("https://api.attio.com/*", ({ request }) => {
          requests.push(request.method + " " + new URL(request.url).pathname);
          return HttpResponse.json({});
        }),
      );
      const result = await run([command.group, command.name, ...command.example], {
        ATTIO_ACCESS_TOKEN: "test-token",
      });
      expect(requests).toEqual([route.method + " " + path]);
      expect(result).toEqual({ exitCode: 0, stderr: "", stdout: "{}" });
    },
  );
});
