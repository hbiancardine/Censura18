# TextField

Campo de texto com label visível, ajuda, validação e máscaras brasileiras (CEP, CPF, celular, cartão, validade).

**Anatomia** — label (`label`) · [obrigatório/opcional] · caixa 48px com borda `border-strong` · [ícone] · [ação inline] · mensagem.

**Variantes** — texto, e-mail, senha, `mask` cep/cpf/phone/card/expiry, com `action` (Aplicar/Calcular), com ícone.

**Estados** — default, hover, focus (borda preta), preenchido, disabled (`bg-muted`), loading (spinner — ex.: consulta de CEP), sucesso (ícone + texto `success`), erro (borda + barra lateral `error` + ícone + texto que diz como corrigir).

**Use quando** — qualquer entrada curta de dado.

**Não faça** — não use placeholder como label; não valide enquanto a pessoa digita o primeiro caractere; nunca só cor vermelha.

**Tokens** — `border-strong`, `error`, `success`, `text-tertiary` (placeholder), `bg-muted`, `radius-sm`.

**Responsivo** — fonte do input sempre 16px (evita zoom no iOS); campos em coluna única no mobile.

**O consumidor fornece** — `label`, `value`/`onChange`, `mask`, `hint`, `error`, `success`, `loading`, `required`/`optional`, `action`, `autoComplete`.

**Acessibilidade** — use `autoComplete` correto (postal-code, name, email, tel) e `inputMode` numérico nas máscaras.
