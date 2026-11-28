# Select

Lista de opções nativa estilizada — preferida no mobile pelo seletor do sistema.

**Anatomia** — label + caixa 48px + chevron.

**Variantes** — com placeholder, opções desabilitadas (“— esgotado”).

**Estados** — default, focus, erro, disabled.

**Use quando** — listas com mais de 5 opções (estado, parcelas, ordenação).

**Não faça** — não use para 2–4 opções visíveis (use RadioGroup ou Chip) nem para tamanho na PDP (use SizeSelector).

**Tokens** — mesmos de TextField.

**Responsivo** — nativo em todos os dispositivos.

**O consumidor fornece** — `label`, `options`, `value`/`onChange`, `placeholder`, `error`.
