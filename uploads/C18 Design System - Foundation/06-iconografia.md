# Iconografia

- Estilo: **linear**, 24×24, traço 1.75px, terminações e junções retas (coerente com cantos retos), `currentColor`. Variante preenchida apenas para estados ativos (`star-filled`, `heart-filled`).
- Tamanhos: 14/16 (inline em texto pequeno), 18/20 (campos, listas), 22/24 (navegação).
- Sempre acompanhado de texto **ou** de `aria-label` (`IconButton`). Ícones decorativos têm `aria-hidden`.
- Cor: herda o texto. Status usam a cor semântica **e** um ícone específico (`check-circle`, `x-circle`, `alert`, `info`, `clock`).
- Sem emoji em interface.
- Conjunto atual: veja o card **Icon**. É **provisório** e desenhado para o sistema; pendente decidir entre mantê-lo ou adotar uma biblioteca aberta (Lucide/Phosphor) com o mesmo traço.
- Marcas de pagamento (Pix, bandeiras) e logotipos de parceiros **não** fazem parte deste conjunto: usar os arquivos oficiais de cada marca, conforme suas regras.
