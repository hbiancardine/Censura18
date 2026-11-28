# Decisões e pendências

Legenda: **Observado** (extraído do material oficial) · **Proposto** (decisão deste sistema, aguarda aprovação) · **Pendente** (depende de informação da Censura 18).

## Informações extraídas da marca (observado)

- Assinatura textual “CENSURA 18” branca em tarja preta (capa da campanha).
- Símbolo C envolvendo 18 aplicado em produtos (peças 07, 13, 14).
- Base preta/branca; amarelo em preço e promoção (≈ #FFC700 amostrado).
- Tipografia sans-serif pesada em caixa alta nos títulos de campanha.
- Padrão de preço “DE / POR” com valor promocional amarelo em tarja preta.
- Fotografia: concreto, luz quente diagonal, retratos de meio corpo, recortes de cintura a joelho, tênis em par, círculos de detalhe.
- CTA em pílula cobre na peça 21 (“Acesse já o nosso link”).
- Multimarcas: C18, Nike, Thug Nine, Hurley, Redley, Vans. Canal atual de vendas: site Canva.

## Decisões criativas (proposto)

1. Estrutura monocromática; amarelo restrito a promoção/campanha.
2. Ação primária preta; nenhum CTA amarelo permanente.
3. Barlow Condensed (editorial) + Inter (interface), com papéis fixos e caixa alta restrita.
4. Escala neutra levemente quente (ecoa a luz quente das fotos).
5. Cantos retos (0/4px) com raio maior só em overlays e no cartão Clube.
6. Foco em anel duplo preto+branco.
7. Estrelas e favoritos monocromáticos.
8. Assinatura textual provisória em tarja (lógica observada, sem criar logotipo).
9. Card de produto 3:4 em três densidades; marca em overline.
10. Shop the Look com hotspots numerados, lista textual, regra de desconto configurável e agrupamento na sacola.
11. Omnichannel com separação explícita entre compra, retirada e reserva.
12. Clube C18 com níveis C18 / Plus / Pro (estrutura ilustrativa).
13. Conjunto de ícones linear próprio, provisório.

## Pendências para aprovação

| Tema | O que falta | Responsável sugerido |
|---|---|---|
| Logomarca | arquivo mestre SVG/PNG, versões aprovadas, área de proteção e tamanho mínimo oficiais | Censura 18 / marketing |
| Símbolo C18 | vetor oficial e regras de uso digital (favicon, app) | Censura 18 |
| Tipografia | confirmar fonte da campanha ou aprovar Barlow Condensed + Inter | Marketing + design |
| Cores | aprovar #111111 / #FFFFFF / #FFC400 e decidir sobre o cobre | Marketing |
| Fotografia | direitos de uso das fotos da campanha; produção de fotos de produto e de corpo inteiro | Marketing + jurídico |
| Regras comerciais | Pix (%), parcelamento (máx./mínimo), frete grátis, desconto de look, cupons | Comercial |
| Lojas físicas | lista, endereços, horários, integração de estoque, prazo de reserva | Operações / TI |
| Clube C18 | existência, níveis, pontuação, benefícios | Comercial / CRM |
| Política de trocas | prazos e canais | Atendimento / jurídico |
| Marcas parceiras | autorização de uso de logotipos | Comercial |
| Conceito | aprovar “Seu estilo. Suas regras.” | Marketing |
| Institucional | CNPJ, endereço, SAC para o footer | Censura 18 |
| Ícones | manter conjunto próprio ou adotar biblioteca aberta | Design |

## Checklist de aprovação

- [ ] Identidade: assinatura provisória aceita até a entrega do logo
- [ ] Paleta (brand, neutros, semânticas) e regras do amarelo
- [ ] Tipografia e escala
- [ ] Grid, espaçamento, raios e sombras
- [ ] Fotografia: categorias, proporções e regras
- [ ] Card de produto e regras de preço
- [ ] Shop the Look (fluxo e regra configurável)
- [ ] Omnichannel (compra × retirada × reserva)
- [ ] Sacola e checkout (componentes)
- [ ] Clube C18 (estrutura)
- [ ] Tom de voz e microcopy
- [ ] Acessibilidade WCAG 2.2 AA

## Reutilização no futuro protótipo C18

1. Consumir `tokens.css` + `components/bundle.css` + `components/bundle.js` (ou copiar `components/src/` para o projeto React/TS e usar o preset Tailwind).
2. Montar telas apenas com componentes e tokens existentes; se faltar algo, criar aqui primeiro.
3. Substituir os dados demonstrativos (`C18.demo`) por dados reais da plataforma.
4. Trocar `Signature` pelo componente de logotipo oficial quando aprovado.
5. Revisar `commerceRules` e `demoLookRule` com o time comercial antes de publicar preços.
6. Só então avançar para Home, PLP, PDP e checkout.
