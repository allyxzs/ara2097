
import { DEMO, assess } from "./nucleo.ts";
export function graficoSvg(): string {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="460" viewBox="0 0 900 460"><rect width="900" height="460" fill="#0b1220"/><text x="40" y="52" fill="#e8f2fb" font-family="sans-serif" font-size="28" font-weight="bold">ARA 2097 · Targeting score by nanorobot scenario</text>`;
  DEMO.forEach((sc, i) => {
    const r = assess(sc); const y = 100 + i * 84;
    s += `<text x="40" y="${y}" fill="#a9c2d8" font-family="sans-serif" font-size="19">${sc.name} (${sc.mission})</text><rect x="40" y="${y + 10}" width="560" height="26" rx="13" fill="#ffffff22"/><rect x="40" y="${y + 10}" width="${Math.round(r.score * 5.6)}" height="26" rx="13" fill="#38bdf8"/><text x="620" y="${y + 32}" fill="#38bdf8" font-family="sans-serif" font-size="24" font-weight="bold">${r.score.toFixed(1)} (${r.grade})</text>`;
  });
  s += `<text x="40" y="440" fill="#7d97ad" font-family="sans-serif" font-size="15">Deterministic demo · reference 2026-12-18 · preclinical research, not medical advice</text></svg>\n`;
  return s;
}
