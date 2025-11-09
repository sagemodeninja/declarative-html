import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";

export default {
  input: "src/index.ts",
  output: [
    {
      file: "dist/index.js",
      format: "esm", // ES modules
    },
    {
      file: "dist/index.cjs.js",
      format: "cjs", // CommonJS
    },
  ],
  plugins: [resolve(), typescript({ tsconfig: "./tsconfig.json" }), terser()],
};
