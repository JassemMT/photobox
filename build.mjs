import esbuild from "esbuild";
import path from "node:path";

await esbuild.build({
  entryPoints: [path.resolve("src/index.ts")],
  bundle: true,
  sourcemap: true,
  target: "es2017",
  outfile: path.resolve("dist/index.js"),
  absWorkingDir: process.cwd()
});
