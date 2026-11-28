# Tabs

Abas para alternar conteúdos relacionados no mesmo contexto.

**Anatomia** — lista de abas + indicador 3px + painel.

**Variantes** — `line` (PDP), `segmented` (entrega/retirada, login).

**Estados** — default, hover, ativo, focus; setas ←→, Home, End.

**Use quando** — descrição/medidas/avaliações; modos de entrega.

**Não faça** — não use para navegação entre páginas; não esconda informação de compra essencial (preço, tamanho) em aba.

**Tokens** — `black`, `border-subtle`, `text-secondary`.

**Responsivo** — rola horizontalmente no mobile; na PDP mobile prefira Accordion.

**O consumidor fornece** — `tabs[{id,label,count,content}]`, `value`/`defaultValue`, `onChange`, `variant`.
