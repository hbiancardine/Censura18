# Pagination

Paginação numérica (desktop) e “Carregar mais” com progresso (mobile).

**Anatomia** — anterior · páginas com reticências · próxima | status + barra + botão.

**Variantes** — `pages`, `load-more`.

**Estados** — atual, hover, focus, desabilitado nas pontas.

**Use quando** — listagens de produtos e avaliações.

**Não faça** — não use rolagem infinita sem âncora de retorno.

**Tokens** — `black`, `border-subtle`.

**Responsivo** — `load-more` abaixo de 768px.

**O consumidor fornece** — `page`, `total`, `onChange`, `mode`, `shown`, `totalItems`.
