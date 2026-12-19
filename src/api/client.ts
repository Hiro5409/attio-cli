import { validateHeaderValue } from "node:http";

import ky, { isHTTPError, isNetworkError, isTimeoutError, type RetryOptions } from "ky";

import { CliError, httpError, networkError, usageError } from "../errors.ts";
import {
  type ClientInstance as Client,
  createFetch,
  toRequestInit,
} from "../types/attio/.kubb/client.ts";

export type Environment = Record<string, string | undefined>;

/** The methods Ky does not repeat by default, because repeating them is not safe in general. */
const WRITE_METHODS = new Set(["PATCH", "POST"]);

/** Attio does not process a rate-limited request, so that is the one failure after which a write is repeated. */
const writeRetry: RetryOptions = {
  methods: ["patch", "post"],
  shouldRetry: ({ error }) => isHTTPError(error) && error.response.status === 429,
};

/** Sends a request through Ky for its timeout and its retries. */
async function send(request: Request): Promise<Response> {
  const pending = ky(request, WRITE_METHODS.has(request.method) ? { retry: writeRetry } : {});
  // Ky's timeout covers a body only when Ky reads it, so the body is read here and handed on whole.
  const [response, body] = await Promise.all([pending, pending.text()]);
  return new Response(body || null, response);
}

export function attioClient(env: Environment, profile?: string): Client {
  if (profile !== undefined && !/^[a-z][a-z0-9_]*$/.test(profile)) {
    throw usageError(
      "--profile must start with a lowercase letter and contain only lowercase letters, digits, or underscores.",
    );
  }
  const variable =
    profile === undefined ? "ATTIO_ACCESS_TOKEN" : `ATTIO_ACCESS_TOKEN_${profile.toUpperCase()}`;
  const accessToken = env[variable]?.trim();
  if (!accessToken) {
    throw new CliError(
      profile === undefined
        ? "No Attio access token is configured."
        : `No Attio access token is configured for profile "${profile}".`,
      {
        code: "AUTH_REQUIRED",
        exitCode: 2,
        hint: `Set ${variable} to an Attio access token.`,
      },
    );
  }

  try {
    validateHeaderValue("Authorization", `Bearer ${accessToken}`);
  } catch {
    // Header errors can contain the credential, so report only its variable name.
    throw new CliError(`Invalid Attio access token in ${variable}.`, {
      code: "AUTH_REQUIRED",
      exitCode: 2,
      hint: `Replace ${variable} with a valid Attio access token.`,
    });
  }

  return createFetch({
    headers: { Accept: "application/json", Authorization: "Bearer " + accessToken },
    async transport(input) {
      const request = new Request(input.url, toRequestInit(input));
      try {
        const response = await send(request);
        return { request, response, webResponse: response };
      } catch (error) {
        if (isHTTPError(error)) throw httpError(error.response.status, error.data);
        if (isNetworkError(error) || isTimeoutError(error)) throw networkError(error);
        throw error;
      }
    },
  });
}
