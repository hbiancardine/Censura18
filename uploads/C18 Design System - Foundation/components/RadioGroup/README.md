# RadioGroup

Grupo de escolha única com `fieldset`/`legend`; versão em cards para entrega e pagamento.

**Anatomia** — legend + opções (círculo 22px + label + descrição + valor à direita).

**Variantes** — `list`, `cards` (borda 2px `border-selected` quando selecionado).

**Estados** — default, hover, focus, selecionado, disabled (riscado), erro.

**Use quando** — entrega, pagamento, endereço, ordenação em painel.

**Não faça** — não use para mais de ~6 opções (use Select).

**Tokens** — `border-selected`, `border-strong`, `bg-subtle`.

**Responsivo** — cards em coluna única no mobile.

**O consumidor fornece** — `label`, `options[{value,label,description,aside,disabled}]`, `value`/`onChange`, `layout`, `error`.
