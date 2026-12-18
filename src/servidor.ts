
import { createServer, type Server } from "node:http";
import { assess, demoPayload, type Scenario } from "./nucleo.ts";
import { PAGINA } from "./pagina.ts";
export const PORT = 20970;
export function createAppServer(): Server {
  return createServer((req, res) => {
    const url = req.url ?? "/";
    const json = (code: number, v: unknown) => { res.writeHead(code, { "Content-Type": "application/json" }); res.end(JSON.stringify(v)); };
    if (req.method === "GET" && url === "/") { res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); res.end(PAGINA); return; }
    if (req.method === "GET" && url === "/api/health") { json(200, { ok: true, agente: "ara2097", porta: PORT }); return; }
    if (req.method === "GET" && url === "/api/demo") { json(200, demoPayload()); return; }
    if (req.method === "POST" && url === "/api/assess") {
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try { json(200, assess(JSON.parse(body) as Scenario)); }
        catch { json(400, { error: "invalid json" }); }
      });
      return;
    }
    json(404, { error: "not found" });
  });
}
