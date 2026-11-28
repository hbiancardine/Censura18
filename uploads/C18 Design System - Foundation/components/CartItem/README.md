# CartItem

Item da sacola com variação, quantidade, preço e alertas.

**Anatomia** — foto 3:4 · marca · nome · variação · aviso · quantidade · preço (de/por) · remover.

**Variantes** — padrão, compacto (mini sacola), dentro de look (qtd. fixa).

**Estados** — estoque baixo, erro (esgotou), removendo.

**Use quando** — sacola, mini sacola, revisão.

**Não faça** — não esconda o erro de estoque no resumo.

**Tokens** — `price-previous`, `warning`, `error`.

**Responsivo** — —

**O consumidor fornece** — `product`, `size`, `color`, `qty`, `onRemove`, `compact`, `inLook`, `error`.
