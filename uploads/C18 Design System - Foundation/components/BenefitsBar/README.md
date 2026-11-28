# BenefitsBar

Barra preta de benefícios no topo: todos visíveis no desktop, rotação pausável no mobile.

**Anatomia** — ícone + texto por benefício; botão pausar.

**Variantes** — desktop (lista), mobile (rotativo).

**Estados** — rodando, pausado (hover/foco/botão), reduced motion = parado.

**Use quando** — frete, retirada, trocas, parcelamento.

**Não faça** — não use amarelo de fundo permanente; não coloque mais de 4 itens.

**Tokens** — `benefits-bar-bg`, `text-inverse`.

**Responsivo** — rotação apenas abaixo de 1024px.

**O consumidor fornece** — `items[{icon,text,href}]`, `interval`.

**Acessibilidade** — WCAG 2.2.2: rotação pausável.
