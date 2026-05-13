# Teknos · v.2.0

Revista digital sobre tecnologia e IA — **segunda versão (V2)** do projeto.

Esta é uma reinterpretação visual do mesmo conteúdo da V1, com uma identidade
**"Operating System Editorial"** — futurista, técnica, refinada — pensada para
contrastar com a V1 (que tem cara de revista impressa antiga, com Fraunces e
paleta bege/terracota).

## Diferenças entre V1 e V2

| Aspecto | V1 (`/teknos/`) | V2 (`/teknos-v2/`) |
|---|---|---|
| Aesthetic | Revista impressa, editorial clássica | Manual técnico, sistema operacional |
| Display | Fraunces (serif variable) | Bricolage Grotesque (sans variable) |
| Corpo | Geist | Inter Tight |
| Mono | Geist Mono | Geist Mono |
| Paleta | Bege papel + vermelho terracota | Off-white osso + lime ácido |
| Cantos | Levemente arredondados | Retos, hairline lines |
| Mood | Acolhedor, tátil | Preciso, instrumental |

## Stack

- HTML5 + CSS3 + JavaScript puro
- Sem frameworks, sem build, sem dependências
- Fontes via Google Fonts (`@import` no CSS)

## Estrutura

```
teknos-v2/
├── index.html               Capa do "sistema"
├── css/estilo.css           Design system completo
├── js/
│   ├── script.js            Menu mobile
│   ├── pagina02.js          Filtros de notícias
│   ├── pagina03.js          Validação de newsletter
│   ├── pagina04.js          Portais IA / Dispositivos
│   ├── pagina05.js          FAQ accordion
│   └── pagina06.js          Calculadora + gráfico
├── pages/
│   ├── pagina01.html        § 02 · Comparativo
│   ├── pagina02.html        § 03 · Notícias
│   ├── pagina03.html        § 05 · Newsletter
│   ├── pagina04.html        § 04 · Mapas (2 portais SVG)
│   ├── pagina05.html        § 07 · Assinatura
│   ├── pagina06.html        § 06 · Calculadora
│   └── pagina07.html        § 08 · Equipe
└── document/leiame.txt      Documentação detalhada
```

## Como abrir

Basta dar duplo-clique em `index.html` ou abrir no navegador.
Funciona 100% offline.

## Autor

Hermes Neto · FUMEC — Introdução à Programação Web · 2026
