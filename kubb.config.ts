import { pluginFetch } from "@kubb/plugin-fetch";
import { pluginTs } from "@kubb/plugin-ts";
import { defineConfig } from "kubb/config";

import input from "./openapi/attio-api.json" with { type: "json" };
import { commands } from "./openapi/commands-plugin.ts";

export default defineConfig({
  input,
  output: { path: "./src/types/attio", clean: true },
  plugins: [
    pluginTs({ output: { path: "types.ts", mode: "file" } }),
    pluginFetch({ baseURL: "https://api.attio.com", output: { path: "clients.ts", mode: "file" } }),
    commands(input),
  ],
});
