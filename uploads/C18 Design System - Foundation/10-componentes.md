# Componentes

Biblioteca React/TypeScript com 87 componentes documentados, organizados por domínio. Cada card traz preview interativo e guia (anatomia, variantes, estados, uso, não faça, tokens, responsivo, props).

| Domínio | Componentes |
|---|---|
| Marca e iconografia | Signature, Icon |
| Ações | Button, IconButton, Link |
| Formulário | TextField (CEP, CPF, celular, cartão), Textarea, Select, Checkbox, RadioGroup, Switch, SearchField (autocomplete), QuantityStepper |
| Seleção e conteúdo | Chip, Badge, Tabs, Accordion, Breadcrumb, Pagination, Tooltip |
| Sobreposições | Modal, Drawer, BottomSheet |
| Feedback | Alert, Toast, Skeleton, Loading, EmptyState, ErrorState |
| Navegação | BenefitsBar, Header (desktop/mobile), MegaMenu, CategoryNav, SearchOverlay, BottomNav, AccountMenu, Footer, Breadcrumb |
| Comercial · produto | ProductCard (3 densidades), Price, ProductGallery, ColorSelector, SizeSelector, SizeGuide, Availability, FavoriteButton, Rating (+ resumo), ReviewCard |
| Comercial · catálogo | CategoryCard, CollectionCard, BrandCard, EditorialCard, Filters, SortSelect, ProductShelf (padrão/lançamentos/mais vendidos), Countdown, Coupon, DiscountSummary |
| Shop the Look | LookCard, LookHotspots, LookGallery, ShopTheLook (bancada interativa) |
| Omnichannel | StoreCard, StoreSelector, StockCheck, ShippingCalculator, FulfillmentOptions, DeliveryEstimate, PickupStatus, ReservationCard |
| Sacola e checkout | CartItem, CartLookGroup, CouponInput, OrderSummary, CheckoutStepper, AuthPanel, AddressCard, DeliveryMethod, PaymentMethod (CardForm, PixPanel), OrderConfirmation, OrderTimeline |
| Fidelização e pós-venda | LoyaltyCard, LoyaltyBenefits, PointsHistory, EarlyAccess, SavedLooks, CommunityCard, ExchangeCard |

## Contrato de estados

Todo componente interativo implementa, quando aplicável:

| Estado | Tratamento |
|---|---|
| default | tokens semânticos |
| hover | fundo `action-secondary-hover` ou `action-primary-hover`; borda preta em campos |
| active | `action-primary-active` |
| focus | anel duplo `focus-halo` + `focus-ring` (2px + 2px), só via teclado (`:focus-visible`) |
| disabled | `action-disabled` + `text-disabled`; cursor bloqueado; nunca é o único aviso |
| loading | spinner + `aria-busy`; clique bloqueado; rótulo descreve a ação (“Pagando”) |
| success | ícone `check` + texto `success` |
| error | borda/barra `error` + ícone + mensagem que orienta a correção |

## Lógica comercial reutilizável

- `installmentsFor(preço, máx, mín)` e `commerceRules` — parcelamento e Pix configuráveis (demonstrativos).
- `lookTotals(itens, regra)` — subtotal, desconto do look, total, economia, peças faltantes.
- `masks` — CEP, CPF, celular, cartão, validade.
- `brl(valor)` — formatação de moeda.
