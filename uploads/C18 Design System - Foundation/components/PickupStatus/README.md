# PickupStatus

Status da retirada na loja com etapas e código de retirada.

**Anatomia** — cabeçalho (loja) · etapas · código em bloco preto · instruções.

**Variantes** — `confirmed`, `preparing`, `ready`, `picked`, `expired`.

**Estados** — —

**Use quando** — pós-compra, conta, e-mail.

**Não faça** — não mostre código antes de pronto.

**Tokens** — `bg-inverse`, `promo-on-inverse` (código), `warning`.

**Responsivo** — —

**O consumidor fornece** — `status`, `code`, `store`, `deadline`.
