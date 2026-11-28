# SearchField

Busca com autocomplete (combobox ARIA): termos, categorias e produtos com destaque do trecho digitado.

**Anatomia** — ícone + input + limpar · lista com buscas recentes (vazio) ou sugestões (digitando) · estado sem resultado.

**Variantes** — `md`, `lg` (overlay mobile).

**Estados** — vazio com recentes, digitando, opção ativa (↑↓), sem resultados, enviado.

**Use quando** — header e página de busca.

**Não faça** — não abra a lista antes do foco; não mostre mais de 7 sugestões.

**Tokens** — `shadow-md`, `bg-subtle` (opção ativa), `border-default`.

**Responsivo** — no mobile a busca expande para SearchOverlay.

**O consumidor fornece** — `suggestions[{type,label,meta,image}]`, `recent`, `onSubmit`.

**Acessibilidade** — setas ↑↓, Enter escolhe, Esc fecha; `aria-activedescendant`.
