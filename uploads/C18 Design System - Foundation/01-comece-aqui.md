# Comece aqui

## Introdução

O C18 Design System — Foundation organiza a identidade digital proposta para a **Censura 18**, rede de moda com lojas físicas no Rio de Janeiro, com forte presença na Baixada Fluminense. Ele antecede o e-commerce: **nenhuma tela completa foi construída**, apenas fundamentos, componentes isolados e bancadas de teste.

## Objetivos

1. Ser a fonte única de tokens (cor, tipo, espaço, raio, sombra, breakpoint, motion) — sem valores soltos nas interfaces.
2. Entregar uma biblioteca React/TypeScript reutilizável, organizada por domínio (básicos, formulário, navegação, comercial, Shop the Look, omnichannel, checkout, fidelização).
3. Sustentar os dois pilares estratégicos: **Shop the Look** e **integração com lojas físicas**.
4. Garantir WCAG 2.2 AA desde a base.
5. Separar com clareza o que é **observado**, **referência externa** e **proposta**.

## Princípios de design

- **A cidade é o cenário.** Concreto, luz quente, enquadramento próximo. A interface é neutra para a foto falar.
- **Preto e branco estruturam; amarelo convoca.** Amarelo só quando há campanha ou economia real.
- **Comercial com atitude.** Títulos editoriais fortes (Barlow Condensed) convivem com interface clara e eficiente (Inter).
- **Mobile primeiro, loja física junto.** Toda decisão de produto considera estoque por loja, retirada e reserva.
- **Transparência no preço.** Preço anterior, desconto, Pix e parcelamento sempre explícitos e calculáveis.
- **Acessível por padrão.** Foco visível, 44px, texto em todo status.

## Posicionamento

Urbana, jovem, autêntica, carioca, contemporânea, acessível, comercial e conectada à cultura do público. Atende moda casual, streetwear, surfwear, skatewear e lifestyle, misturando **marca própria (C18)** e **marcas parceiras**. Evita tanto o visual de marketplace popular genérico quanto a estética de luxo: **identidade cultural com eficiência comercial**.

## Classificação dos materiais analisados

| Grupo | Material | Como foi usado |
|---|---|---|
| **1. Identidade atual observada** | 21 peças da campanha Black Friday (catálogo oficial, `01-oficial/campanha`) · auditoria `LEIA-ME.md` · `fontes.csv` | Preto/branco/amarelo; tarja preta “CENSURA 18” na capa (peça 01); símbolo **C envolvendo 18** aplicado em produto (peças 07, 13, 14); tipografia sans-serif pesada (família não identificada); padrão de preço DE/POR com valor amarelo em tarja preta; fotografia em concreto com luz quente diagonal; CTA em pílula cobre (peça 21); marcas C18, Nike, Thug Nine, Hurley, Redley, Vans. |
| **2. Referências externas** | `02-benchmarks/REFERENCIAS.md` (Culture Kings, Kings, Overboard, Artwalk, JD Sports, ASOS, TACO, Centauro, Shein) | Apenas princípios funcionais (abaixo). Links não auditados nesta coleta; nenhuma interface, logo ou imagem copiada. |
| **3. Propostas de evolução** | `03-foundations/paleta.svg`, `tokens-propostos.json`, briefing de tipografia (Barlow Condensed + Inter), grid e espaçamento | Viraram tokens deste sistema **como proposta**. Hex do amarelo foi proposto e conferido por amostragem no JPG (≈ #FFC700). |

**Lacunas:** arquivo mestre da logomarca (SVG/PNG) não fornecido · família tipográfica oficial não identificada · direitos de imagem não confirmados · regras comerciais (Pix, parcelamento, frete, descontos de look, Clube) não definidas · lista e endereços de lojas não fornecidos.

## Referências — princípios extraídos

| Referência | Princípio adotado | Onde aparece |
|---|---|---|
| Culture Kings | Direção de arte com lifestyle; Shop the Look com hotspots | `LookHotspots`, `ShopTheLook`, `EditorialCard` |
| Kings Sneakers | Linguagem urbana, cultura jovem, drops | `EarlyAccess`, `ProductShelf` (lançamentos) |
| Overboard | Organização multimarcas clara | `BrandCard`, filtro por marca, overline de marca no card |
| Artwalk | Lançamentos com destaque e contagem | `Countdown`, selo “Lançamento” |
| JD Sports | Ecossistema e fidelização | `LoyaltyCard`, `AccountMenu` |
| ASOS | Filtros, tamanhos, guia de medidas, mobile | `Filters`, `SizeSelector`, `SizeGuide`, `BottomSheet` |
| TACO | Acessibilidade comercial: preço, Pix, parcelamento visíveis | `Price`, `OrderSummary` |
| Centauro | Retirada e estoque por loja | `StoreSelector`, `StockCheck`, `FulfillmentOptions` |
| Shein | Prova social: avaliações com foto, caimento | `ReviewCard`, `ReviewSummary` |

## Decisões aprovadas e pendentes (resumo)

Nenhuma decisão está aprovada pela Censura 18 até o momento. A lista completa, com status por item e checklist de aprovação, está em **Decisões e pendências**.
