# CheckoutStepper

Etapas do checkout com concluída/atual/próxima.

**Anatomia** — número/check · rótulo · barra 3px.

**Variantes** — —

**Estados** — concluída, atual (`aria-current=step`), próxima.

**Use quando** — checkout.

**Não faça** — não permita pular etapas obrigatórias.

**Tokens** — `stepper-active`, `border-default`.

**Responsivo** — só números + “Etapa X de Y” < 600px.

**O consumidor fornece** — `current`, `steps`.
