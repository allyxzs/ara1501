# ARA 1501 — Verificador de Contrato en Lenguaje Sencillo

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1501 logo">

> Resalta cláusulas densas y sugiere reescrituras en lenguaje sencillo.

⚖️ **Aviso honesto:** información educativa en lenguaje sencillo. Esto **no** sustituye a un abogado, defensor público, organismo de consumo ni orientación oficial del tribunal, y no es asesoramiento jurídico para su caso concreto. Las leyes y plazos cambian y dependen de los hechos y la jurisdicción — confirme con un profesional calificado o fuente oficial antes de actuar.

## Qué hace

Una hoja de resaltado de cláusulas: mide longitud de frases, jerga jurídica, marcas pasivas y GRITOS EN MAYÚSCULAS por cláusula, ordena las más densas y propone consejos de reescritura sencilla. Nunca cambia el sentido jurídico por usted — muestra dónde preguntar antes de firmar.

### Destacados

- Nota de densidad 0–100 por cláusula, con motivos
- Jerga detectada en EN/PT/ES
- Consejos de reescritura, nunca edición jurídica silenciosa

## Demo (determinista, datos ficticios, fecha de referencia 2026-12-18)

```console
$ ./bin/ara1501 demo
ARA 1501 — Verificador de Contrato en Lenguaje Sencillo (demo, 2026-12-18)
- cláusula 3: densidad 100 (densa) ...
```

![screenshot](assets/print.png)

![chart](assets/grafico.svg)

## Cómo ejecutarlo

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

## Pruebas

```console
make check   # tests (incl. EN/PT/ES i18n + README links) + chart diff + demo + example
```

## Privacidad

Local-first and private: no account, no telemetry, no CDN, no external network.
Your case data never leaves this machine.

## Límites honestos

⚖️ **Aviso honesto:** información educativa en lenguaje sencillo. Esto **no** sustituye a un abogado, defensor público, organismo de consumo ni orientación oficial del tribunal, y no es asesoramiento jurídico para su caso concreto. Las leyes y plazos cambian y dependen de los hechos y la jurisdicción — confirme con un profesional calificado o fuente oficial antes de actuar.

La densidad es una heurística de lectura, no un juicio de validez: una cláusula corta puede ser abusiva y una densa puede ser justa.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
