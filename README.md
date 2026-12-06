# attio-cli

An unofficial CLI for the [Attio API](https://docs.attio.com/rest-api/overview). Every command is generated from Attio's OpenAPI schema and carries the name Attio's own documentation gives the operation.

## Installation

Requires Node.js 26.12.1 or newer on macOS or Linux.

```sh
npm install --global @hiro5409/attio-cli
attio-api --help
```

The command is `attio-api`, so it installs alongside `attio`, Attio's own CLI for building apps on its platform.

## Authentication

Create an access token in Attio under Workspace settings → Developers, provide it through the environment, and confirm the workspace it belongs to:

```sh
export ATTIO_ACCESS_TOKEN=…
attio-api meta identify
```

`--profile acme` reads `ATTIO_ACCESS_TOKEN_ACME` instead. The CLI stores no credentials.

## Usage

Commands follow the groups and page names of Attio's API reference: [Upsert a record](https://docs.attio.com/rest-api/endpoint-reference/records/upsert-a-record) is `attio-api records upsert-a-record`. A command's `--help` lists its options and shows an example.

```sh
attio-api objects list-objects
attio-api records upsert-a-record --object companies --matching-attribute domains \
  --body '{"data": {"values": {"name": "Example", "domains": ["example.com"]}}}'
```

Uploading and downloading files have no command.

## Output and failures

A command prints Attio's response to stdout as JSON. A failure prints a JSON object with a stable `code` to stderr and exits with one of the statuses below. Rate limits and transient failures are retried.

| Exit status | Meaning                                                                                                               |
| ----------- | --------------------------------------------------------------------------------------------------------------------- |
| 0           | Success                                                                                                               |
| 1           | Any other failure                                                                                                     |
| 2           | The command line or the access token needs fixing: `INVALID_ARGUMENT`, `AUTH_REQUIRED`, `BAD_REQUEST`, `UNAUTHORIZED` |
| 3           | The token lacks access: `FORBIDDEN`                                                                                   |
| 4           | Attio still rate limits the request after the retries: `RATE_LIMITED`                                                 |

During 0.x, a minor release may rename or regroup commands when Attio's schema does.

## Agent skill

The [attio-cli skill](skills/attio-cli/SKILL.md) is included in the npm package and can be installed with `gh skill`:

```sh
gh skill install Hiro5409/attio-cli attio-cli --agent claude-code --scope user
```

## License

[MIT](LICENSE). This project is not affiliated with Attio.
