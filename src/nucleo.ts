
// Medical nanorobot scenario physics (educational, preclinical research only).
export interface Scenario { name?: string; mission: string; vesselUm: number; robotNm: number; propulsion: string; flowMmS: number; doseBillions: number; distanceMm: number; }
export interface Metric { k: string; v: string; }
export interface Result { name: string; score: number; grade: string; metrics: Metric[]; recommendations: string[]; peclet: number; reynolds: number; swimRatio: number; readinessPct: number; }
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));
export function grade(score: number): string { return score >= 75 ? "A" : score >= 60 ? "B" : score >= 45 ? "C" : score >= 30 ? "D" : "E"; }
const MISSION: Record<string, number> = { "drug-delivery": 0.45, "clot": 0.35, "sensing": 0.55, "cell-repair": 0.15 };
const PROP: Record<string, { speedUmS: number; maturity: number }> = {
  magnetic: { speedUmS: 50, maturity: 0.6 }, acoustic: { speedUmS: 100, maturity: 0.5 },
  chemical: { speedUmS: 20, maturity: 0.4 }, passive: { speedUmS: 0, maturity: 0.8 },
};
export function assess(s: Scenario): Result {
  const vesselUm = clamp(s.vesselUm || 50, 1, 10000);
  const robotNm = clamp(s.robotNm || 200, 5, 100000);
  const flowMmS = clamp(s.flowMmS ?? 1, 0.001, 1000);
  const prop = PROP[s.propulsion] ?? PROP.passive;
  const diffusion = 360 / robotNm; // µm²/s, Stokes-Einstein order of magnitude in plasma
  const flowUmS = flowMmS * 1000;
  const peclet = (flowUmS * vesselUm) / diffusion;
  const reynolds = (1060 * (flowMmS / 1000) * (vesselUm * 1e-6)) / 0.0035;
  const swimRatio = prop.speedUmS / flowUmS;
  const transitS = clamp(s.distanceMm || 20, 0.1, 10000) / flowMmS;
  const readinessPct = ((MISSION[s.mission] ?? 0.3) * 0.6 + prop.maturity * 0.4) * 100;
  const sizeRatio = robotNm / (vesselUm * 1000);
  const sizeFit = clamp(1 - Math.max(0, Math.log10(sizeRatio / 0.01)) / 1.3, 0.05, 1);
  const propulsionFactor = s.propulsion === "passive" ? 0.3 : clamp(0.35 + swimRatio * 6, 0, 1);
  const doseFactor = clamp(Math.log10(clamp(s.doseBillions || 1, 0.001, 1e6) + 1) / 2, 0, 1);
  const score = Math.round(100 * (0.35 * (readinessPct / 100) + 0.3 * sizeFit + 0.2 * propulsionFactor + 0.15 * doseFactor) * 10) / 10;
  const recs: string[] = [];
  if (swimRatio < 0.05 && s.propulsion !== "passive") recs.push("flow");
  if (sizeRatio > 0.05) recs.push("big");
  if (s.propulsion === "passive") recs.push("passive");
  if ((s.doseBillions || 0) > 100) recs.push("dose");
  if (recs.length === 0) recs.push("good");
  const fmt = (v: number, p = 2) => v >= 10000 ? v.toExponential(2) : v.toFixed(p);
  return { name: s.name ?? "Scenario", score, grade: grade(score), peclet, reynolds, swimRatio, readinessPct,
    metrics: [
      { k: "diffusion", v: fmt(diffusion) }, { k: "peclet", v: fmt(peclet) },
      { k: "reynolds", v: fmt(reynolds, 4) }, { k: "swim", v: fmt(swimRatio, 3) },
      { k: "transit", v: fmt(transitS, 1) }, { k: "readiness", v: fmt(readinessPct, 0) },
    ], recommendations: recs };
}
export const DEMO: Scenario[] = [
  { name: "Magnetic drug carrier", mission: "drug-delivery", vesselUm: 50, robotNm: 200, propulsion: "magnetic", flowMmS: 1, doseBillions: 10, distanceMm: 20 },
  { name: "Passive sensor dust", mission: "sensing", vesselUm: 200, robotNm: 100, propulsion: "passive", flowMmS: 5, doseBillions: 50, distanceMm: 100 },
  { name: "Acoustic clot worker", mission: "clot", vesselUm: 1000, robotNm: 800, propulsion: "acoustic", flowMmS: 50, doseBillions: 1, distanceMm: 50 },
  { name: "Cell repair dream", mission: "cell-repair", vesselUm: 10, robotNm: 500, propulsion: "chemical", flowMmS: 0.3, doseBillions: 200, distanceMm: 5 },
];
export function demoPayload() { return { agente: "ara2097", referenceDate: "2026-12-18", items: DEMO.map(assess) }; }
