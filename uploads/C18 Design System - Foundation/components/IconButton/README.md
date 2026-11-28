# IconButton

Botão somente com ícone, com nome acessível obrigatório e alvo de 44px.

**Anatomia** — ícone 22px centrado em área 44×44 (36 no `sm`); badge numérico opcional.

**Variantes** — `ghost`, `outline`, `solid`, `overlay` (círculo branco sobre foto).

**Estados** — default, hover, focus, pressed (`aria-pressed`, ex.: favorito), disabled.

**Use quando** — favoritar, fechar, sacola no header, setas de carrossel.

**Não faça** — não omita `label`; não use para ação principal da página.

**Tokens** — `text-primary`, `border-strong`, `action-secondary-hover`, `shadow-sm` (overlay), `promo-bg` no badge.

**Responsivo** — mantém 44px em qualquer viewport.

**O consumidor fornece** — `icon`, `label`, `variant`, `size`, `badge`, `pressed`.
