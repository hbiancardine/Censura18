# ProductCard

Card de produto com marca, nome, imagem 3:4, preço normal/promocional, Pix, parcelamento, favorito, selos e disponibilidade — em três densidades.

**Anatomia** — imagem 3:4 · selos (até 2) · favorito · [rank] · [adicionar rápido] · marca (overline) · nome (2 linhas) · avaliação · Price · cores · nota de loja/esgotado.

**Variantes** — densidades `compact` (vitrines densas, 3–6 col), `default` (PLP), `large` (destaque/maior valor, imagem 4:5); com `rank` (mais vendidos); esgotado.

**Estados** — default, hover (zoom 3% + adicionar rápido), focus no nome (card inteiro clicável), favorito, adicionado, esgotado (foto atenuada + “Avise-me”), estoque baixo, só na loja.

**Use quando** — PLP, vitrines, busca.

**Não faça** — não use foto com preço incorporado; não use amarelo no card além do selo de desconto; não trunque o preço.

**Tokens** — `bg-muted`, `price-current`, `price-previous`, `badge-*`, `text-secondary`, `duration-slow`.

**Responsivo** — 2 col no mobile, 3 no tablet, 4 no desktop; adicionar rápido escondido em telas de toque.

**O consumidor fornece** — `product` (Product), `density`, `showQuickAdd`, `showRating`, `rank`, `onAdd`.
