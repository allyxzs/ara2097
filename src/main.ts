
import { readFileSync } from "node:fs";
import { assess, demoPayload, type Scenario } from "./nucleo.ts";
import { graficoSvg } from "./grafico.ts";
import { createAppServer, PORT } from "./servidor.ts";
const args = process.argv.slice(2).filter((a) => !a.startsWith("--lang"));
const cmd = args[0] ?? "demo";
if (cmd === "--version" || cmd === "version") console.log("ara2097 1.0.0");
else if (cmd === "demo") console.log(JSON.stringify(demoPayload()));
else if (cmd === "grafico") process.stdout.write(graficoSvg());
else if (cmd === "assess") {
  if (!args[1]) { console.error("usage: ara2097 assess exemplo/cenarios.json"); process.exit(2); }
  const data = JSON.parse(readFileSync(args[1], "utf-8")) as Scenario | Scenario[];
  const list = Array.isArray(data) ? data : [data];
  console.log(JSON.stringify({ items: list.map(assess) }));
} else if (cmd === "serve") {
  createAppServer().listen(PORT, "127.0.0.1", () => console.log(`ARA 2097 Nanorobot Scenarios Notebook at http://127.0.0.1:${PORT}`));
} else { console.error(`unknown command: ${cmd} (demo|assess|grafico|serve|--version)`); process.exit(2); }
