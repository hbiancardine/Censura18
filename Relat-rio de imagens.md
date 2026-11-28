# Relatório — integração da biblioteca fotográfica (entrega parcial)

## Números

- **Imagens recebidas:** 49 JPGs, todos conceituais gerados por IA, em `fotos-c18-parcial`.
- **Imagens implementadas:** 48, copiadas para `fotos-c18/` sem alteração no arquivo.
  - Home: 2 heros.
  - Categorias: 4.
  - Coleções: 6.
  - Marcas: 6.
  - Looks: 30 (principal, detalhe e movimento dos 10 looks).
- **Não aplicada:** `home/shop-the-look.jpg`. É cópia de `looks/l1-calor-na-baixada-principal.jpg`, e a Home usa o asset do L1 para não duplicar o arquivo.

## Áreas atualizadas

- **Home · Hero:** a imagem desktop entra a partir de 640px de largura e a mobile abaixo disso. Os textos ficam sobre a área livre da foto, com degradê leve e sem véu escuro em tela cheia. A imagem lateral da Ondalha saiu do hero.
- **Home · Categorias:** os 4 cards usam as fotos recebidas, com o rótulo e a contagem de produtos reorganizados para não se sobrepor.
- **Home · Shop the Look:** foto principal do L1, com marcadores revisados.
- **Coleções:** as 6 fotos aparecem nos cards da Home.
- **Marcas:** as 6 fotos aparecem nos cards da Home e do catálogo de marcas. O nome da marca continua como texto da interface.
- **Cards de look:** a foto principal aparece em todos os lugares onde há card de look.
  - Páginas: Home, vitrine Shop the Look, Complete seu look (produto), busca e looks salvos.
  - Mega menu.
  - Community: cada post aponta para um look.
- **Detalhe do look:** foto principal, mais uma galeria com principal, detalhe e movimento. Os marcadores aparecem só na foto principal. A coluna da foto tem largura máxima de 600px para a pessoa aparecer de corpo inteiro.
- **Sacola:** o grupo do look mostra a miniatura da foto principal.

## Placeholders eliminados

- Todas as composições por peças dos 10 looks.
- O fundo de concreto genérico do hero.
- As imagens provisórias das categorias Feminino e Acessórios, que eram texturas de tecido.
- As fotos das 6 coleções e das 6 marcas, que eram fotos de produtos.

## Hotspots revisados

Todas as coordenadas foram refeitas em porcentagem sobre as fotos novas. Peças que não aparecem fielmente na foto ficaram **sem marcador** e continuam acessíveis pela lista do look.

| Look | Peça sem marcador | Motivo |
|---|---|---|
| L1 Calor na Baixada | Camiseta C18 Ondalha | A foto mostra camiseta preta; o cadastro é off-white |
| L1 Calor na Baixada | Bermuda C18 Waffle | A foto mostra bermuda cargo cáqui; o cadastro é waffle off-white |
| L2 Street Essentials | Tênis Vans MTE Crosspath | A foto mostra tênis preto e branco; o cadastro é o Crosspath cinza |
| L5 Praia de Domingo | Short C18 PES Ponto | A foto mostra boardshort estampada; o cadastro é o short cáqui |
| L8 Leve e Solto | Short C18 Moletinho Feminino | A foto mostra short bege de alfaiataria; o cadastro é moletinho cinza ou rosa |
| L9 Urbana Wide | Tênis Vans Old Skool | A foto mostra tênis branco; o cadastro é o Old Skool preto |
| L9 Urbana Wide | Shoulder Bag C18 | A bolsa não aparece na foto principal |
| L10 Surf Session | Bermuda Hurley Beachside | A foto mostra boardshort estampada; o cadastro é preto com recorte cáqui |
| L10 Surf Session | Chinelo Hurley One & Only | Os pés não estão claros (descalço ou chinelo indefinido) |

## Imagens com divergência em relação aos produtos cadastrados

- **Fotos dos looks:** a maioria mostra peças parecidas, mas com cor, logo ou estampa diferentes do SKU cadastrado (ver tabela acima). Nos logos, os textos gerados por IA estão ilegíveis ou não correspondem à marca.
- **L1 Calor na Baixada:** o conceito cadastrado é off-white. A foto é preta e cáqui.
- **`marcas/redley.jpg`:** mostra um tênis vermelho no estilo Vans, não um Redley.
- **`categorias/calcados.jpg` e `marcas/vans.jpg`:** mostram tênis no estilo Vans Old Skool. Não foram associados a nenhum SKU.

## Imagens que precisam de melhor resolução

**Todas as 49.** Elas têm entre 91 e 341 px no lado maior, e o mínimo solicitado é 1600 px (2400 px no hero). Aparecem desfocadas no desktop e não servem para publicação. A interface mostra a etiqueta “Imagem conceitual” nos looks.

## Estrutura pronta para as próximas entregas

- **Registro central:** `app/data.js` concentra coleções, marcas, categorias, looks e heros. Trocar um caminho ali atualiza todos os componentes que usam aquele asset.
- **Manifesto:** `fotos-c18/manifesto-assets.json` tem 99 registros, com identificador, categoria, caminho, descrição, texto alternativo, proporção, origem, status e aplicações.
- **Fotos de produto preservadas:** as 12 fotos da campanha que já existiam (`ds/assets/Produto`) continuam como estão. Nenhuma foto de look foi usada como foto de produto.
- **Carregamento:** o hero e a foto principal do look carregam com prioridade. Os cards abaixo da primeira dobra usam carregamento tardio (lazy loading). Os containers têm proporção fixa, então o layout não pula enquanto as fotos carregam.

## Imagens ainda pendentes (nome e caminho exatos)

### Produtos

Faltam fotos de frente, costas e detalhe, além da frente de cada cor. O padrão de nome é `fotos-c18/produtos/{id}-frente.jpg`, `{id}-costas.jpg`, `{id}-detalhe.jpg` e `{id}-frente-{cor}.jpg`. A lista completa está em `uploads/fotos-c18-parcial/manifesto.csv`.

- **38 SKUs sem nenhuma foto:** p13, p14, p15, p16, p17, p18, p19, p20, p21, p22, p23, p24, p25, p26, p27, p28, p29, p30, p31, p32, p33, p34, p35, p36, p37, p38, p39, p40, p41, p42, p43, p44, p45, p46, p47, p48, p49, p50.
- **p1–p12:** já têm a foto de frente da campanha, mas faltam costas, detalhe e as variantes de cor.

### Demais áreas

- **Community:** `fotos-c18/community/c1.jpg` … `c6.jpg`.
- **Lojas:** `fotos-c18/lojas/s1-fachada.jpg`, `s1-interior.jpg` … `s5-fachada.jpg`, `s5-interior.jpg`.
- **Clube C18:** `fotos-c18/clube/acesso-antecipado.jpg` e `fotos-c18/clube/beneficios.jpg`.
- **Avaliações:** `fotos-c18/avaliacoes/r1.jpg` … `r3.jpg`.
- **Logomarca:** arquivo-mestre em SVG ou PNG, positiva e negativa.
- **Hero:** `home/hero-desktop.jpg` (2400×1350) e `home/hero-mobile.jpg` (1600×2000) em alta resolução.
- **Looks:** as fotos em alta resolução e fiéis aos SKUs cadastrados. Isso permite marcar as peças que hoje estão sem marcador.
