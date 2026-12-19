import { validateHeaderValue } from "node:http";

import { CliError, httpError, networkError, usageError } from "../errors.ts";
import {
  type ClientInstance as Client,
  createFetch,
  ResponseError,
  defaultTransport,
} from "../types/attio/.kubb/client.ts";
import { ValidationError } from "../types/attio/.kubb/standardSchema.ts";

export type Environment = Record<string, string | undefined>;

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

  const client = createFetch({
    auth: accessToken,
    headers: { Accept: "application/json" },
    retry: {
      methods: ["GET", "PUT", "DELETE", "POST", "PATCH"],
      shouldRetry({ request, response, error }) {
        // Attio leaves rate-limited requests unprocessed. Other failures can follow a successful write.
        if (request.method === "POST" || request.method === "PATCH")
          return response?.status === 429;
        if (error) return error instanceof TypeError;
        if (response?.status === 413) return response.headers.has("Retry-After");
        return undefined;
      },
    },
    transport(request) {
      // Bound each attempt, including the time spent reading its response body.
      const timeout = AbortSignal.timeout(10_000);
      const signal = request.signal ? AbortSignal.any([request.signal, timeout]) : timeout;
      return defaultTransport({ ...request, signal });
    },
  });
  client.interceptors.error.use((error) => {
    if (ResponseError.is(error)) return httpError(error.status, error.data);
    if (error instanceof ValidationError && error.status && error.status >= 400) {
      return httpError(error.status, undefined);
    }
    if (error instanceof TypeError || error.name === "TimeoutError") return networkError(error);
    return error;
  });
  return client;
}
