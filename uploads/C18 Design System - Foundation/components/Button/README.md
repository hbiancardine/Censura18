# Button

Botão de ação: um primário por área de decisão, verbo no infinitivo e em sentence case.

**Anatomia** — [ícone opcional] + rótulo + [ícone final opcional]; altura 48 (md), 40 (sm), 56 (lg); raio `radius-sm`.

**Variantes** — `primary` (preto) · `secondary` (contorno preto) · `tertiary` (texto sublinhado) · `destructive` (contorno `error`) · `promo` (amarelo — só campanha) · `inverse` (sobre `bg-inverse`).

**Estados** — default, hover (`action-primary-hover`), active (`action-primary-active`), focus (anel duplo `focus-ring`/`focus-halo`), disabled (`action-disabled` + `text-disabled`), loading (spinner + `aria-busy`, bloqueia clique), sucesso (troca rótulo/ícone, ex.: “Na sacola”), erro (mensagem fora do botão).

**Use quando** — “Adicionar à sacola”, “Finalizar compra”, “Aplicar”.

**Não faça** — não use amarelo como CTA permanente, não use caixa alta, não coloque dois primários lado a lado, não use botão para navegar entre páginas (use link).

**Tokens** — `button-primary-bg`, `button-primary-text`, `button-secondary-border`, `action-*`, `promo-bg`, `on-promo`, `radius-sm`, `space-6`.

**Responsivo** — CTA principal em largura total (`fullWidth`) no mobile; tamanho `lg` em PDP e checkout.

**O consumidor fornece** — `variant`, `size`, `loading`, `fullWidth`, `iconStart`, `iconEnd`, `disabled`, `onClick`, `children`.
