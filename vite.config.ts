import { fileRoutes } from "filesystem-routing/vite";
import { defineConfig, lazyPlugins } from "vite-plus";
import solid from "@solidjs/vite-plugin";
import pandacss from "@pandacss/vite";
import Icons from "unplugin-icons/vite";
import { playwright } from "vite-plus/test/browser-playwright";

export default defineConfig(({ command }) => ({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {},
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    options: { typeAware: true, typeCheck: true },
  },
  // Turnkey client mode: no index.html and no mount file — the plugin generates
  // the entries around src/App.tsx (wrapped in src/Document.tsx) and `vite build`
  // prerenders the shell into a purely static dist/client.
  plugins: lazyPlugins(() => [
    // turns css() calls into plain class strings at build time
    pandacss({ transform: command === "build" }),
    // `extensions` makes @solidjs/vite-plugin also compile the `?pick=` route
    // modules the fileRoutes plugin emits (their ids end in a query string).
    solid({ start: true, extensions: [".jsx", ".tsx"], diagnostics: true }), // add `ssr: true` for streaming SSR
    fileRoutes({ types: true }),
    Icons({ compiler: "solid", scale: 1 }),
  ]),
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 3000,
  },
  test: {
    include: ["src/**/*.test.{ts,tsx}"],
    css: true,
    browser: {
      enabled: true,
      headless: true,
      provider: playwright({
        launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH },
      }),
      instances: [{ browser: "chromium" }],
    },
  },
  build: {
    target: "esnext",
    assetsInlineLimit: 0,
  },
}));
