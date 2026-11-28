# Filters

Filtros de listagem com chips, checkboxes com contagem, swatches e faixas de preço; filtros aplicados removíveis.

**Anatomia** — aplicados + Limpar · grupos (legend) · opções.

**Variantes** — `sidebar` (desktop e dentro do Drawer mobile), `bar` (barra fixa mobile com Filtrar (n) e Ordenar).

**Estados** — selecionado, removível, contagem.

**Use quando** — PLP e busca.

**Não faça** — não recarregue a página a cada clique no mobile — aplique no rodapé do drawer (“Ver 42 produtos”).

**Tokens** — `black`, `border-strong`, `border-subtle`.

**Responsivo** — sidebar ≥ 1024px; barra + drawer abaixo.

**O consumidor fornece** — `groups[{id,label,type,options}]`, `layout`, `defaultSelected`.
