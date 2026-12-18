// main.ts — CLI: demo | check <file.json> | grafico | serve | --version [--lang en|pt|es]
import { readFileSync } from "node:fs";
import { check, demoReport, chartSvg, reportText } from "./core.ts";
import { servir } from "./servidor.ts";

const args = process.argv.slice(2);
let lang = "en";
const rest: string[] = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--lang" && args[i + 1]) lang = args[++i];
  else rest.push(args[i]);
}
if (!["en", "pt", "es"].includes(lang)) lang = "en";
const cmd = rest[0] || "demo";
try {
  if (cmd === "--version" || cmd === "version") console.log("ara1501 1.0.0");
  else if (cmd === "demo") process.stdout.write(reportText(demoReport(), lang));
  else if (cmd === "check") {
    if (!rest[1]) { console.error("usage: ara1501 check exemplo/clausulas.json"); process.exit(2); }
    process.stdout.write(reportText(check(JSON.parse(readFileSync(rest[1], "utf-8"))), lang));
  } else if (cmd === "grafico") process.stdout.write(chartSvg());
  else if (cmd === "serve") servir();
  else { console.error("commands: demo | check <file.json> | grafico | serve | --version [--lang en|pt|es]"); process.exit(2); }
} catch (e) {
  console.error(e instanceof Error ? e.message : String(e));
  process.exit(1);
}
