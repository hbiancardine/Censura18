# Toast

Confirmação breve e não bloqueante, com ação opcional (Ver sacola, Desfazer).

**Anatomia** — ícone + texto + ação + fechar, fundo preto.

**Variantes** — `neutral`, `success`, `error`.

**Estados** — entrando, visível (5s), saindo.

**Use quando** — adicionado à sacola/favoritos, link copiado.

**Não faça** — não use para erros que exigem correção (use Alert/inline).

**Tokens** — `black`, `error`, `z-toast`, `duration-base`.

**Responsivo** — centralizado no rodapé, acima da navegação inferior.

**O consumidor fornece** — `tone`, `children`, `action`, `onClose`; hook `useToasts()`.
