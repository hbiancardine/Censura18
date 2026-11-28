# Commerce Patterns

Padrões de uso dos componentes — **não** são telas aprovadas. Telas completas (Home, PLP, PDP, checkout) só após aprovação deste sistema.

## Catálogo (PLP)

Breadcrumb → título `h1` → CategoryNav (chips) → barra Filtrar/Ordenar (mobile) ou Filters em sidebar (desktop) → grid de ProductCard (2/3/4 col) → Pagination (load-more no mobile). Filtros aplicados aparecem como chips removíveis. Estado vazio com “Limpar filtros”.

## Produto (PDP)

ProductGallery (3:4) · overline de marca + `h3` nome · Rating · Price `lg` · ColorSelector · SizeSelector + SizeGuide · Availability · CTA “Adicionar à sacola” (largura total no mobile, barra fixa ao rolar) · FavoriteButton · StockCheck (“Disponível na loja?”) · ShippingCalculator · Accordion (descrição, composição, trocas) · “Complete o look” (LookCard) · ReviewSummary + ReviewCard · ProductShelf de relacionados.

## Shop the Look

Pilar estratégico. LookGallery → página do look com **ShopTheLook**: hotspots numerados + lista textual, tamanho e cor por peça, remover/incluir, trocar por alternativas, disponibilidade, subtotal, desconto do look, total, economia e **um CTA** “Comprar look completo”. Na sacola, as peças ficam agrupadas (CartLookGroup). Regras:
- Desconto do look é **configurável** (`percent`, `fixed`, `none`, mínimo de peças) e **demonstrativo** — 10% com 3 peças **não** é regra oficial.
- Compra individual das peças sempre disponível.
- Peça esgotada bloqueia o CTA até ser trocada ou removida; tamanho faltando gera erro por peça.

## Sacola

CartItem / CartLookGroup → CouponInput → ShippingCalculator → OrderSummary (sticky no desktop; barra fixa com total + CTA no mobile) → ProductShelf. Erros de estoque aparecem no item e bloqueiam o checkout.

## Checkout

Header reduzido (só assinatura + “Compra segura”) → CheckoutStepper (Identificação, Entrega, Pagamento, Revisão) → AuthPanel (entrar / criar conta / visitante) → AddressCard → DeliveryMethod → PaymentMethod (cartão com parcelamento ou Pix) → revisão → OrderConfirmation. **Pagamentos simulados apenas.**

## Omnichannel

Conceitos que a interface nunca mistura:

| | Compra + entrega | Compra + retirada | Reserva para experimentar |
|---|---|---|---|
| Pagamento | online, agora | online, agora | **nenhum** |
| Peça garantida | sim | sim | por prazo (ex.: 24h — demo) |
| Decisão final | em casa | já comprou, só retira | na loja, após provar |
| Componentes | DeliveryMethod, DeliveryEstimate | StoreSelector, PickupStatus | FulfillmentOptions, ReservationCard |

Estoque por loja com StockCheck/StoreSelector; CEP com ShippingCalculator; dados de lojas são fictícios.

## Fidelização (Clube C18)

LoyaltyCard (status, pontos, progresso), LoyaltyBenefits, Coupon `locked`, PointsHistory, EarlyAccess, SavedLooks. Estrutura de níveis, pontuação e benefícios são **propostas**.

## Pós-venda

OrderTimeline (entrega/retirada), PickupStatus, ExchangeCard (troca na loja ou envio), ReviewCard (convite para avaliar com foto). Política de trocas oficial pendente.

## Conteúdo e comunidade

EditorialCard, CollectionCard, CommunityCard (criadores, looks compráveis, aviso #publi).
