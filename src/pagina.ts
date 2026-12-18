
import { readFileSync } from "node:fs";
export const PAGINA: string = readFileSync(new URL("./pagina.html", import.meta.url), "utf-8");
