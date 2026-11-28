# Motion

Movimento curto, funcional e silencioso — a foto e o produto são o espetáculo.

| Token | Valor | Uso |
|---|---|---|
| `duration-instant` | 80ms | hover, cor |
| `duration-fast` | 160ms | chips, switch, accordion, hotspot |
| `duration-base` | 240ms | drawer, bottom sheet, toast, fade de overlay |
| `duration-slow` | 400ms | zoom suave de imagem no hover, galeria |
| `ease-standard` | cubic-bezier(0.2, 0, 0, 1) | entradas e mudanças de estado |
| `ease-exit` | cubic-bezier(0.4, 0, 1, 1) | saída de overlays |

- Entradas: deslocamento máximo de 24–32px + opacidade.
- Zoom de imagem no hover: 3%, nunca em toque.
- Sem autoplay de carrossel; rotação da barra de benefícios é pausável.
- `prefers-reduced-motion: reduce` desliga animações, shimmer de skeleton e rolagem suave (já implementado no `bundle.css`).
- Contagem regressiva não pisca nem anima números.
