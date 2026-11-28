# SizeSelector

Seleção de tamanho com indisponibilidade, últimas unidades, guia de medidas e erro.

**Anatomia** — legend + link Guia de medidas · botões 52×48 · aviso.

**Variantes** — —

**Estados** — default, hover, selecionado (preto), focus, esgotado (riscado, desabilitado), últimas (ponto `warning` + mensagem), erro (borda `error` + mensagem).

**Use quando** — PDP, bottom sheet, look.

**Não faça** — não esconda tamanhos esgotados (mostre riscados e ofereça Avise-me).

**Tokens** — `black`, `border-strong`, `warning`, `error`.

**Responsivo** — quebra em linhas.

**O consumidor fornece** — `sizes[{label,available,low}]`, `value`, `onChange`, `onGuide`, `error`.
