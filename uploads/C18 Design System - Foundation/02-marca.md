# Marca

## Identidade visual observada

A comunicação atual (campanha Black Friday) combina **fotografia urbana quente**, **tipografia sans-serif pesada em caixa alta** para títulos de campanha, **preto e branco** como base e **amarelo** em preços e promoções. É um material de campanha — **não é manual de marca**.

## Logomarca

- **Status: pendente.** Não há arquivo mestre (SVG/PNG) nos materiais. Solicitar à empresa as versões aprovadas.
- Observado: assinatura textual **“CENSURA 18”** branca em **tarja preta** sob o título da capa (peça 01).
- Histórico de registro (INPI, revista 2057) traz versões antigas: **não usar** como marca atual sem aprovação.
- Até a aprovação, use o componente **`Signature`** — assinatura textual provisória em Inter 700, caixa alta, tracking 0.14em, em tarja `black` (positiva) ou `white` (negativa). Ela reproduz a lógica da tarja, **não é um logotipo**.

## Símbolo

- Observado: **C aberto envolvendo o número 18**, aplicado como etiqueta/bordado em produtos (peças 07 — detalhe, 13 e 14). Referência fotográfica: asset `detalhe-simbolo-c18` (grupo Detalhe).
- **Não** vetorizar a partir de fotografia, não redesenhar, não usar como ícone de interface. Aguardando arquivo original.

## Aplicações

| Superfície | Aplicação provisória |
|---|---|
| Header | `Signature` md (desktop) / sm (mobile), link para a home |
| Footer, cartão Clube C18 | `Signature` negativa |
| Favicon, ícone de app, avatar social | **Pendente** — depende do símbolo oficial |
| Produto (etiquetas, bordados) | Fora do escopo digital; manter o que a empresa já aplica |

## Área de proteção e tamanho mínimo (proposta)

- **Área de proteção:** altura da tarja × 0,5 em todos os lados (para `Signature`). Revalidar com o arquivo mestre.
- **Tamanho mínimo:** `Signature` sm = 12px de corpo (≈ 96px de largura). Para o símbolo C18, propor 24px digital — **somente após receber o vetor**.

## Versões positivas e negativas

- Positiva: tarja `black`, texto `white`, sobre `bg-canvas`/`bg-subtle`.
- Negativa: tarja `white`, texto `black`, sobre `bg-inverse` ou foto escura.
- Sobre foto clara: positiva. Sobre foto movimentada: aplique sobre faixa sólida, nunca direto.

## Usos incorretos

- Desenhar um logotipo ou símbolo novo.
- Colocar a assinatura em amarelo, contornada, com sombra, degradê, rotação ou distorção.
- Vetorizar o símbolo a partir da foto do produto.
- Usar arte de campanha (com preço e texto) como peça de marca permanente.
- Usar as versões históricas do INPI.

## Co-branding

- Collabs e parcerias: assinatura C18 à esquerda, parceiro à direita, separados por fio `border-default` vertical e espaço `space-6`; alturas visuais equivalentes. **Pendente** de regras oficiais e contratos.

## Aplicação junto às marcas comercializadas

- A C18 é a **anfitriã**: o header, a navegação e a interface são sempre C18. Marcas parceiras aparecem como **conteúdo** (overline no card, filtro, `BrandCard`).
- Marcas parceiras observadas: Hurley, Nike, Redley, Thug Nine, Vans. Logotipos de terceiros só com autorização — até lá, nome tipográfico.
- Marca própria tem destaque visual (`BrandCard` invertido, selo “Exclusivo C18”).
