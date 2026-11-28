# PaymentMethod

Pagamento simulado: cartão de crédito (com parcelamento) ou Pix (QR, código copia-e-cola e expiração).

**Anatomia** — cards de método · painel do método (CardForm ou PixPanel).

**Variantes** — cartão, Pix.

**Estados** — —

**Use quando** — checkout.

**Não faça** — **nunca** processe pagamento real nesta biblioteca; não peça dados reais.

**Tokens** — `bg-subtle`, `warning` (expiração), `info`.

**Responsivo** — —

**O consumidor fornece** — `total`, `defaultValue`. Exporta também `CardForm` e `PixPanel`.
