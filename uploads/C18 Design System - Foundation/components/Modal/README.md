# Modal

Diálogo centralizado para confirmações e conteúdos curtos (guia de medidas).

**Anatomia** — véu `overlay-scrim` + caixa `radius-md` + título + fechar + corpo + rodapé de ações.

**Variantes** — `sm`, `md`, `lg`.

**Estados** — aberto (foco preso, Esc fecha, foco volta ao gatilho), fechado.

**Use quando** — confirmar remoção, guia de medidas, login rápido.

**Não faça** — não empilhe modais; não use para fluxos longos.

**Tokens** — `overlay-scrim`, `shadow-lg`, `radius-md`, `z-overlay`.

**Responsivo** — em telas < 600px prefira BottomSheet.

**O consumidor fornece** — `open`, `onClose`, `title`, `description`, `footer`, `size`.
