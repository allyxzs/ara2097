# ARA 2097 — Cuaderno de Escenarios de Nanorrobots

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="84" alt="logo">

**Nadando contra el torrente sanguíneo: promesas, física y plazos honestos.**

## Qué hace

Un cuaderno de escenarios para nanorrobots médicos. Para una misión (entrega de fármaco, trabajo en coágulo, sensado, reparación celular), diámetro del vaso, tamaño del robot, propulsión, velocidad del flujo y dosis, calcula coeficiente de difusión, números de Péclet y Reynolds, razón nado frente a flujo, tiempo de tránsito, nota de puntería, preparación investigadora y alertas de riesgo — separando lo que la física permite hoy de la ciencia ficción. La demo evalúa cuatro escenarios fijos.

## Demo determinista (datos ficticios fijos, fecha de referencia 2026-12-18)

```sh
./bin/ara2097 demo
./bin/ara2097 assess exemplo/cenarios.json
./bin/ara2097 grafico assets/grafico.svg   # TypeScript: ./bin/ara2097 grafico > assets/grafico.svg
./bin/ara2097 --version
```

Ejemplo input (`exemplo/cenarios.json` is a JSON array; a single object also works on the API):

```json
{"mission":"drug-delivery","vesselUm":50,"robotNm":200,"propulsion":"magnetic","flowMmS":1,"doseBillions":10,"distanceMm":20}
```

## Captura

![print](assets/print.png)

## Gráfico (generado por el propio código)

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```sh
make check     # tests + deterministic chart diff + demo + example
make serve     # http://127.0.0.1:20970
```

Interface: dark premium dashboard, **bloodstream swimmer**, accent `#38bdf8`. Full UI in English / Português / Español with a visible selector, saved preference (localStorage), English by default.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara2097","porta":20970}`
- `GET /api/demo` → deterministic demo JSON
- `POST /api/assess` → JSON body like the example above; returns the computed result with score, grade and recommendation codes.

## Pruebas

```sh
make test
```

Tests cover the core math, edge cases, the HTTP API, and the three languages (same i18n keys in EN/PT/ES, selector + localStorage, the three READMEs linked).

## Privacidad

Local primero: escucha solo en `127.0.0.1:20970`, sin red externa, sin CDN, sin telemetría, solo biblioteca estándar, cero dependencias. Tus entradas nunca salen de esta máquina.

## Límites honestos

Límite honesto: los nanorrobots médicos son investigación preclínica. Este cuaderno es física educativa, no consejo médico, diagnóstico ni guía de tratamiento; nada de esto está disponible como terapia. Habla con clínicos cualificados para cualquier decisión de salud.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
