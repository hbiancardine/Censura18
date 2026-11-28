**C18 Design System — Foundation v1.0** é a fonte de verdade visual e funcional da Censura 18 para o futuro e-commerce e demais produtos digitais. Tudo aqui é **proposta para aprovação**: nada substitui o manual de marca oficial, que ainda não foi fornecido. Conceito de comunicação provisório: **Seu estilo. Suas regras.**

## Como ler este sistema

- Comece por **Comece aqui** (objetivos, princípios, classificação dos materiais) e termine em **Decisões e pendências** (o que está aprovado, observado, proposto ou pendente).
- Cada componente tem preview interativo, anatomia, variantes, estados, regras, usos incorretos, tokens e comportamento responsivo.
- O card **Overview** mostra a identidade digital proposta em uma tela.
- Todos os preços, estoques, lojas, avaliações, pontos e regras comerciais dos exemplos são **demonstrativos**.

## Regras essenciais

- **Monocromático primeiro.** Estruture telas com `bg-canvas`, `bg-subtle`, `text-primary` e `text-secondary`. Deixe produto e fotografia darem a cor.
- **Amarelo é campanha, não interface.** Use `promo-bg` só em selo de desconto, faixa/contagem de campanha, destaque de economia e badge numérico. Nunca texto amarelo sobre branco; amarelo como texto só sobre `bg-inverse` (`promo-on-inverse`).
- **Ação primária é preta.** `button-primary-bg` + `button-primary-text`; um primário por área de decisão.
- **Duas famílias, papéis fixos.** Barlow Condensed (`display`, `h1`, `h2`) para comunicação editorial; Inter (`h3` em diante, `price`, `button`) para toda a interface comercial. Caixa alta só em `display`/`h1` de campanha e no `overline` de marca.
- **Preço é sagrado.** Números tabulares, formato `R$ 1.234,56`, preço anterior riscado em `price-previous`, desconto em selo amarelo com texto `on-promo`.
- **Cantos retos.** `radius-none` em imagens e cards; `radius-sm` em controles; `radius-md` só em overlays; `radius-lg` só no cartão Clube C18.
- **Foco sempre visível.** Anel duplo `focus-halo` + `focus-ring` em tudo que é interativo; alvo mínimo `target-min` (44px).
- **Estado nunca só por cor.** Todo status leva ícone e texto.
- **Fotografia real e limpa.** Nenhuma foto com preço/texto incorporado em catálogo; mesmo SKU, mesma cor em todas as aplicações.
- **Marca provisória.** Use o componente `Signature` (tarja “CENSURA 18”) até receber o arquivo mestre. Não desenhe, não vetorize e não reconstrua o símbolo C18.

## Fundamentos de conteúdo

Português brasileiro, voz **jovem, direta, confiante e clara**, comercial sem exagero. Trate por **você**. Sentence case na interface (“Adicionar à sacola”, não “ADICIONAR À SACOLA”). Sem emoji na interface. Sem gírias forçadas. CTAs com verbo específico (“Comprar look completo”, “Calcular frete”). Erros dizem o que aconteceu e como resolver. Detalhes em **Conteúdo**.

## Fundamentos visuais

- Cores: preto `black` #111111, branco `white`, amarelo de campanha `yellow-500` #FFC400, escala neutra `gray-0`…`gray-1000` levemente quente, semânticas `success` `error` `warning` `info` (todas ≥ 4.5:1 sobre `bg-canvas`).
- Tipografia: escala em `type` (Editorial/Interface); mobile reduz `display` 80→48, `h1` 56→36, `h2` 40→28, `h3` 24→20.
- Espaço: escala `space-1`…`space-24` (4–96px). Grid 4/8/12 colunas com margens 16/24/48 e gutters 16/16/24; conteúdo máx. `content-max`.
- Bordas: `border-width-hairline` 1px decorativa; `border-width-control` 1.5px em controles; `border-width-selected` 2px em seleção.
- Sombras: discretas — `shadow-sm` (sticky), `shadow-md` (popover), `shadow-lg` (overlay). Cards de produto não têm sombra.
- Motion: `duration-*` 80–400ms com `ease-standard`; tudo desligado com `prefers-reduced-motion`.
- Imagem: produto 3:4, editorial 4:5 e 16:9, look 4:5. Luz quente, concreto, enquadramento próximo — ver **Fotografia**.

## Iconografia

Conjunto linear próprio e provisório (`Icon`, 24×24, traço 1.75, terminações retas, `currentColor`). Sem emoji. Pendente: decidir entre manter o conjunto ou adotar uma biblioteca aberta equivalente.

## Consumo rápido

Carregue `tokens.css`, `components/bundle.css`, React 18 e `components/bundle.js`; os componentes ficam em `window.C18` (ex.: `C18.Button`, `C18.ProductCard`, `C18.ShopTheLook`). Fontes TypeScript em `components/src/` (organizadas por domínio), tipos em `components/index.d.ts`, preset Tailwind opcional em `code/c18-tailwind-preset.js`. Nunca escreva cores ou espaçamentos crus: use as variáveis.
