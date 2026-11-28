# Price

Bloco de preço com regras de promoção, Pix e parcelamento — números tabulares sempre.

**Anatomia** — [de riscado] · preço atual + selo -%  · valor no Pix · parcelamento.

**Variantes** — `sm`, `md`, `lg`; `campaign` (DE/POR sobre preto, valor em `promo-on-inverse` — padrão observado no catálogo); indisponível.

**Estados** — —

**Use quando** — todo preço exibido.

**Não faça** — não use amarelo em preço sobre branco; não arredonde centavos; não exiba ‘de’ igual ao ‘por’.

**Tokens** — `price-current`, `price-previous`, `badge-promo-bg`, `promo-on-inverse`, tipos `price`, `price-lg`.

**Responsivo** — —

**O consumidor fornece** — `price`, `listPrice`, `pixPercent`, `maxInstallments`, `size`, `variant`.

**Acessibilidade** — Regras: formato `R$ 1.234,56`; desconto % arredondado; parcelas = mín(máx, ⌊preço ÷ parcela mínima⌋) — parcela mínima R$ 30 e Pix 5% são **demonstrativos** (`commerceRules`).
