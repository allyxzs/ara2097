# ARA 2097 — Caderno de Cenários de Nanorrobôs

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="84" alt="logo">

**Nadando contra a corrente sanguínea: promessas, física e prazos honestos.**

## O que faz

Um caderno de cenários para nanorrobôs médicos. Para uma missão (entrega de fármaco, trabalho em coágulo, sensoriamento, reparo celular), diâmetro do vaso, tamanho do robô, propulsão, velocidade do fluxo e dose, calcula coeficiente de difusão, números de Péclet e Reynolds, razão nado versus fluxo, tempo de trânsito, nota de mira, prontidão de pesquisa e alertas de risco — separando o que a física permite hoje da ficção científica. A demo avalia quatro cenários fixos.

## Demo determinística (dados fictícios fixos, data de referência 2026-12-18)

```sh
./bin/ara2097 demo
./bin/ara2097 assess exemplo/cenarios.json
./bin/ara2097 grafico assets/grafico.svg   # TypeScript: ./bin/ara2097 grafico > assets/grafico.svg
./bin/ara2097 --version
```

Exemplo input (`exemplo/cenarios.json` is a JSON array; a single object also works on the API):

```json
{"mission":"drug-delivery","vesselUm":50,"robotNm":200,"propulsion":"magnetic","flowMmS":1,"doseBillions":10,"distanceMm":20}
```

## Print

![print](assets/print.png)

## Gráfico (gerado pelo próprio código)

![grafico](assets/grafico.svg)

## Como rodar

```sh
make check     # tests + deterministic chart diff + demo + example
make serve     # http://127.0.0.1:20970
```

Interface: dark premium dashboard, **bloodstream swimmer**, accent `#38bdf8`. Full UI in English / Português / Español with a visible selector, saved preference (localStorage), English by default.

## API

- `GET /api/health` → `{"ok":true,"agente":"ara2097","porta":20970}`
- `GET /api/demo` → deterministic demo JSON
- `POST /api/assess` → JSON body like the example above; returns the computed result with score, grade and recommendation codes.

## Testes

```sh
make test
```

Tests cover the core math, edge cases, the HTTP API, and the three languages (same i18n keys in EN/PT/ES, selector + localStorage, the three READMEs linked).

## Privacidade

Local primeiro: escuta só em `127.0.0.1:20970`, sem rede externa, sem CDN, sem telemetria, só biblioteca padrão, zero dependências. Suas entradas nunca saem desta máquina.

## Limites honestos

Limite honesto: nanorrobôs médicos são pesquisa pré-clínica. Este caderno é física educacional, não aconselhamento médico, diagnóstico ou orientação de tratamento; nada aqui está disponível como terapia. Fale com clínicos qualificados para qualquer decisão de saúde.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
