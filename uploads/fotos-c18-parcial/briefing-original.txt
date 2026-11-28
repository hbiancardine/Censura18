# Censura 18 — Lista de fotografias do protótipo

Esta lista cobre todas as imagens que o e-commerce usa. Quando as fotos estiverem na pasta, com os nomes abaixo, eu troco os placeholders pelas fotos reais.

## Regras gerais (do Design System)

- **Direção:** luz quente, concreto, contraste suave, enquadramento próximo. Mesma linguagem da campanha (parede de concreto com faixa de luz diagonal).
- **Sem texto, preço ou logo aplicado** sobre a foto. Os textos são colocados pela interface.
- **Mesmo SKU, mesma foto e mesma cor** em todos os lugares (vitrine, look, sacola, pedido).
- **Formato:** JPG, sRGB, qualidade 80–85. Lado maior com no mínimo 1600 px (hero com 2400 px).
- **Nomes:** em minúsculas, sem acentos e sem espaços, exatamente como na tabela.
- **Proporções:** produto 3:4 · look e editorial 4:5 · banner 16:9 · marca 1:1.
- **Modelos:** diversidade real do público da Baixada Fluminense, homens e mulheres, de 18 a 35 anos.
- **Direitos:** confirme o uso comercial das fotos e das marcas parceiras antes de publicar.

## Estrutura de pastas

```
fotos-c18/
  home/
  categorias/
  colecoes/
  marcas/
  looks/
  produtos/
  community/
  lojas/
  clube/
  avaliacoes/
```

## 1. Home

| Arquivo | Proporção | O que mostrar |
|---|---|---|
| `home/hero-desktop` | 16:9 (2400×1350) | Campanha **“Seu estilo. Suas regras.”**: 2 ou 3 modelos de corpo inteiro com looks C18 e marcas parceiras, sobre concreto com luz quente. Deixe o **terço esquerdo livre** (fundo limpo) para o título. |
| `home/hero-mobile` | 4:5 (1600×2000) | A mesma campanha em vertical, com o **terço superior livre** para o título. |
| `home/shop-the-look` | 4:5 | Foto principal da seção “O look todo é seu.”: um modelo de **corpo inteiro** (cabeça aos pés) com o look `l1`, pose frontal e todas as peças visíveis. |

## 2. Categorias (cards da Home)

Formato 4:5. Deixe o terço inferior mais escuro ou limpo, porque o nome da categoria fica ali.

| Arquivo | O que mostrar |
|---|---|
| `categorias/masculino` | Modelo masculino, do peito para baixo ou corpo inteiro, com camiseta e bermuda. |
| `categorias/feminino` | Modelo feminina com cropped e short ou wide leg. |
| `categorias/calcados` | Par de tênis em close lateral, no chão de concreto, com luz rasante. |
| `categorias/acessorios` | Composição de boné, meia, shoulder bag e óculos sobre concreto, vista de cima ou a 45°. |

## 3. Coleções

Formato 4:5, um clima por foto.

| Arquivo | Coleção | O que mostrar |
|---|---|---|
| `colecoes/street-essentials` | Street Essentials | Rua ou viaduto, look com logo em evidência e tênis robusto. |
| `colecoes/weekend` | Weekend Vibes | Momento relaxado: escada, muro ou varanda, roupas confortáveis em tons neutros. |
| `colecoes/all-black` | All Black | Look todo preto, fundo escuro de concreto, luz recortada. |
| `colecoes/skate-culture` | Skate Culture | Skatista em movimento ou sentado no skate, pista ou praça. |
| `colecoes/verao-carioca` | Verão Carioca | Luz de sol forte, short, regata e chinelo, praia ou calçadão. |
| `colecoes/everyday` | Everyday C18 | Peças básicas C18 no dia a dia: ponto de ônibus, comércio, rua. |

## 4. Marcas

Formato 1:1. Foto de ambiente ou de produto que represente a marca. Não use o logo como imagem; o nome da marca é escrito pela interface.

`marcas/c18` · `marcas/nike` · `marcas/vans` · `marcas/hurley` · `marcas/redley` · `marcas/thug-nine`

## 5. Looks (Shop the Look)

Cada look precisa de **3 fotos** em 4:5:
- `-principal`: **corpo inteiro**, frontal, fundo limpo de concreto, com todas as peças visíveis. É sobre esta foto que ficam os pontos clicáveis de cada peça.
- `-detalhe`: close da combinação da cintura para cima.
- `-movimento`: o modelo andando ou de lado, numa pose mais lifestyle.

Exemplo: `looks/l1-calor-na-baixada-principal.jpg`

| Prefixo do arquivo | Look | Perfil | Peças (devem ser exatamente estas) |
|---|---|---|---|
| `looks/l1-calor-na-baixada` | Calor na Baixada | Masculino · Casual · Fim de semana | Camiseta C18 Ondalha + Bermuda C18 Waffle + Tênis Redley Originals + Boné C18 Dad Hat |
| `looks/l2-street-essentials` | Street Essentials | Masculino · Streetwear · Rolê | Camiseta Thug Nine Logo + Calça C18 Cargo + Tênis Vans MTE Crosspath + Boné C18 Dad Hat |
| `looks/l3-all-black` | All Black | Masculino · Casual · Noite | Polo Tricot Canelada C18 + Bermuda C18 Moletom + Tênis Vans Wayvee 2 + Meia C18 Cano Médio (kit 3) |
| `looks/l4-sessao-de-skate` | Sessão de Skate | Unissex · Skatewear · Pista | Camiseta Vans Classic + Bermuda Vans Range + Tênis Vans Wayvee 2 + Boné Vans Drop V |
| `looks/l5-praia-de-domingo` | Praia de Domingo | Masculino · Surfwear · Praia | Regata C18 Praia + Short C18 PES Ponto + Chinelo C18 Slide + Óculos C18 Retrô |
| `looks/l6-college-verde` | College Verde | Masculino · Streetwear · Dia a dia | Camiseta Nike College + Calça Jeans C18 Reta + Tênis Redley Originals |
| `looks/l7-everyday-marinho` | Everyday Marinho | Masculino · Casual · Trabalho | Camiseta C18 Minimal + Bermuda C18 Sarja + Tênis Nike Court Vision + Meia C18 Cano Médio (kit 3) |
| `looks/l8-leve-e-solto` | Leve e Solto | Feminino · Casual · Fim de semana | Cropped C18 Canelado + Short C18 Moletinho Feminino + Tênis Nike Court Feminino + Shoulder Bag C18 |
| `looks/l9-urbana-wide` | Urbana Wide | Feminino · Streetwear · Noite | Camiseta Vans Feminina Flying V + Calça C18 Wide Leg Feminina + Tênis Vans Old Skool + Shoulder Bag C18 |
| `looks/l10-surf-session` | Surf Session | Masculino · Surfwear · Praia | Camiseta Hurley Everyday + Bermuda Hurley Beachside + Chinelo Hurley One & Only + Boné Hurley Icon Trucker |

## 6. Produtos

Cada produto tem **3 fotos** em 3:4, com o mesmo fundo para todo o catálogo (concreto claro e luz quente):
- `-frente`: peça vestida pelo modelo (roupa) ou par em 3/4 (calçado e acessório). É a foto do card.
- `-costas`: peça vestida de costas, ou a lateral do calçado.
- `-detalhe`: close do tecido, da etiqueta, do cordão, do solado ou do acabamento.

Se o produto tiver várias cores, fotografe a frente de cada cor: `p1-frente-preto.jpg`, `p1-frente-areia.jpg`.

Exemplo: `produtos/p13-frente.jpg`

| Prefixo do arquivo | Marca | Produto | Categoria | Cores | Situação hoje |
|---|---|---|---|---|---|
| `produtos/p1` | C18 | Camiseta C18 Ondalha | Camisetas · Masculino | Off-white, Preto, Areia | Tem foto · faltam costas e detalhe |
| `produtos/p2` | Thug Nine | Camiseta Thug Nine Logo | Camisetas · Masculino | Off-white | Tem foto · faltam costas e detalhe |
| `produtos/p3` | Nike | Camiseta Nike College | Camisetas · Masculino | Verde | Tem foto · faltam costas e detalhe |
| `produtos/p4` | C18 | Bermuda C18 Waffle | Bermudas · Masculino | Off-white, Preto | Tem foto · faltam costas e detalhe |
| `produtos/p5` | C18 | Short C18 PES Ponto | Bermudas · Masculino | Cáqui, Preto | Tem foto · faltam costas e detalhe |
| `produtos/p6` | Hurley | Bermuda Hurley Beachside | Bermudas · Masculino | Preto | Tem foto · faltam costas e detalhe |
| `produtos/p7` | Vans | Tênis Vans Wayvee 2 | Tênis · Unissex | Preto | Tem foto · faltam costas e detalhe |
| `produtos/p8` | Vans | Tênis Vans MTE Crosspath | Tênis · Unissex | Cinza | Tem foto · faltam costas e detalhe |
| `produtos/p9` | Redley | Tênis Redley Originals | Tênis · Unissex | Preto, Branco | Tem foto · faltam costas e detalhe |
| `produtos/p10` | C18 | Calça Jeans C18 Reta | Calças · Masculino | Azul jeans | Tem foto · faltam costas e detalhe |
| `produtos/p11` | C18 | Camiseta C18 Minimal | Camisetas · Masculino | Marinho, Preto, Branco | Tem foto · faltam costas e detalhe |
| `produtos/p12` | C18 | Polo Tricot Canelada C18 | Polos · Masculino | Preto | Tem foto · faltam costas e detalhe |
| `produtos/p13` | C18 | Camiseta C18 Básica Preta | Camisetas · Masculino | Preto | **Sem foto** |
| `produtos/p14` | C18 | Camiseta C18 Oversized Concreto | Camisetas · Masculino | Cinza, Preto | **Sem foto** |
| `produtos/p15` | C18 | Regata C18 Praia | Camisetas · Masculino | Branco, Areia | **Sem foto** |
| `produtos/p16` | Hurley | Camiseta Hurley Everyday | Camisetas · Masculino | Branco, Preto | **Sem foto** |
| `produtos/p17` | Vans | Camiseta Vans Classic | Camisetas · Unissex | Preto, Branco | **Sem foto** |
| `produtos/p18` | Nike | Camiseta Nike Essential | Camisetas · Masculino | Preto, Branco | **Sem foto** |
| `produtos/p19` | Thug Nine | Camiseta Thug Nine King | Camisetas · Masculino | Preto | **Sem foto** |
| `produtos/p20` | C18 | Polo C18 Piquet | Polos · Masculino | Branco, Marinho | **Sem foto** |
| `produtos/p21` | C18 | Bermuda C18 Moletom | Bermudas · Masculino | Cinza, Preto | **Sem foto** |
| `produtos/p22` | C18 | Bermuda C18 Sarja | Bermudas · Masculino | Cáqui, Preto | **Sem foto** |
| `produtos/p23` | Hurley | Boardshort Hurley Phantom | Bermudas · Masculino | Marinho | **Sem foto** |
| `produtos/p24` | Vans | Bermuda Vans Range | Bermudas · Masculino | Preto, Cáqui | **Sem foto** |
| `produtos/p25` | C18 | Calça C18 Cargo | Calças · Masculino | Preto, Cáqui | **Sem foto** |
| `produtos/p26` | C18 | Calça C18 Jogger Moletom | Calças · Masculino | Cinza, Preto | **Sem foto** |
| `produtos/p27` | Vans | Calça Vans Authentic Chino | Calças · Masculino | Preto | **Sem foto** |
| `produtos/p28` | Nike | Tênis Nike Court Vision | Tênis · Unissex | Branco | **Sem foto** |
| `produtos/p29` | Vans | Tênis Vans Old Skool | Tênis · Unissex | Preto | **Sem foto** |
| `produtos/p30` | Redley | Tênis Redley Originals Branco | Tênis · Unissex | Branco | **Sem foto** |
| `produtos/p31` | Redley | Tênis Redley Cano Alto | Tênis · Unissex | Preto | **Sem foto** |
| `produtos/p32` | C18 | Chinelo C18 Slide | Chinelos · Unissex | Preto, Branco | **Sem foto** |
| `produtos/p33` | Hurley | Chinelo Hurley One & Only | Chinelos · Unissex | Preto | **Sem foto** |
| `produtos/p34` | Nike | Chinelo Nike Victori One | Chinelos · Unissex | Preto | **Sem foto** |
| `produtos/p35` | C18 | Boné C18 Dad Hat | Bonés · Unissex | Preto, Off-white | **Sem foto** |
| `produtos/p36` | Vans | Boné Vans Drop V | Bonés · Unissex | Preto | **Sem foto** |
| `produtos/p37` | Hurley | Boné Hurley Icon Trucker | Bonés · Unissex | Preto, Branco | **Sem foto** |
| `produtos/p38` | Nike | Boné Nike Club | Bonés · Unissex | Preto | **Sem foto** |
| `produtos/p39` | C18 | Meia C18 Cano Médio (kit 3) | Acessórios · Unissex | Branco, Preto | **Sem foto** |
| `produtos/p40` | Vans | Mochila Vans Old Skool | Acessórios · Unissex | Preto | **Sem foto** |
| `produtos/p41` | C18 | Shoulder Bag C18 | Acessórios · Unissex | Preto | **Sem foto** |
| `produtos/p42` | C18 | Óculos C18 Retrô | Acessórios · Unissex | Preto | **Sem foto** |
| `produtos/p43` | C18 | Camiseta C18 Baby Look Essencial | Camisetas · Feminino | Branco, Preto, Rosa | **Sem foto** |
| `produtos/p44` | C18 | Cropped C18 Canelado | Camisetas · Feminino | Off-white, Preto | **Sem foto** |
| `produtos/p45` | C18 | Short C18 Moletinho Feminino | Bermudas · Feminino | Cinza, Rosa | **Sem foto** |
| `produtos/p46` | Vans | Camiseta Vans Feminina Flying V | Camisetas · Feminino | Preto, Branco | **Sem foto** |
| `produtos/p47` | Hurley | Top Hurley Surf Feminino | Camisetas · Feminino | Preto | **Sem foto** |
| `produtos/p48` | C18 | Calça C18 Wide Leg Feminina | Calças · Feminino | Preto, Azul jeans | **Sem foto** |
| `produtos/p49` | Nike | Tênis Nike Court Feminino | Tênis · Feminino | Branco, Rosa | **Sem foto** |
| `produtos/p50` | C18 | Moletom C18 Cropped Feminino | Camisetas · Feminino | Cinza, Preto | **Sem foto** |

## 7. C18 Community

Formato 4:5. Retrato do criador **usando o look ligado ao conteúdo**, em um lugar real do Rio ou da Baixada. Use pessoas reais com autorização de imagem; hoje os criadores são personagens fictícios.

| Arquivo | Conteúdo | Look usado |
|---|---|---|
| `community/c1` | Meu look de sábado na Baixada | Street Essentials |
| `community/c2` | Skate como estilo de vida | Sessão de Skate |
| `community/c3` | Off-white é o novo preto do verão | Calor na Baixada |
| `community/c4` | Leve e solto para o fim de semana | Leve e Solto |
| `community/c5` | Encontro de skate na Unidade Demo 1 | Sessão de Skate |
| `community/c6` | Do mar ao bar em um look | Praia de Domingo |

## 8. Lojas

Formato 16:9, para cada unidade: `lojas/s1-fachada` e `lojas/s1-interior` (e assim por diante até `s5`). A fachada deve mostrar a placa da loja. O interior deve mostrar a vitrine ou as araras com boa luz. Envie junto a lista oficial de unidades: nome, endereço, horários, telefone e WhatsApp.

## 9. Clube C18

| Arquivo | Proporção | O que mostrar |
|---|---|---|
| `clube/acesso-antecipado` | 16:9 | Lançamento em destaque (hoje o Vans Wayvee 2): produto em still dramático, fundo escuro. |
| `clube/beneficios` | 4:5 | Cliente na loja sendo atendido ou retirando um pedido no balcão. |

## 10. Avaliações (fotos de clientes)

Três fotos em 1:1 no estilo “foto de cliente”: espelho, rua, celular, luz natural. `avaliacoes/r1`, `avaliacoes/r2`, `avaliacoes/r3`. Use fotos reais com autorização ou produzidas nesse estilo.

## Logomarca

Envie o **arquivo-mestre do logo C18** em SVG ou PNG transparente, nas versões positiva e negativa. Hoje o protótipo usa a tarja textual provisória “CENSURA 18”.
