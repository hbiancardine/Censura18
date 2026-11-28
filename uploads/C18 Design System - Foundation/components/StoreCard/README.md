# StoreCard

Card de loja física com distância, horário e estoque.

**Anatomia** — nome · distância · endereço · horário · estoque + prazo de retirada · ação.

**Variantes** — `info`, `select` (escolher loja).

**Estados** — selecionada (borda 2px), sem estoque (fundo sutil, ação desabilitada).

**Use quando** — seletor de loja, consulta de estoque, página de lojas.

**Não faça** — não publique endereços sem validação (dados aqui são fictícios).

**Tokens** — `border-selected`, `success`, `warning`.

**Responsivo** — coluna única no mobile.

**O consumidor fornece** — `store`, `selected`, `onSelect`, `mode`.
