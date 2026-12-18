// pagina.ts — complete trilingual EN/PT/ES page (selector + localStorage, English default).
export const I18N = {
 "en": {
  "title": "Contract Plain-Language Checker",
  "subtitle": "Highlights dense clauses and suggests plain-language rewrites.",
  "hero": "Paste clauses; each one gets a density score, the jargon found, and a calmer way to say the same thing.",
  "disclaimer": "Educational plain-language information only — this does not replace a lawyer, public defender, Procon or official court guidance, and is not legal advice for your specific case.",
  "input": "Your case as JSON (edit freely — it never leaves this machine)",
  "run": "Explain my case",
  "demo": "Load demo",
  "result": "Plain-language result",
  "note": "Highlighted = worth a second read",
  "footer": "Local & private · 127.0.0.1 only · no account, no telemetry, no cloud",
  "langLabel": "Language"
 },
 "pt": {
  "title": "Verificador de Contrato em Linguagem Simples",
  "subtitle": "Destaca cláusulas densas e sugere reescritas em linguagem simples.",
  "hero": "Cole cláusulas; cada uma recebe nota de densidade, o jargão encontrado e um jeito mais calmo de dizer o mesmo.",
  "disclaimer": "Informação educativa em linguagem simples — não substitui advogado, defensoria pública, Procon ou orientação oficial do tribunal, e não é aconselhamento jurídico para o seu caso concreto.",
  "input": "Seu caso em JSON (edite à vontade — nunca sai desta máquina)",
  "run": "Explicar meu caso",
  "demo": "Carregar demo",
  "result": "Resultado em linguagem simples",
  "note": "Destacado = merece segunda leitura",
  "footer": "Local e privado · só 127.0.0.1 · sem conta, sem telemetria, sem nuvem",
  "langLabel": "Idioma"
 },
 "es": {
  "title": "Verificador de Contrato en Lenguaje Sencillo",
  "subtitle": "Resalta cláusulas densas y sugiere reescrituras en lenguaje sencillo.",
  "hero": "Pegue cláusulas; cada una recibe nota de densidad, la jerga encontrada y una forma más clara de decir lo mismo.",
  "disclaimer": "Información educativa en lenguaje sencillo — no sustituye a un abogado, defensor público, organismo de consumo ni orientación oficial del tribunal, y no es asesoramiento jurídico para su caso concreto.",
  "input": "Su caso en JSON (edite libremente — nunca sale de esta máquina)",
  "run": "Explicar mi caso",
  "demo": "Cargar demo",
  "result": "Resultado en lenguaje sencillo",
  "note": "Resaltado = merece segunda lectura",
  "footer": "Local y privado · solo 127.0.0.1 · sin cuenta, sin telemetría, sin nube",
  "langLabel": "Idioma"
 }
};
export function paginaHtml(): string { return `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1501 — Contract Plain-Language Checker</title><style>
:root{--acc:#38bdf8;--bd:rgba(255,255,255,.14)}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,Segoe UI,Roboto,sans-serif;color:#f4f6fb;background:radial-gradient(900px 500px at 15% -10%,var(--acc)33,transparent),linear-gradient(160deg,#0b0f1a,#111827 55%,#0a0e16);min-height:100vh}
.wrap{max-width:1060px;margin:0 auto;padding:26px 18px 44px}
.top{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:18px}
.pill{display:inline-flex;gap:6px;padding:6px;border-radius:99px;background:rgba(255,255,255,.07);border:1px solid var(--bd);backdrop-filter:blur(10px)}
.pill button{border:0;border-radius:99px;padding:7px 16px;background:transparent;color:#cbd5e1;font-weight:700;cursor:pointer}
.pill button.on{background:var(--acc);color:#111827}
.card{background:rgba(255,255,255,.055);border:1px solid var(--bd);border-radius:22px;padding:24px;backdrop-filter:blur(12px);box-shadow:0 18px 50px rgba(0,0,0,.35);margin-bottom:18px}
.kicker{letter-spacing:.28em;color:var(--acc);font-weight:800;font-size:12px}h1{font-size:clamp(28px,5vw,46px);margin:.2em 0;line-height:1.08}
.sub{font-size:18px;color:#dbe4f3}.warn{border:1px solid var(--acc);background:var(--acc)1f;border-radius:16px;padding:14px 18px;font-weight:600}
label{font-weight:700;display:block;margin-bottom:8px}textarea{width:100%;min-height:190px;border-radius:14px;border:1px solid var(--bd);background:#0a0f1c;color:#e8eefc;padding:14px;font-family:ui-monospace,monospace;font-size:13.5px}
.row{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}.btn{border:0;border-radius:99px;padding:12px 22px;font-weight:800;cursor:pointer;background:var(--acc);color:#111827}.btn.ghost{background:rgba(255,255,255,.08);color:#e8eefc;border:1px solid var(--bd)}
pre{white-space:pre-wrap;word-break:break-word;background:#070b14;border:1px solid var(--bd);border-radius:14px;padding:16px;font-size:13.5px;line-height:1.55;overflow:auto}
footer{color:#94a3b8;text-align:center}
.sheet{background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,.04));border-left:6px solid var(--acc)}.hl{background:linear-gradient(90deg,transparent 0,var(--acc)55 8%,var(--acc)55 92%,transparent);border-radius:4px;padding:0 6px;color:#fff}.lines{background-image:repeating-linear-gradient(180deg,transparent 0 27px,rgba(255,255,255,.07) 27px 28px)}
</style></head><body><div class="wrap">
<div class="top"><span class="kicker">ARA 1501 · 127.0.0.1:15010</span>
<span><span data-i18n="langLabel"></span> <span class="pill" id="langs"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></span></span></div>
<div class="card sheet lines"><p class="kicker">ARA 1501</p><h1 data-i18n="title"></h1><p class="sub"><span class="hl" data-i18n="subtitle"></span></p><p data-i18n="hero"></p><p class="hl" data-i18n="note"></p></div>
<div class="card warn" data-i18n="disclaimer"></div>
<div class="card"><label for="inp" data-i18n="input"></label><textarea id="inp">{
 "clauses": [
  "The lessee shall hereby indemnify and hold harmless the lessor from any and all liabilities arising hereunder, notwithstanding any provision to the contrary.",
  "You may cancel within 30 days and get a full refund.",
  "O CONTRATANTE deverá, outrossim, arcar com todas as despesas decorrentes da rescisão, sem prejuízo das penalidades previstas nas cláusulas anteriores e subsequentes deste instrumento."
 ]
}</textarea>
<div class="row"><button class="btn" id="run" data-i18n="run"></button><button class="btn ghost" id="demo" data-i18n="demo"></button></div></div>
<div class="card"><h2 data-i18n="result"></h2><pre id="out">…</pre></div>
<footer data-i18n="footer"></footer></div>
<script>
const I18N={"en": {"title": "Contract Plain-Language Checker", "subtitle": "Highlights dense clauses and suggests plain-language rewrites.", "hero": "Paste clauses; each one gets a density score, the jargon found, and a calmer way to say the same thing.", "disclaimer": "Educational plain-language information only — this does not replace a lawyer, public defender, Procon or official court guidance, and is not legal advice for your specific case.", "input": "Your case as JSON (edit freely — it never leaves this machine)", "run": "Explain my case", "demo": "Load demo", "result": "Plain-language result", "note": "Highlighted = worth a second read", "footer": "Local & private · 127.0.0.1 only · no account, no telemetry, no cloud", "langLabel": "Language"}, "pt": {"title": "Verificador de Contrato em Linguagem Simples", "subtitle": "Destaca cláusulas densas e sugere reescritas em linguagem simples.", "hero": "Cole cláusulas; cada uma recebe nota de densidade, o jargão encontrado e um jeito mais calmo de dizer o mesmo.", "disclaimer": "Informação educativa em linguagem simples — não substitui advogado, defensoria pública, Procon ou orientação oficial do tribunal, e não é aconselhamento jurídico para o seu caso concreto.", "input": "Seu caso em JSON (edite à vontade — nunca sai desta máquina)", "run": "Explicar meu caso", "demo": "Carregar demo", "result": "Resultado em linguagem simples", "note": "Destacado = merece segunda leitura", "footer": "Local e privado · só 127.0.0.1 · sem conta, sem telemetria, sem nuvem", "langLabel": "Idioma"}, "es": {"title": "Verificador de Contrato en Lenguaje Sencillo", "subtitle": "Resalta cláusulas densas y sugiere reescrituras en lenguaje sencillo.", "hero": "Pegue cláusulas; cada una recibe nota de densidad, la jerga encontrada y una forma más clara de decir lo mismo.", "disclaimer": "Información educativa en lenguaje sencillo — no sustituye a un abogado, defensor público, organismo de consumo ni orientación oficial del tribunal, y no es asesoramiento jurídico para su caso concreto.", "input": "Su caso en JSON (edite libremente — nunca sale de esta máquina)", "run": "Explicar mi caso", "demo": "Cargar demo", "result": "Resultado en lenguaje sencillo", "note": "Resaltado = merece segunda lectura", "footer": "Local y privado · solo 127.0.0.1 · sin cuenta, sin telemetría, sin nube", "langLabel": "Idioma"}};
const KEY="ara1501-lang";let lang=localStorage.getItem(KEY)||"en";if(!I18N[lang])lang="en";
function apply(){document.documentElement.lang=lang==="pt"?"pt-BR":lang;document.title="ARA 1501 — "+I18N[lang].title;
document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=I18N[lang][el.getAttribute("data-i18n")]||"";});
document.querySelectorAll("#langs button").forEach(function(b){b.className=b.getAttribute("data-lang")===lang?"on":"";});}
document.querySelectorAll("#langs button").forEach(function(b){b.addEventListener("click",function(){lang=b.getAttribute("data-lang");localStorage.setItem(KEY,lang);apply();});});
function show(x){document.getElementById("out").textContent=typeof x==="string"?x:JSON.stringify(x,null,2);}
document.getElementById("run").addEventListener("click",function(){let body;try{body=JSON.parse(document.getElementById("inp").value);}catch(e){show("JSON error: "+e.message);return;}
fetch("/api/check",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)}).then(function(r){return r.json();}).then(show).catch(function(e){show(String(e));});});
document.getElementById("demo").addEventListener("click",function(){fetch("/api/demo").then(function(r){return r.json();}).then(show);});
apply();fetch("/api/demo").then(function(r){return r.json();}).then(show).catch(function(){});
</script></body></html>
`; }
