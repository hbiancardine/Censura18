# Integrar a biblioteca fotográfica da Censura 18 ao protótipo

Trabalhe na versão existente do e-commerce Censura 18 no Claude Design. Importe o ZIP anexo, aplique as substituições e entregue o protótipo navegável atualizado. Use o Design System, os componentes existentes, os 50 produtos e os dez looks já cadastrados.

## Importação e fontes de dados

1. Extraia `fotos-c18-HD/`. Leia `manifesto.csv` como CSV UTF-8 com BOM e delimitador ponto e vírgula. Use a coluna `arquivo` para localizar o arquivo dentro da extração e `destino` para o caminho relativo no projeto. Os nomes são sensíveis a maiúsculas. A raiz de publicação do protótipo é `fotos-c18/`.
2. Instale apenas as linhas com `entregue=sim` cujo JPG exista. Elas podem substituir o arquivo anterior de mesmo destino. Uma linha pendente representa uma necessidade de produção. Mantenha seu tratamento de ausência no componente e evite criar um `src` para o caminho ausente. As URLs de pesquisa do CSV servem à conferência do catálogo. Use somente os arquivos locais como imagens da interface.
3. Atualize o registro em `app/data.js` e os registros correspondentes de `fotos-c18/manifesto-assets.json` com caminho, descrição, alt, proporção, origem, dimensões e aplicações. Faça a atualização por chave ou caminho para preservar os registros de produtos que aguardam material. Revise os literais de caminho e alt nos componentes, inclusive nos dois heros em `PageHome.dc.html`.
4. Exiba “Imagem conceitual gerada por IA” junto às galerias e nos contextos em que a foto poderia ser interpretada como imagem oficial, depoimento ou registro de evento. Use texto HTML acessível fora do JPG. A coluna `status_comercial` distingue os conceitos do protótipo das fotografias documentais que aguardam autorização.

## Aplicação por tela

| Tela | Implementação |
| --- | --- |
| Home, campanha | Use a foto desktop a partir do breakpoint existente de 640 px e a mobile abaixo dele. O desktop tem área de texto à esquerda. A mobile tem espaço superior. Mostre o casal inteiro sempre que a proporção do container permitir. Use o alt do CSV, que descreve dois modelos. |
| Home, categorias, coleções e marcas | Substitua os quatro cards de categoria, seis coleções e seis ambientes de marcas. Reaproveite os mesmos caminhos no menu e nas vitrines correspondentes. Preserve texto legível sobre a foto e carregamento tardio dos cards. |
| Home, O look todo é seu | Use `home/shop-the-look.jpg` como foto exclusiva da seção, associada ao L1. O destino do clique continua sendo L1. Use coordenadas próprias para essa foto. |
| Shop the Look | Cada ID de look tem principal, detalhe e movimento. Use a principal em cards, busca, salvos, mega menu e miniatura de grupo da sacola. A galeria usa as três na ordem do briefing. Mostre marcadores somente sobre a principal. |
| Community | Vincule `community/c1.jpg` a `c6.jpg` a `D.posts` pelo ID. Use `post.img` tanto no card como no artigo, conferindo eventuais trechos que ainda priorizem a imagem do look. Preserve os vínculos de looks c1→L2, c2→L4, c3→L1, c4→L8, c5→L4 e c6→L5. Identifique personagens e evento como demonstração. |
| Clube | Use `clube/beneficios.jpg` na seção de benefícios/retirada. Use `clube/acesso-antecipado.jpg` como banner editorial ilustrativo. A fotografia comercial do p7 continua dependente de arquivo oficial aprovado. |
| Avaliações | As três imagens `avaliacoes/r1.jpg` a `r3.jpg` são exemplos fictícios. Em `PageProduct.dc.html`, se o mockup mostrar estes exemplos, use uma área “Fotos ilustrativas do protótipo”, fora dos registros de compra verificada. A implementação antiga reutiliza `prod.image` como se fosse foto de cliente. Remova essa associação. Exiba fotos de compradores somente quando houver mídia vinculada à avaliação e autorização. |
| Produtos e lojas | Use as linhas documentais somente quando houver JPG aprovado e correspondência confirmada. Para ocultar imagens de campanha antigas e de baixa resolução, use o fallback já existente de produto ou unidade, sem gerar requisições quebradas. Oculte também antigos detalhes de campanha em `D.gallery` quando forem os únicos materiais disponíveis. A visão de estudo pode conservar as referências originais em arquivo. |

## Marcadores dos looks

As coordenadas abaixo são pontos de partida para a visualização demonstrativa em porcentagem `(x, y)`, da esquerda e do topo, sobre o arquivo inteiro 4:5. Vincule o clique à peça da lista com a indicação de composição conceitual. A venda com correspondência visual oficial depende da validação da referência de estoque. Desative o marcador quando a área visível não identificar a peça. Os marcadores pertencem à foto, por isso a galeria de detalhes e as peças trocadas pelo usuário precisam tratar essa relação.

| Principal | Pontos de partida para o protótipo |
| --- | --- |
| L1 | p1 (50,35), p4 (49,59), p9 (60,88), p35 (48,10) |
| L2 | p25 (47,66), p8 (41,88), p35 (50,10). p2 permanece na lista para conferir a assinatura. |
| L3 | p12 (51,32), p21 (51,58), p7 (62,87), p39 (60,80) |
| L4 | p24 (53,58), p7 (60,85), p36 (51,10). p17 permanece na lista para conferir a estampa. |
| L5 | p15 (50,32), p5 (48,55), p32 (60,88). p42 permanece na lista para conferir as lentes. |
| L6 | p3 (49,34), p10 (55,66), p9 (57,88) |
| L7 | p11 (50,34), p22 (47,60), p28 (60,88), p39 (58,82) |
| L8 | p44 (52,32), p45 (56,52), p49 (59,87), p41 (42,47) |
| L9 | p46 (53,32), p48 (55,65), p41 (40,47). p29 permanece na lista porque a barra cobre a lateral. |
| L10 | p16 (50,35), p6 (51,58), p33 (40,88), p37 (50,10) |

Confira cada ponto em 390 px e 1440 px de largura de viewport. Use a mesma caixa com `aspect-ratio: 4/5` para foto e marcadores, sem recorte adicional. Quando houver letterbox, posicione os marcadores sobre o retângulo da imagem. Se um arquivo estiver marcado abaixo do mínimo, ajuste a posição com base no enquadramento efetivamente instalado.

## Homologação da importação

- Percorra Home desktop/mobile, vitrines, os dez looks, Community, Clube, página de produto, sacola e lojas. Confirme resolução, alt, rótulos e ausência de 404 nos recursos instalados.
- Valide a legibilidade dos títulos e o carregamento prioritário apenas dos recursos visíveis no primeiro quadro. Mantenha proporções e dimensões intrínsecas para evitar saltos de layout.
- Abra os dez looks e as três imagens de cada galeria. Verifique sincronismo de miniatura, foto principal e marcadores após mudança de ângulo ou substituição de peça.
- Ao concluir, informe quantos JPGs foram aplicados e em quais superfícies, quais fotos aguardam autorização comercial e quais registros documentais continuam sem arquivo. Inclua as páginas efetivamente testadas.
