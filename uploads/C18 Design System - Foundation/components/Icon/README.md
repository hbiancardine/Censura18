# Icon

Conjunto provisório de ícones lineares 24×24, traço 1.75 e terminações retas, desenhados para o sistema.

**Anatomia** — `<svg>` com `currentColor`; tamanho por prop.

**Variantes** — `star-filled` e `heart-filled` preenchidos; demais lineares. Tamanhos usuais 14, 16, 18, 20, 22, 24.

**Estados** — herda cor do texto; ícone decorativo tem `aria-hidden`.

**Use quando** — acompanhar rótulos, botões de ícone e estados (sempre com texto ou `aria-label`).

**Não faça** — não misture com outra biblioteca na mesma tela; não use ícone como único portador de significado; não use emoji.

**Tokens** — `currentColor` sobre `text-*`.

**Responsivo** — mesmos tamanhos; alvos de toque vêm do contêiner (44px).

**O consumidor fornece** — `name`, `size`, `title` (quando o ícone é a única informação).

**Acessibilidade** — Pendência: avaliar adoção de biblioteca aberta equivalente (ex.: Lucide/Phosphor) para escala.
