# ARA 1501 — Verificador de Contrato em Linguagem Simples

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1501 logo">

> Destaca cláusulas densas e sugere reescritas em linguagem simples.

⚖️ **Ressalva honesta:** informação educativa em linguagem simples. Isto **não** substitui advogado, defensoria pública, Procon ou orientação oficial do tribunal, e não é aconselhamento jurídico para o seu caso concreto. Leis e prazos mudam e dependem dos fatos e da jurisdição — confirme com profissional qualificado ou fonte oficial antes de agir.

## O que faz

Uma folha de destaques de cláusulas: mede tamanho das frases, jargão jurídico, marcas de passiva/ressalva e GRITOS EM MAIÚSCULAS por cláusula, ordena as mais densas e propõe dicas de reescrita simples (dividir, nomear quem faz o quê, trocar jargão). Nunca muda o sentido jurídico por você — mostra onde perguntar antes de assinar.

### Destaques

- Nota de densidade 0–100 por cláusula, com motivos
- Jargões detectados em EN/PT/ES
- Dicas de reescrita, nunca edição jurídica silenciosa

## Demo (determinística, dados fictícios, data de referência 2026-12-18)

```console
$ ./bin/ara1501 demo
ARA 1501 — Verificador de Contrato em Linguagem Simples (demo, 2026-12-18)
- cláusula 3: densidade 100 (densa) ...
```

![screenshot](assets/print.png)

![chart](assets/grafico.svg)

## Como rodar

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

## API local

| Route | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1501","porta":15010}` |
| `GET /api/demo` | deterministic demo result as JSON |
| `POST /api/check` | your JSON case (see `exemplo/clausulas.json`) → plain-language result |

## Testes

```console
make check   # tests (incl. EN/PT/ES i18n + README links) + chart diff + demo + example
```

## Privacidade

Local-first and private: no account, no telemetry, no CDN, no external network.
Your case data never leaves this machine.

## Limites honestos

⚖️ **Ressalva honesta:** informação educativa em linguagem simples. Isto **não** substitui advogado, defensoria pública, Procon ou orientação oficial do tribunal, e não é aconselhamento jurídico para o seu caso concreto. Leis e prazos mudam e dependem dos fatos e da jurisdição — confirme com profissional qualificado ou fonte oficial antes de agir.

Densidade é heurística de leitura, não julgamento de validade: cláusula curta pode ser abusiva e cláusula densa pode ser justa.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
