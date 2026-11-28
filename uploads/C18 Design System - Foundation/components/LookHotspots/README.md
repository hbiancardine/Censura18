# LookHotspots

Foto do look com hotspots numerados e acessíveis + lista de peças sincronizada.

**Anatomia** — foto 4:5 · hotspots (alvo 44px, número) · popover de peça · lista numerada.

**Variantes** — com/sem lista.

**Estados** — hotspot default, hover/ativo (invertido), focus.

**Use quando** — Shop the Look e editoriais compráveis.

**Não faça** — não use hotspots sem número/lista textual; não cubra rostos.

**Tokens** — `hotspot-bg`, `black`, `shadow-md`.

**Responsivo** — lista abaixo da foto no mobile.

**O consumidor fornece** — `look{pieces[{product,x,y}]}`, `active`, `onSelect`.

**Acessibilidade** — Cada hotspot é `button` com nome da peça; a lista é a alternativa textual.
