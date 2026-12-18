# ARA 1501 — Contract Plain-Language Checker

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1501 logo">

> Highlights dense clauses and suggests plain-language rewrites.

⚖️ **Honest disclaimer:** educational information only, in plain language. This does **not** replace a lawyer, public defender, Procon, or official court guidance, and it is not legal advice for your specific case. Laws and deadlines change and depend on facts and jurisdiction — confirm with a qualified professional or official source before acting.

## What it does

A clause highlight sheet for contracts: it measures sentence length, legal jargon, passive/hedging markers and ALL-CAPS shouting per clause, ranks the densest ones, and proposes plain-language rewrite hints (split, name who does what, replace jargon). It never changes legal meaning for you — it shows where to ask questions before signing.

### Highlights

- Per-clause density score 0–100 with reasons
- Jargon glossary hits in EN/PT/ES
- Rewrite hints, never silent legal edits

## Demo (deterministic, fictional data, reference date 2026-12-18)

```console
$ ./bin/ara1501 demo
ARA 1501 — Contract Plain-Language Checker (demo, 2026-12-18)
- clause 3: density 100 (dense) ...
```

![screenshot](assets/print.png)

![chart](assets/grafico.svg)

## Run it

TypeScript, standard library only, zero dependencies. The server binds **127.0.0.1:15010** only.

```console
./bin/ara1501 demo
./bin/ara1501 check exemplo/clausulas.json
./bin/ara1501 grafico assets/grafico.svg
./bin/ara1501 serve          # http://127.0.0.1:15010/
./bin/ara1501 --version
```

The web interface is fully trilingual (EN/PT/ES selector, preference saved in
`localStorage`, English by default). CLI accepts `--lang en|pt|es` for titles.

## Local API

| Route | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1501","porta":15010}` |
| `GET /api/demo` | deterministic demo result as JSON |
| `POST /api/check` | your JSON case (see `exemplo/clausulas.json`) → plain-language result |

## Tests

```console
make check   # tests (incl. EN/PT/ES i18n + README links) + chart diff + demo + example
```

## Privacy

Local-first and private: no account, no telemetry, no CDN, no external network.
Your case data never leaves this machine.

## Honest limits

⚖️ **Honest disclaimer:** educational information only, in plain language. This does **not** replace a lawyer, public defender, Procon, or official court guidance, and it is not legal advice for your specific case. Laws and deadlines change and depend on facts and jurisdiction — confirm with a qualified professional or official source before acting.

Density is a readability heuristic, not a validity judgment: a short clause can still be abusive and a dense one can be fair.

## License

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
