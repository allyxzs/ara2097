
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createAppServer } from "../src/servidor.ts";
import { PAGINA } from "../src/pagina.ts";
async function withServer(fn: (base: string) => Promise<void>) {
  const srv = createAppServer();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const addr = srv.address() as { port: number };
  try { await fn(`http://127.0.0.1:${addr.port}`); } finally { srv.close(); }
}
test("health", async () => withServer(async (b) => {
  const r = await (await fetch(b + "/api/health")).json() as any;
  assert.equal(r.ok, true); assert.equal(r.porta, 20970);
}));
test("assess api", async () => withServer(async (b) => {
  const r = await (await fetch(b + "/api/assess", { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mission: "drug-delivery", vesselUm: 50, robotNm: 200, propulsion: "magnetic", flowMmS: 1, doseBillions: 10, distanceMm: 20 }) })).json() as any;
  assert.ok(typeof r.score === "number" && r.metrics.length === 6);
}));
test("demo api", async () => withServer(async (b) => {
  const r = await (await fetch(b + "/api/demo")).json() as any;
  assert.equal(r.items.length, 4);
}));
test("page trilingual", () => {
  for (const s of ['"en":', '"pt":', '"es":', "localStorage", 'data-lang="pt"', "ara2097-lang", 'id="vessel"']) assert.ok(PAGINA.includes(s), s);
  for (const k of ['"run":', '"recs":', '"m_peclet":', '"r_flow":']) assert.equal(PAGINA.split(k).length - 1, 3, k);
});
test("readmes linked", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const t = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    assert.ok(t.includes("README.pt-BR.md") && t.includes("README.es.md"), f);
  }
});
