# Tipografia

**Status: proposta.** A família da campanha não foi identificada (sans-serif pesada). Propomos **Barlow Condensed** (editorial) e **Inter** (interface), ambas SIL Open Font License, arquivos em `fonts/` (subconjunto latin). Alternativas de teste: Anton/Oswald (editorial), Manrope/IBM Plex Sans (interface).

## Papéis

- **Barlow Condensed 600–800** — força, atitude e impacto: campanhas, títulos de vitrine, títulos de look, números grandes (nota, pontos, ranking). `--font-editorial`.
- **Inter 400–700** — legibilidade em mobile: navegação, formulários, preços, botões, descrições. `--font-ui`.

## Escala

| Estilo | Família | Desktop | Mobile | Peso | Line-height | Tracking | Uso |
|---|---|---|---|---|---|---|---|
| `display` | Barlow C. | 80 | 48 | 800 | 0.92 | -0.01em | hero de campanha, caixa alta permitida |
| `h1` | Barlow C. | 56 (40–64) | 36 (32–40) | 800 | 0.95 | 0 | título de página/landing |
| `h2` | Barlow C. | 40 (28–40) | 28 | 700 | 1.0 | 0 | vitrines, seções |
| `h3` | Inter | 24 | 20 | 700 | 32 / 28 | -0.01em | blocos (sacola, checkout) |
| `h4` | Inter | 18 | 16 | 600 | 24 / 22 | 0 | subtítulos de card/painel |
| `body-lg` | Inter | 18 | 17 | 400 | 28 | 0 | introduções, descrição de produto |
| `body` | Inter | 16 | 16 | 400 | 24 | 0 | texto padrão, campos |
| `body-sm` | Inter | 14 | 14 | 400 | 20 | 0 | apoio |
| `caption` | Inter | 12 | 12 | 500 | 16 | 0.01em | metadados (mínimo absoluto) |
| `label` | Inter | 14 | 14 | 600 | 20 | 0 | labels, filtros |
| `button` | Inter | 15 | 15 | 600 | 20 | 0.01em | botões (sentence case) |
| `price` | Inter | 18 | 18 | 700 | 24 | 0 | preço em card (tnum) |
| `price-lg` | Inter | 28 | 24 | 700 | 32 | -0.01em | PDP e totais (tnum) |
| `overline` | Inter | 12 | 12 | 700 | 16 | 0.08em | marca do produto (caixa alta) |

## Caixa alta

Permitida **só** em `display`, `h1` de campanha, títulos editoriais curtos de cards (coleção, look) e `overline`. Nunca em botões, menus, formulários ou parágrafos.

## Regras de preço

- Sempre `font-variant-numeric: tabular-nums`.
- Formato brasileiro: `R$ 1.234,56` (espaço após R$, ponto de milhar, vírgula decimal, 2 casas).
- **Preço normal:** `price` em `price-current`.
- **Promocional:** preço anterior acima, riscado, `body-sm` em `price-previous` + leitura “Preço anterior” para leitor de tela; preço atual em `price`; selo `-N%` (`badge-promo-bg`, arredondado para inteiro).
- **Pix:** linha própria, valor em negrito + “no Pix (5% off)”. Percentual **demonstrativo**.
- **Parcelamento:** “ou Nx de R$ X sem juros”, `body-sm` em `text-secondary`; N = mín(máx. parcelas, ⌊preço ÷ parcela mínima⌋). Parcela mínima R$ 30 e máx. 10x são **demonstrativos**.
- **Campanha (sobre preto):** padrão observado “DE: R$ x / POR: R$ y” com valor em `promo-on-inverse` — só em peças de campanha.
- Nunca usar amarelo em preço sobre fundo claro; nunca exibir “de” igual ao “por”; nunca abreviar centavos.
