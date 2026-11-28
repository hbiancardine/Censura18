# Cores

## Estrutura

Três camadas, todas em `tokens.json`:

1. **Primitivos** — valores crus (`black`, `white`, `yellow-500`, `gray-0`…`gray-1000`, `green-700`, `red-700`, `amber-800`, `blue-700` e tintas `-50`).
2. **Semânticos** — intenção (`bg-*`, `text-*`, `border-*`, `focus-*`, `action-*`, `promo-*`, `price-*`, status). Apontam para primitivos por alias.
3. **Componentes** — decisões específicas (`button-primary-bg`, `badge-promo-bg`, `benefits-bar-bg`, `rating-star`, `hotspot-bg`, `loyalty-card-bg`, `stepper-active`, `timeline-done`…). Apontam para semânticos.

Interfaces consomem **semânticos e de componentes**. Primitivos só dentro de tokens.

## Brand

| Token | Hex | Papel |
|---|---|---|
| `black` (C18 Black) | #111111 | texto, ação primária, superfícies invertidas |
| `white` (Pure White) | #FFFFFF | fundo predominante |
| `yellow-500` (Campaign Yellow) | #FFC400 | promoção e campanha — com moderação |

Amarelo observado no catálogo atual (amostra ≈ #FFC700). Mantido #FFC400 como proposta até aprovação.

## Neutros

Escala levemente quente, do branco ao preto: `gray-0` FFFFFF · `gray-50` F5F5F3 · `gray-100` EDEDEA · `gray-200` E0E0DC · `gray-300` D5D5D5 · `gray-400` A3A3A0 · `gray-500` 6E6E6B · `gray-600` 595959 · `gray-700` 404040 · `gray-800` 2B2B2B · `gray-900` 1C1C1C · `gray-950` 111111 · `gray-1000` 000000.

## Semânticas (validadas)

| Token | Valor proposto | Ajuste | Contraste |
|---|---|---|---|
| `success` | #166534 | mantido | 7.1:1 em branco · 6.4:1 em `success-soft` |
| `error` | #B91C1C | mantido | 6.5:1 · 5.7:1 em `error-soft` |
| `warning` | #92400E | mantido | 7.1:1 · 6.5:1 em `warning-soft` |
| `info` | #1D4ED8 | mantido | 6.7:1 · 6.0:1 em `info-soft` |

Status nunca dependem só da cor: sempre ícone + texto. Sucesso e erro também diferem em luminância suficiente para leitura em escala de cinza.

## Combinações permitidas

| Texto | Fundo | Contraste |
|---|---|---|
| `text-primary` | `bg-canvas` / `bg-subtle` / `bg-muted` / `promo-bg` | 18.9 / 17.3 / 16.1 / 11.8 |
| `text-secondary` | `bg-canvas` / `bg-subtle` / `bg-muted` | 7.0 / 6.4 / 6.0 |
| `text-tertiary` | `bg-canvas` / `bg-subtle` | 5.1 / 4.7 (não usar em `bg-muted`: 4.4) |
| `text-inverse` | `bg-inverse` / `bg-inverse-raised` | 18.9 / 17.0 |
| `text-inverse-secondary` | `bg-inverse` | 12.9 |
| `promo-on-inverse` (amarelo) | `bg-inverse` | 11.8 |
| `on-promo` (preto) | `promo-bg` / `promo-soft` | 11.8 / 17.0 |
| `border-strong` (controles) | `bg-canvas` / `bg-subtle` | 5.1 / 4.7 |
| `focus-ring` | fundos claros | ≥17; `focus-halo` branco separa em fundos escuros |

## Combinações proibidas

- `yellow-500` como texto ou ícone sobre branco (1.6:1).
- Estrelas amarelas sobre branco — use `rating-star` (preto).
- `border-default` como única delimitação de campo (1.5:1) — use `border-strong`.
- Amarelo como fundo de header, footer, página ou botão primário permanente.
- `copper-700` (observado no CTA da peça 21) em UI — reservado até decisão.

## Uso do amarelo — quando sim

Selo de desconto (`badge-promo-bg`) · faixa e contagem de campanha · destaque “Você economiza” · badge numérico de sacola/favoritos · botão `promo` apenas em contexto de campanha · marcador da categoria “Ofertas” · valor promocional sobre preto (padrão DE/POR).
