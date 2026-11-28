# Espaço, grid e forma

## Espaçamento

Escala única de 4px: `space-1` 4 · `space-2` 8 · `space-3` 12 · `space-4` 16 · `space-6` 24 · `space-8` 32 · `space-12` 48 · `space-16` 64 · `space-24` 96.

- Dentro de um grupo (preço + parcelas): `space-1`/`space-2`.
- Padding de cards e campos: `space-3`/`space-4`.
- Entre blocos: `space-8`. Entre seções: `space-12` (mobile) / `space-16` (desktop). Respiro editorial: `space-24`.

## Grid e breakpoints

| Faixa | Breakpoint | Colunas | Margem | Gutter |
|---|---|---|---|---|
| Mobile | `bp-mobile` 360 → 767 | 4 | 16 | 16 |
| Tablet | `bp-tablet` 768 → 1023 | 8 | 24 | 16 |
| Desktop | `bp-desktop` 1024+ | 12 | 48 (32 até 1279) | 24 |
| Largura máx. | `bp-wide` 1440 | — | `content-max` | — |

Grids de produto: 2 col (mobile), 3 (tablet), 4 (desktop); vitrines compactas até 6.

## Border radius

Visual editorial e comercial, sem a estética arredondada de SaaS:

- `radius-none` 0 — padrão: imagens, cards de produto, banners, cards de loja.
- `radius-sm` 4 — botões, inputs, chips, badges, toasts.
- `radius-md` 8 — modal, bottom sheet (topo), popovers.
- `radius-lg` 12 — **exceção** do cartão Clube C18.
- `radius-full` — só círculos (radio, swatch, hotspot, avatar).

## Bordas

`border-width-hairline` 1px para divisores (`border-subtle`) e cards (`border-default`); `border-width-control` 1.5px em controles (`border-strong`); `border-width-selected` 2px para seleção (`border-selected`) e foco.

## Sombras

Discretas e funcionais: `shadow-sm` (header fixo), `shadow-md` (popovers, autocomplete, mega menu, toast), `shadow-lg` (modal, drawer, sheet). Cards de produto e conteúdo **não** usam sombra — separação por espaço e fio.

## Camadas

`z-sticky` 100 · `z-dropdown` 200 · `z-overlay` 300 · `z-toast` 400.
