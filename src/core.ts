// ARA 1501 — Contract Plain-Language Checker. Local, private, zero
// dependencies. Educational readability aid: this does not replace a
// lawyer, public defender or official guidance, and never edits legal
// meaning for you.
export const ACCENT = "#38bdf8";
export const DISCLAIMER =
  "Educational plain-language information only — this does not replace a lawyer, public defender, Procon or official court guidance, and is not legal advice for your specific case.";

export class CheckError extends Error {}

const JARGON: Record<string, Record<string, string>> = {
  "hereby": { en: "by this document", pt: "por este documento", es: "por este documento" },
  "hereunder": { en: "under this contract", pt: "neste contrato", es: "en este contrato" },
  "notwithstanding": { en: "even if / despite", pt: "apesar de", es: "a pesar de" },
  "indemnify": { en: "pay for losses", pt: "indenizar / pagar prejuízos", es: "indemnizar / pagar pérdidas" },
  "hold harmless": { en: "protect from claims", pt: "isentar de reclamações", es: "eximir de reclamos" },
  "shall": { en: "must (check if it is really an obligation)", pt: "deverá (confira se é obrigação mesmo)", es: "deberá (verifique si es obligación)" },
  "outrossim": { en: "also", pt: "também", es: "también" },
  "sem prejuízo": { en: "without affecting", pt: "sem afetar", es: "sin afectar" },
  "rescisão": { en: "termination", pt: "encerramento do contrato", es: "terminación del contrato" },
  "contratante": { en: "the party hiring", pt: "quem contrata", es: "quien contrata" },
  "subsequentes": { en: "following", pt: "seguintes", es: "siguientes" },
  "decorrentes": { en: "resulting from", pt: "resultantes de", es: "resultantes de" },
  "penalidades": { en: "penalties", pt: "multas/penalidades", es: "penalidades/multas" },
  "arcar": { en: "pay / bear", pt: "pagar / assumir", es: "pagar / asumir" },
};
const HEDGES = ["any and all", "whatsoever", "including but not limited to", "in the event that", "prior to", "subsequent to", "todas as", "quaisquer", "inclusive mas não limitado"];

export interface ClauseReport {
  index: number; text: string; words: number; sentences: number;
  avg_sentence_words: number; density: number; level: string;
  jargon: { term: string; plain: Record<string, string> }[];
  hints: Record<string, string[]>;
}
export interface Report {
  agente: string; clauses: ClauseReport[]; mean_density: number;
  densest_index: number; disclaimer: string;
}

function levelOf(d: number): string {
  return d >= 65 ? "dense" : d >= 40 ? "moderate" : "plain";
}

export function checkClause(text: string, index: number): ClauseReport {
  const clean = text.trim();
  const words = clean.split(/\s+/).filter(Boolean);
  const sentences = Math.max(1, (clean.match(/[.!?;]/g) || []).length);
  const avg = words.length / sentences;
  const lower = clean.toLowerCase();
  const jargon = Object.keys(JARGON).filter((t) => lower.includes(t))
    .map((term) => ({ term, plain: JARGON[term] }));
  const capsWords = words.filter((w) => w.length > 3 && w === w.toUpperCase() && /[A-ZÀ-Ú]/.test(w)).length;
  const hedges = HEDGES.filter((h) => lower.includes(h)).length;
  const commas = (clean.match(/,/g) || []).length;
  let density = Math.min(40, avg * 1.6) + jargon.length * 9 + capsWords * 3 + hedges * 6 + Math.min(12, commas * 2);
  density = Math.round(Math.min(100, density));
  const hints: Record<string, string[]> = { en: [], pt: [], es: [] };
  if (avg > 22) {
    hints.en.push("split into shorter sentences (one idea each)");
    hints.pt.push("divida em frases mais curtas (uma ideia por frase)");
    hints.es.push("divida en frases más cortas (una idea por frase)");
  }
  if (jargon.length) {
    hints.en.push("replace jargon: " + jargon.map((j) => j.term + " → " + j.plain.en).join("; "));
    hints.pt.push("troque o jargão: " + jargon.map((j) => j.term + " → " + j.plain.pt).join("; "));
    hints.es.push("reemplace la jerga: " + jargon.map((j) => j.term + " → " + j.plain.es).join("; "));
  }
  if (capsWords > 2) {
    hints.en.push("ALL-CAPS blocks hide meaning; use bold headings instead");
    hints.pt.push("blocos em MAIÚSCULAS escondem o sentido; use títulos em negrito");
    hints.es.push("bloques en MAYÚSCULAS ocultan el sentido; use títulos en negrita");
  }
  if (!hints.en.length) {
    hints.en.push("reads plainly — still confirm amounts, dates and penalties");
    hints.pt.push("lê-se com clareza — ainda assim confira valores, datas e multas");
    hints.es.push("se lee con claridad — aun así verifique montos, fechas y multas");
  }
  return { index, text: clean, words: words.length, sentences,
    avg_sentence_words: Math.round(avg * 10) / 10, density,
    level: levelOf(density), jargon, hints };
}

export function check(input: unknown): Report {
  const obj = input as { clauses?: unknown; text?: unknown };
  let clauses: string[] = [];
  if (Array.isArray(obj?.clauses)) clauses = obj.clauses.map(String);
  else if (typeof obj?.text === "string") clauses = obj.text.split(/\n\s*\n/).filter((s) => s.trim());
  if (!clauses.length) throw new CheckError("provide {\"clauses\":[...]} or {\"text\":\"...\"}");
  const reports = clauses.map((c, i) => checkClause(c, i + 1));
  const mean = Math.round(reports.reduce((s, r) => s + r.density, 0) / reports.length);
  const densest = reports.reduce((a, b) => (b.density > a.density ? b : a)).index;
  return { agente: "ara1501", clauses: reports, mean_density: mean, densest_index: densest, disclaimer: DISCLAIMER };
}

export const DEMO = { clauses: [
  "The lessee shall hereby indemnify and hold harmless the lessor from any and all liabilities arising hereunder, notwithstanding any provision to the contrary.",
  "You may cancel within 30 days and get a full refund.",
  "O CONTRATANTE deverá, outrossim, arcar com todas as despesas decorrentes da rescisão, sem prejuízo das penalidades previstas nas cláusulas anteriores e subsequentes deste instrumento.",
]};

export function demoReport(): Report { return check(DEMO); }

export const TITLES: Record<string, string> = {
  en: "ARA 1501 — Contract Plain-Language Checker (demo, 2026-12-18)",
  pt: "ARA 1501 — Verificador de Contrato em Linguagem Simples (demo, 2026-12-18)",
  es: "ARA 1501 — Verificador de Contrato en Lenguaje Sencillo (demo, 2026-12-18)",
};
const WORD: Record<string, string> = { en: "clause", pt: "cláusula", es: "cláusula" };
const DENS: Record<string, string> = { en: "density", pt: "densidade", es: "densidad" };

export function reportText(r: Report, lang: string): string {
  const lines = [TITLES[lang] || TITLES.en];
  for (const c of r.clauses) {
    lines.push(`- ${WORD[lang]} ${c.index}: ${DENS[lang]} ${c.density} (${c.level}) · ${c.words} words · jargon: ${c.jargon.map((j) => j.term).join(", ") || "—"}`);
    for (const h of c.hints[lang] || c.hints.en) lines.push(`  · ${h}`);
  }
  lines.push(`mean density ${r.mean_density} · densest clause ${r.densest_index}`);
  lines.push("! " + DISCLAIMER);
  return lines.join("\n") + "\n";
}

export function chartSvg(): string {
  const r = demoReport();
  const rows = r.clauses.map((c, i) => {
    const y = 74 + i * 54, w = Math.max(4, Math.round(430 * c.density / 100));
    return `<text x="34" y="${y + 20}" font-size="15" fill="#cbd5e1">clause ${c.index} (${c.level})</text>` +
      `<rect x="250" y="${y}" width="${w}" height="26" rx="8" fill="${ACCENT}"/>` +
      `<text x="${262 + w}" y="${y + 19}" font-size="15" font-weight="bold" fill="#f4f6fb">${c.density}.0 /100</text>`;
  }).join("");
  const h = 90 + r.clauses.length * 54;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${h}" font-family="sans-serif">` +
    `<rect width="760" height="${h}" rx="18" fill="#0b0f1a"/>` +
    `<text x="34" y="44" font-size="22" font-weight="bold" fill="#f4f6fb">ARA 1501 — clause density (demo)</text>${rows}</svg>\n`;
}
