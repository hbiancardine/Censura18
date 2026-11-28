# Alert

Mensagem contextual persistente com ícone + título + texto + ação.

**Anatomia** — ícone · título · texto · ação · fechar.

**Variantes** — `success`, `error`, `warning`, `info`, `promo`, `neutral`.

**Estados** — —

**Use quando** — resultado de ações, avisos de estoque, frete grátis faltante.

**Não faça** — não use só cor; não use para promoções permanentes no checkout.

**Tokens** — `*-soft`, `success`, `error`, `warning`, `info`, `promo-soft`.

**Responsivo** — largura total.

**O consumidor fornece** — `tone`, `title`, `children`, `action`, `onDismiss`.

**Acessibilidade** — `role=alert` para erro, `status` para o resto.
