import { pluginFetch } from "@kubb/plugin-fetch";
import { pluginMsw } from "@kubb/plugin-msw";
import { pluginTs } from "@kubb/plugin-ts";
import { defineConfig } from "kubb/config";

import input from "./openapi/attio-api.json" with { type: "json" };
import { commands } from "./openapi/commands-plugin.ts";

const baseURL = "https://api.attio.com";

export default defineConfig({
  input,
  output: { path: "./src/types/attio", clean: true },
  plugins: [
    pluginTs({ output: { path: "types.ts", mode: "file" } }),
    pluginFetch({ baseURL, output: { path: "clients.ts", mode: "file" } }),
    pluginMsw({ baseURL, output: { path: "handlers.ts", mode: "file" } }),
    commands(),
  ],
});
