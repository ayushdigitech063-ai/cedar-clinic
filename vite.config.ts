// import { defineConfig } from "vite";
// import { tanstackStart } from "@tanstack/react-start/plugin/vite";
// import viteReact from "@vitejs/plugin-react";
// import tailwindcss from "@tailwindcss/vite";
// import tsConfigPaths from "vite-tsconfig-paths";
// import { nitro } from "nitro/vite";

// export default defineConfig(({ command }) => ({
//   server: {
//     proxy: {
//       "/__l5e": {
//         target: "https://cedarclinic.net",
//         changeOrigin: true,
//         secure: false,
//       },
//     },
//   },
//   plugins: [
//     tsConfigPaths(),
//     tailwindcss(),
//     tanstackStart({
//       // src/server.ts wraps the SSR entry with a friendly error page.
//       server: { entry: "server" },
//     }),
//     // Nitro produces the deployable server bundle (Vercel by default).
//     ...(command === "build" ? [nitro({ preset: process.env.NITRO_PRESET ?? "vercel" })] : []),
//     viteReact(),
//   ],
//   resolve: {
//     dedupe: ["react", "react-dom", "@tanstack/react-router", "@tanstack/react-query"],
//   },
// }));

import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

export default defineConfig(({ command }) => ({
  server: {
    watch: {
      ignored: [
        "**/OneDriveTemp/**",
        "**/.git/**",
        "**/node_modules/**",
      ],
    },
    proxy: {
      "/__l5e": {
        target: "https://cedarclinic.net",
        changeOrigin: true,
        secure: false,
      },
    },
  },

  plugins: [
    tsConfigPaths(),
    tailwindcss(),
    tanstackStart({
      server: { entry: "server" },
    }),
    ...(command === "build"
      ? [nitro({ preset: process.env.NITRO_PRESET ?? "vercel" })]
      : []),
    viteReact(),
  ],

  resolve: {
    dedupe: [
      "react",
      "react-dom",
      "@tanstack/react-router",
      "@tanstack/react-query",
    ],
  },
}));
