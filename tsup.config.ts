import { defineConfig } from "tsup";

// One config for all entries: with two, the `clean` of the first one can delete the type
// declarations that the second one has already written.
export default defineConfig({
  entry: {
    index: "src/index.ts",
    server: "src/server.ts"
  },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  // `treeshake: true` stays off: it runs Rollup, which drops "use client" from the built
  // entries. esbuild already removes unused code.
  // Code used by several entries goes into a shared chunk. Without this every entry gets its
  // own copy, and module state such as a React context exists twice.
  splitting: true,
  minify: false,
  clean: true
});
