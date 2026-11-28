# Fotos de produto — o que produzir

Este briefing vale para as fotos individuais de produto. Elas vão para o card de produto, a página do produto, a sacola, o checkout, os pedidos e a lista de peças dos looks.

## 1. Regras gerais (todas as fotos)

- **Formato:** JPG, proporção **3:4** (retrato), mínimo **1600 × 2133 px**, ideal 2400 × 3200 px, perfil sRGB.
- **Peça real:** a foto deve mostrar **o SKU exato**, com o mesmo modelo, a mesma cor, o mesmo logo e a mesma estampa vendidos. Nada de imagem de IA nem foto de outro modelo parecido.
- **Nenhum texto na imagem:** sem preço, nome, selo, marca d'água ou legenda.
- **Fundo e luz:**
  - Fundo neutro e consistente em todo o catálogo: concreto claro desfocado, ou cinza-claro liso (#EDEDEA a #F5F5F3).
  - Luz quente e suave, como na campanha. Sombra leve, sem estourar o branco.
  - A cor da peça precisa ser fiel. Use cartela de cor na sessão.
- **Enquadramento:** a peça centralizada, ocupando de 70% a 80% da altura, com margem de respiro igual nos quatro lados. Nada da peça pode ficar cortado.
- **Padrão por tipo:** o mesmo ângulo e a mesma escala para todos os produtos de uma categoria (todas as camisetas iguais entre si, todos os tênis iguais entre si). Isso deixa a grade do catálogo alinhada.
- **Sem modelo nas fotos obrigatórias:** frente, costas, detalhe e as variantes de cor devem ser still (peça sozinha, sem modelo). A foto vestida é opcional (item 3).
- **Nome do arquivo:** exatamente como na tabela, em minúsculas e sem acento, na pasta `fotos-c18/produtos/`.

## 2. As fotos de cada produto

| Arquivo | O que mostrar | Onde aparece |
|---|---|---|
| `{id}-frente.jpg` | Peça inteira de frente, na cor principal (a primeira listada) | Card, página do produto (1ª foto), sacola, checkout, pedido, lista do look |
| `{id}-costas.jpg` | Peça inteira de costas, mesmo enquadramento da frente | Galeria da página do produto |
| `{id}-detalhe.jpg` | Close de tecido, acabamento, etiqueta ou logo (ver observação na tabela) | Galeria da página do produto |
| `{id}-frente-{cor}.jpg` | Frente em **cada cor** cadastrada, idêntica à foto de frente | Troca de cor no card e na página do produto |

**Ângulos por tipo de produto:**

- **Parte de cima** (camiseta, polo, regata, cropped, moletom): peça plana ou em manequim invisível, com mangas alinhadas e sem dobras. Detalhe na gola, no tecido ou na estampa.
- **Parte de baixo** (bermuda, short, calça): de frente, cintura no topo, barra embaixo, com a perna inteira visível. Detalhe no cós, no cordão, no bolso ou na etiqueta.
- **Tênis:**
  - A frente é o **pé direito em perfil lateral externo**, com a ponta para a esquerda.
  - As costas são o **calcanhar** com os dois pés juntos.
  - O detalhe é a lingueta, o logo ou o solado.
- **Chinelo:** o par visto de cima, a 90°. Costas: o solado. Detalhe: a tira e o logo.
- **Boné:** de frente, levemente de 3/4. Costas: o fecho. Detalhe: o bordado.
- **Acessórios** (meia, mochila, bolsa, óculos): de frente, inteiro. Costas: o verso, as alças ou as hastes. Detalhe: o acabamento.

## 3. Opcional, recomendado para conversão

- **`{id}-modelo.jpg`:** peça vestida, em 3:4, recorte do pescoço ao joelho (ou ao pé, para calçados e calças). Mesma luz e mesmo fundo. A interface já aceita essa foto como 4ª imagem da galeria.
- **Diversidade:** fotos femininas com modelo feminina nos produtos marcados como “fem.”. Varie tom de pele e tipo de corpo ao longo do catálogo.

## 4. Produtos sem nenhuma foto (38 SKUs, 159 arquivos)

| ID | Produto | Tipo | Cores | Atenção na foto | Arquivos |
|---|---|---|---|---|---|
| p13 | C18 · Camiseta C18 Básica Preta | Parte de cima | Preto | Assinatura “CENSURA 18” pequena no peito, como na Ondalha | `p13-frente.jpg`<br>`p13-costas.jpg`<br>`p13-detalhe.jpg` |
| p14 | C18 · Camiseta C18 Oversized Concreto | Parte de cima | Cinza, Preto | Modelagem oversized; caimento solto deve aparecer | `p14-frente.jpg`<br>`p14-costas.jpg`<br>`p14-detalhe.jpg`<br>`p14-frente-cinza.jpg`<br>`p14-frente-preto.jpg` |
| p15 | C18 · Regata C18 Praia | Parte de cima | Branco, Areia | Regata; cava aberta visível | `p15-frente.jpg`<br>`p15-costas.jpg`<br>`p15-detalhe.jpg`<br>`p15-frente-branco.jpg`<br>`p15-frente-areia.jpg` |
| p16 | Hurley · Camiseta Hurley Everyday | Parte de cima | Branco, Preto | Logo Hurley no peito | `p16-frente.jpg`<br>`p16-costas.jpg`<br>`p16-detalhe.jpg`<br>`p16-frente-branco.jpg`<br>`p16-frente-preto.jpg` |
| p17 | Vans · Camiseta Vans Classic | Parte de cima | Preto, Branco | Logo Vans clássico no peito | `p17-frente.jpg`<br>`p17-costas.jpg`<br>`p17-detalhe.jpg`<br>`p17-frente-preto.jpg`<br>`p17-frente-branco.jpg` |
| p18 | Nike · Camiseta Nike Essential | Parte de cima | Preto, Branco | Swoosh/logo Nike pequeno no peito | `p18-frente.jpg`<br>`p18-costas.jpg`<br>`p18-detalhe.jpg`<br>`p18-frente-preto.jpg`<br>`p18-frente-branco.jpg` |
| p19 | Thug Nine · Camiseta Thug Nine King | Parte de cima | Preto | Estampa “King” da Thug Nine no peito; costas se houver estampa | `p19-frente.jpg`<br>`p19-costas.jpg`<br>`p19-detalhe.jpg` |
| p20 | C18 · Polo C18 Piquet | Parte de cima | Branco, Marinho | Gola polo e botões em close no detalhe | `p20-frente.jpg`<br>`p20-costas.jpg`<br>`p20-detalhe.jpg`<br>`p20-frente-branco.jpg`<br>`p20-frente-marinho.jpg` |
| p21 | C18 · Bermuda C18 Moletom | Parte de baixo | Cinza, Preto | Cordão e elástico da cintura no detalhe | `p21-frente.jpg`<br>`p21-costas.jpg`<br>`p21-detalhe.jpg`<br>`p21-frente-cinza.jpg`<br>`p21-frente-preto.jpg` |
| p22 | C18 · Bermuda C18 Sarja | Parte de baixo | Cáqui, Preto | Sarja; bolsos e passantes no detalhe | `p22-frente.jpg`<br>`p22-costas.jpg`<br>`p22-detalhe.jpg`<br>`p22-frente-caqui.jpg`<br>`p22-frente-preto.jpg` |
| p23 | Hurley · Boardshort Hurley Phantom | Parte de baixo | Marinho | Boardshort; estampa completa visível na frente | `p23-frente.jpg`<br>`p23-costas.jpg`<br>`p23-detalhe.jpg` |
| p24 | Vans · Bermuda Vans Range | Parte de baixo | Preto, Cáqui | Bolsos e etiqueta Vans no detalhe | `p24-frente.jpg`<br>`p24-costas.jpg`<br>`p24-detalhe.jpg`<br>`p24-frente-preto.jpg`<br>`p24-frente-caqui.jpg` |
| p25 | C18 · Calça C18 Cargo | Parte de baixo | Preto, Cáqui | Bolsos cargo laterais visíveis na frente | `p25-frente.jpg`<br>`p25-costas.jpg`<br>`p25-detalhe.jpg`<br>`p25-frente-preto.jpg`<br>`p25-frente-caqui.jpg` |
| p26 | C18 · Calça C18 Jogger Moletom | Parte de baixo | Cinza, Preto | Punho do jogger no detalhe | `p26-frente.jpg`<br>`p26-costas.jpg`<br>`p26-detalhe.jpg`<br>`p26-frente-cinza.jpg`<br>`p26-frente-preto.jpg` |
| p27 | Vans · Calça Vans Authentic Chino | Parte de baixo | Preto | Chino; cós e bolso no detalhe | `p27-frente.jpg`<br>`p27-costas.jpg`<br>`p27-detalhe.jpg` |
| p28 | Nike · Tênis Nike Court Vision | Tênis | Branco | Swoosh lateral visível | `p28-frente.jpg`<br>`p28-costas.jpg`<br>`p28-detalhe.jpg` |
| p29 | Vans · Tênis Vans Old Skool | Tênis | Preto | Faixa lateral “jazz stripe” visível | `p29-frente.jpg`<br>`p29-costas.jpg`<br>`p29-detalhe.jpg` |
| p30 | Redley · Tênis Redley Originals Branco | Tênis | Branco | Mesmo modelo do p9 (Redley Originals), só que branco; friso vermelho visível | `p30-frente.jpg`<br>`p30-costas.jpg`<br>`p30-detalhe.jpg` |
| p31 | Redley · Tênis Redley Cano Alto | Tênis | Preto | Cano alto; ilhoses e lingueta no detalhe | `p31-frente.jpg`<br>`p31-costas.jpg`<br>`p31-detalhe.jpg` |
| p32 | C18 · Chinelo C18 Slide | Chinelo | Preto, Branco | Slide com logo C18 na tira | `p32-frente.jpg`<br>`p32-costas.jpg`<br>`p32-detalhe.jpg`<br>`p32-frente-preto.jpg`<br>`p32-frente-branco.jpg` |
| p33 | Hurley · Chinelo Hurley One & Only | Chinelo | Preto | Logo Hurley na tira | `p33-frente.jpg`<br>`p33-costas.jpg`<br>`p33-detalhe.jpg` |
| p34 | Nike · Chinelo Nike Victori One | Chinelo | Preto | Logo Nike na tira | `p34-frente.jpg`<br>`p34-costas.jpg`<br>`p34-detalhe.jpg` |
| p35 | C18 · Boné C18 Dad Hat | Boné | Preto, Off-white | Bordado C18 frontal; fecho traseiro na foto de costas | `p35-frente.jpg`<br>`p35-costas.jpg`<br>`p35-detalhe.jpg`<br>`p35-frente-preto.jpg`<br>`p35-frente-off-white.jpg` |
| p36 | Vans · Boné Vans Drop V | Boné | Preto | Logo Drop V frontal; aba curva | `p36-frente.jpg`<br>`p36-costas.jpg`<br>`p36-detalhe.jpg` |
| p37 | Hurley · Boné Hurley Icon Trucker | Boné | Preto, Branco | Trucker com tela traseira visível nas costas | `p37-frente.jpg`<br>`p37-costas.jpg`<br>`p37-detalhe.jpg`<br>`p37-frente-preto.jpg`<br>`p37-frente-branco.jpg` |
| p38 | Nike · Boné Nike Club | Boné | Preto | Logo Nike frontal | `p38-frente.jpg`<br>`p38-costas.jpg`<br>`p38-detalhe.jpg` |
| p39 | C18 · Meia C18 Cano Médio (kit 3) | Acessório | Branco, Preto | Kit de 3 pares lado a lado; cano médio | `p39-frente.jpg`<br>`p39-costas.jpg`<br>`p39-detalhe.jpg`<br>`p39-frente-branco.jpg`<br>`p39-frente-preto.jpg` |
| p40 | Vans · Mochila Vans Old Skool | Acessório | Preto | Mochila; alças e compartimentos nas costas/detalhe | `p40-frente.jpg`<br>`p40-costas.jpg`<br>`p40-detalhe.jpg` |
| p41 | C18 · Shoulder Bag C18 | Acessório | Preto | Alça ajustável e fecho no detalhe | `p41-frente.jpg`<br>`p41-costas.jpg`<br>`p41-detalhe.jpg` |
| p42 | C18 · Óculos C18 Retrô | Acessório | Preto | Óculos de frente e de 3/4; lente e haste no detalhe | `p42-frente.jpg`<br>`p42-costas.jpg`<br>`p42-detalhe.jpg` |
| p43 | C18 · Camiseta C18 Baby Look Essencial | Parte de cima (fem.) | Branco, Preto, Rosa | Modelagem baby look feminina | `p43-frente.jpg`<br>`p43-costas.jpg`<br>`p43-detalhe.jpg`<br>`p43-frente-branco.jpg`<br>`p43-frente-preto.jpg`<br>`p43-frente-rosa.jpg` |
| p44 | C18 · Cropped C18 Canelado | Parte de cima (fem.) | Off-white, Preto | Canelado em close no detalhe | `p44-frente.jpg`<br>`p44-costas.jpg`<br>`p44-detalhe.jpg`<br>`p44-frente-off-white.jpg`<br>`p44-frente-preto.jpg` |
| p45 | C18 · Short C18 Moletinho Feminino | Parte de baixo (fem.) | Cinza, Rosa | Moletinho; cordão da cintura no detalhe | `p45-frente.jpg`<br>`p45-costas.jpg`<br>`p45-detalhe.jpg`<br>`p45-frente-cinza.jpg`<br>`p45-frente-rosa.jpg` |
| p46 | Vans · Camiseta Vans Feminina Flying V | Parte de cima (fem.) | Preto, Branco | Logo Flying V da Vans no peito | `p46-frente.jpg`<br>`p46-costas.jpg`<br>`p46-detalhe.jpg`<br>`p46-frente-preto.jpg`<br>`p46-frente-branco.jpg` |
| p47 | Hurley · Top Hurley Surf Feminino | Parte de cima (fem.) | Preto | Top de surf; costas e alças importantes | `p47-frente.jpg`<br>`p47-costas.jpg`<br>`p47-detalhe.jpg` |
| p48 | C18 · Calça C18 Wide Leg Feminina | Parte de baixo (fem.) | Preto, Azul jeans | Wide leg; perna inteira até o pé na foto do modelo | `p48-frente.jpg`<br>`p48-costas.jpg`<br>`p48-detalhe.jpg`<br>`p48-frente-preto.jpg`<br>`p48-frente-azul-jeans.jpg` |
| p49 | Nike · Tênis Nike Court Feminino | Tênis (fem.) | Branco, Rosa | Swoosh lateral; versão rosa com o mesmo ângulo | `p49-frente.jpg`<br>`p49-costas.jpg`<br>`p49-detalhe.jpg`<br>`p49-frente-branco.jpg`<br>`p49-frente-rosa.jpg` |
| p50 | C18 · Moletom C18 Cropped Feminino | Parte de cima (fem.) | Cinza, Preto | Cropped; barra curta e capuz/gola no detalhe | `p50-frente.jpg`<br>`p50-costas.jpg`<br>`p50-detalhe.jpg`<br>`p50-frente-cinza.jpg`<br>`p50-frente-preto.jpg` |

## 5. Produtos que já têm a foto de frente (12 SKUs)

A foto atual vem da campanha e pode ser mantida como frente até chegar a definitiva. Faltam:

| ID | Produto | Cores | Arquivos |
|---|---|---|---|
| p1 | C18 · Camiseta C18 Ondalha | Off-white, Preto, Areia | `p1-costas.jpg`<br>`p1-detalhe.jpg`<br>`p1-frente-off-white.jpg`<br>`p1-frente-preto.jpg`<br>`p1-frente-areia.jpg` |
| p2 | Thug Nine · Camiseta Thug Nine Logo | Off-white | `p2-costas.jpg`<br>`p2-detalhe.jpg` |
| p3 | Nike · Camiseta Nike College | Verde | `p3-costas.jpg`<br>`p3-detalhe.jpg` |
| p4 | C18 · Bermuda C18 Waffle | Off-white, Preto | `p4-costas.jpg`<br>`p4-detalhe.jpg`<br>`p4-frente-off-white.jpg`<br>`p4-frente-preto.jpg` |
| p5 | C18 · Short C18 PES Ponto | Cáqui, Preto | `p5-costas.jpg`<br>`p5-detalhe.jpg`<br>`p5-frente-caqui.jpg`<br>`p5-frente-preto.jpg` |
| p6 | Hurley · Bermuda Hurley Beachside | Preto | `p6-costas.jpg`<br>`p6-detalhe.jpg` |
| p7 | Vans · Tênis Vans Wayvee 2 | Preto | `p7-costas.jpg`<br>`p7-detalhe.jpg` |
| p8 | Vans · Tênis Vans MTE Crosspath | Cinza | `p8-costas.jpg`<br>`p8-detalhe.jpg` |
| p9 | Redley · Tênis Redley Originals | Preto, Branco | `p9-costas.jpg`<br>`p9-detalhe.jpg`<br>`p9-frente-preto.jpg`<br>`p9-frente-branco.jpg` |
| p10 | C18 · Calça Jeans C18 Reta | Azul jeans | `p10-costas.jpg`<br>`p10-detalhe.jpg` |
| p11 | C18 · Camiseta C18 Minimal | Marinho, Preto, Branco | `p11-costas.jpg`<br>`p11-detalhe.jpg`<br>`p11-frente-marinho.jpg`<br>`p11-frente-preto.jpg`<br>`p11-frente-branco.jpg` |
| p12 | C18 · Polo Tricot Canelada C18 | Preto | `p12-costas.jpg`<br>`p12-detalhe.jpg` |

Se a sessão nova produzir também `{id}-frente.jpg` desses 12 produtos, no padrão do item 1, ela substitui a foto da campanha automaticamente.

## 6. Antes de enviar, confira

1. O arquivo mostra o mesmo SKU, a mesma cor e o mesmo logo do cadastro.
2. Está em 3:4, com 1600 px ou mais na largura.
3. Não tem nenhum texto, preço ou marca d'água.
4. O nome do arquivo está igual ao da tabela.
5. O fundo, a luz e a escala estão iguais aos dos outros produtos da mesma categoria.
6. Existe autorização de uso comercial, principalmente para os logos de Nike, Vans, Hurley, Redley e Thug Nine.
