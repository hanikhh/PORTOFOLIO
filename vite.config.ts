import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
  base: "/PORTOFOLIO/",
  plugins: [
    tanstackStart({
      // Route the server bundle through src/server.ts for SSR error handling.
      server: { entry: "server" },
      prerender: {
        enabled: true,
      },
      pages: [{ path: "/" }],
    }),
    viteReact(),
    tailwindcss(),
    tsconfigPaths(),
    ...nitro({ preset: "node-server" }),
  ],
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts: true,
  },
});
