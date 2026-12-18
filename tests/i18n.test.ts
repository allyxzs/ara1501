import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { I18N, paginaHtml } from "../src/pagina.ts";
import { criarServidor } from "../src/servidor.ts";

test("i18n dictionaries have identical keys EN/PT/ES", () => {
  const en = Object.keys(I18N.en).sort();
  for (const lang of ["pt", "es"] as const) {
    assert.deepEqual(Object.keys(I18N[lang]).sort(), en);
    for (const k of en) assert.ok((I18N[lang] as Record<string, string>)[k]);
  }
  assert.match(I18N.en.disclaimer, /does not replace a lawyer/);
  assert.match(I18N.pt.disclaimer, /não substitui advogado/);
  assert.match(I18N.es.disclaimer, /no sustituye a un abogado/);
  const html = paginaHtml();
  for (const needle of ['data-lang="en"', 'data-lang="pt"', 'data-lang="es"', "localStorage", 'lang="en"'])
    assert.ok(html.includes(needle), needle);
});

test("READMEs exist, link each other, carry disclaimer", () => {
  const files: Record<string, string> = {};
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    files[f] = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"])
      assert.ok(files[f].includes(link), f + " missing " + link);
  }
  assert.match(files["README.md"], /does \*\*not\*\* replace a lawyer/);
  assert.match(files["README.pt-BR.md"], /\*\*não\*\* substitui advogado/);
  assert.match(files["README.es.md"], /\*\*no\*\* sustituye a un abogado/);
});

test("health endpoint", async () => {
  const server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address() as { port: number };
  const res = await fetch(`http://127.0.0.1:${addr.port}/api/health`);
  const body = await res.json() as { ok: boolean; agente: string; porta: number };
  assert.deepEqual(body, { ok: true, agente: "ara1501", porta: 15010 });
  server.close();
});
