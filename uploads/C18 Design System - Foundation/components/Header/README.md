# Header

Cabeçalho comercial mobile-first: assinatura, busca, conta, favoritos, sacola e categorias com mega menu.

**Anatomia** — Desktop: assinatura · busca 560px · conta · favoritos · sacola | categorias. Mobile: menu · assinatura centralizada · busca · sacola.

**Variantes** — `desktop`, `mobile`; categoria em destaque (Ofertas) com marcador amarelo.

**Estados** — categoria hover/aberta (barra 3px), busca expandida, menu mobile aberto, contadores.

**Use quando** — todas as páginas exceto checkout (usar header reduzido).

**Não faça** — não esconda a busca atrás de ícone no desktop; não use amarelo como fundo do header.

**Tokens** — `header-bg`, `border-subtle`, `promo-bg` (marcador), `z-sticky`, `shadow-sm` ao rolar.

**Responsivo** — troca em 1024px; fixo ao rolar com `shadow-sm`.

**O consumidor fornece** — `categories`, `layout`, `bagCount`, `favCount`, `loggedIn`, `userName`, `suggestions`.
