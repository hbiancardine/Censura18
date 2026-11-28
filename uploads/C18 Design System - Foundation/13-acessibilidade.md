# Acessibilidade

Meta: **WCAG 2.2 nível AA** em todos os componentes.

## Contraste

- Texto normal ≥ 4.5:1; texto grande (≥24px ou ≥19px bold) ≥ 3:1; bordas de controle, ícones com significado e foco ≥ 3:1.
- Todas as combinações permitidas estão em **Cores** com o contraste medido. Amarelo nunca como texto em fundo claro.

## Navegação por teclado

- Ordem de tabulação segue a ordem visual. Nenhuma armadilha de foco fora de diálogos.
- Tabs: ←/→, Home, End. Autocomplete: ↑/↓, Enter, Esc. Galeria: ←/→. Diálogos: foco preso, Esc fecha e devolve o foco ao gatilho.
- Mega menu abre por clique/Enter, fecha com Esc.

## Estados de foco

Anel duplo (`focus-halo` 2px + `focus-ring` 2px) via `:focus-visible` — visível em fundo claro, escuro e sobre foto. Foco nunca removido.

## Legibilidade

- Corpo mínimo 16px; nada abaixo de 12px (`caption`).
- Line-height ≥ 1.4 no texto corrido; medida ideal 45–75 caracteres.
- Campos com fonte de 16px (evita zoom automático no iOS).
- Números tabulares em preço e totais.

## Formulários

Label visível ligado ao campo; `aria-invalid` + mensagem ligada por `aria-describedby`; erro com ícone e texto; `autocomplete` e `inputmode` corretos; não depender de placeholder.

## Imagens

Alt descritivo para produto (peça, cor, enquadramento); `alt=""` para imagens decorativas; hotspots têm lista textual equivalente.

## Alvos de interação

Preferencialmente **44×44px** (`target-min`): IconButton, swatches, tamanhos, stepper, chips (40px com espaçamento), hotspots.

## Não depender só de cor

Status sempre com ícone + texto; tamanhos esgotados riscados e anunciados; links sublinhados; preço anterior anunciado como “Preço anterior”.

## Responsividade

Mobile-first; reflow até 320px sem rolagem horizontal (exceto trilhos de vitrine e tabelas); zoom de 200% sem perda.

## Movimento

`prefers-reduced-motion` respeitado; barra de benefícios pausável (2.2.2); sem autoplay.

## Checklist por componente

- [ ] Nome acessível · [ ] Papel/estado ARIA correto · [ ] Operável por teclado · [ ] Foco visível · [ ] Contraste verificado · [ ] Não depende só de cor · [ ] Alvo ≥ 44px · [ ] Mensagens anunciadas (`role=status`/`alert`)
