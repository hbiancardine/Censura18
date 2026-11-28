# Design Tokens

## Fonte única

`tokens.json` é a fonte de verdade; `tokens.css` é gerado a partir dele (variáveis CSS em `:root` e classes de estilo tipográfico `.display`, `.h1`…`.overline`). Nenhum componente usa hex, px de espaçamento ou raio cru — apenas `var(--token)`.

## Famílias

| Família | Prefixo / exemplos | Camadas |
|---|---|---|
| Cor | `black`, `gray-500` → `text-secondary` → `button-primary-text` | primitivo → semântico → componente |
| Tipografia | `--font-editorial`, `--font-ui`, classes `.h1`, `.price` | famílias + estilos |
| Espaço | `space-1`…`space-24` | — |
| Raio | `radius-none`, `radius-sm`, `radius-md`, `radius-lg`, `radius-full` | — |
| Borda | `border-width-hairline`, `-control`, `-selected` | — |
| Sombra | `shadow-sm`, `shadow-md`, `shadow-lg` | — |
| Breakpoint | `bp-mobile`, `bp-tablet`, `bp-desktop`, `bp-wide` | — |
| Layout | `grid-columns-*`, `grid-margin-*`, `grid-gutter-*`, `content-max`, `target-min` | — |
| Motion | `duration-*`, `ease-*` | — |
| Camadas | `z-sticky`, `z-dropdown`, `z-overlay`, `z-toast` | — |

## Nomenclatura

`<categoria>-<papel>-<variação>`: `bg-subtle`, `text-inverse-secondary`, `action-primary-hover`, `button-primary-bg`. Prefixo `on-` para texto sobre um fundo (`on-promo`, `on-action-primary`).

## Consumo

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<script src="react.production.min.js"></script>
<script src="react-dom.production.min.js"></script>
<script src="components/bundle.js"></script>
<script>
  const { Button, ProductCard, demo } = window.C18;
  ReactDOM.createRoot(root).render(React.createElement(ProductCard, { product: demo.products[0] }));
</script>
```

**React + TypeScript (projeto futuro):** copie `components/src/` (um arquivo por domínio: `core`, `forms`, `overlay`, `nav`, `commerce`, `look`, `omni`, `checkout`, `loyalty`) e troque `declare const React` por `import React from 'react'`. Tipos documentados em `components/index.d.ts`.

**Tailwind CSS:** `code/c18-tailwind-preset.js` mapeia cores, espaços, raios, sombras, fontes e breakpoints para as variáveis CSS — o Tailwind passa a gerar classes como `bg-bg-subtle`, `text-text-secondary`, `p-4` (16px), `rounded-sm`, sem valores duplicados.

## Governança

- Mudou um valor? Altere em `tokens.json` (ou na página do sistema) e regenere `tokens.css`.
- Novo token só quando um semântico existente não serve; documente `usage` com o fundo em que ele é legível.
- Tokens de componente só para decisões que podem divergir do semântico no futuro.
