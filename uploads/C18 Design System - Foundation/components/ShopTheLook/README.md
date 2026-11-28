# ShopTheLook

Bancada interativa do Shop the Look: selecionar tamanho e cor por peça, remover, substituir, ver disponibilidade e recalcular subtotal, desconto do look, total e economia, com CTA único.

**Anatomia** — foto com hotspots · lista de peças (nº, foto, preço, disponibilidade, tamanho, cor, trocar, remover) · totais (aria-live) · erro de validação · CTA “Comprar look completo” · regra comercial configurável.

**Variantes** — regra `percent`, `fixed` ou `none`, com mínimo de peças.

**Estados** — peça removida (riscada, “Incluir”), trocando (lista de alternativas), esgotada (bloqueia até trocar), sem tamanho (erro ao tentar comprar), desconto liberado/faltam N peças, adicionado (alerta de sucesso e agrupamento na sacola).

**Use quando** — PDP de look e páginas editoriais.

**Não faça** — **não** apresente a regra (10% com 3 peças) como condição oficial; não bloqueie a compra individual das peças.

**Tokens** — `black`, `promo-bg`, `success`, `error`, `--font-editorial`.

**Responsivo** — coluna única < 860px; opções empilham < 560px.

**O consumidor fornece** — `look`, `rule`, `editableRule`, `onAddToBag`. Lógica pura em `lookTotals(items, rule)`.
