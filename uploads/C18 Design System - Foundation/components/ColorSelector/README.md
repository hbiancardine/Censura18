# ColorSelector

Seleção de cor por swatches com nome visível.

**Anatomia** — legend “Cor: Nome” · swatches 34px em alvo 44px.

**Variantes** — `md`, `sm`.

**Estados** — default, selecionado (anel 2px), focus, indisponível (riscado + texto).

**Use quando** — PDP, Shop the Look.

**Não faça** — não dependa só da cor — o nome sempre aparece.

**Tokens** — `black`, `radius-full`.

**Responsivo** — igual.

**O consumidor fornece** — `colors[{id,label,hex,available}]`, `value`, `onChange`.
