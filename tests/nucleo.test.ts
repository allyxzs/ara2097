
import { test } from "node:test";
import assert from "node:assert/strict";
import { assess, demoPayload, grade, DEMO } from "../src/nucleo.ts";
import { graficoSvg } from "../src/grafico.ts";
const base = DEMO[0];
test("peclet huge in flowing vessel", () => { assert.ok(assess(base).peclet > 1000); });
test("reynolds laminar in small vessel", () => { assert.ok(assess(base).reynolds < 1); });
test("smaller robot diffuses faster", () => {
  const a = assess({ ...base, robotNm: 50 }); const b = assess({ ...base, robotNm: 800 });
  assert.ok(Number(a.metrics[0].v) > Number(b.metrics[0].v));
});
test("passive flagged", () => { assert.ok(assess({ ...base, propulsion: "passive" }).recommendations.includes("passive")); });
test("oversized robot flagged", () => { assert.ok(assess({ ...base, vesselUm: 5, robotNm: 900 }).recommendations.includes("big")); });
test("cell repair readiness lowest", () => {
  assert.ok(assess({ ...base, mission: "cell-repair" }).readinessPct < assess({ ...base, mission: "sensing" }).readinessPct);
});
test("grades", () => { assert.equal(grade(90), "A"); assert.equal(grade(5), "E"); });
test("demo deterministic", () => { assert.deepEqual(demoPayload(), demoPayload()); assert.equal(demoPayload().items.length, 4); });
test("grafico deterministic", () => { assert.equal(graficoSvg(), graficoSvg()); assert.ok(graficoSvg().includes("#38bdf8")); });
test("fast flow lowers swim ratio", () => {
  assert.ok(assess({ ...base, flowMmS: 100 }).swimRatio < assess(base).swimRatio);
});
