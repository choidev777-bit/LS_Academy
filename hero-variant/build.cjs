const esbuild = require("esbuild");

esbuild.buildSync({
  entryPoints: ["src/Page.jsx"],
  outfile: "site.js",
  bundle: true,
  nodePaths: process.env.NODE_PATH?.split(require("node:path").delimiter),
  jsx: "automatic",
  minify: true,
  legalComments: "inline",
  target: "es2022",
  define: { "process.env.NODE_ENV": '"production"' },
});
