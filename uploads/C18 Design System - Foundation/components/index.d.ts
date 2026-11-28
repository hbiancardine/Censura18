import type * as React from 'react';
// C18 Design System — tipos como documentação (gerados das fontes em components/src).
export interface Product { id: string; brand: string; own?: boolean; name: string; sku?: string; image: string; imageAlt: string; price: number; listPrice?: number; pixPercent?: number; maxInstallments?: number; colors?: { id: string; label: string; hex: string; available?: boolean }[]; sizes?: { label: string; available: boolean; low?: boolean }[]; rating?: number; reviews?: number; badges?: string[]; stock?: 'in' | 'low' | 'out' | 'store-only'; category?: string }
export interface LookPiece { product: Product; x: number | null; y: number | null; alternatives?: Product[] }
export interface Look { id: string; title: string; universe?: string; image: string; imageAlt: string; creator?: string; pieces: LookPiece[] }
export interface LookRule { type: 'none' | 'percent' | 'fixed'; value: number; minItems: number; label?: string }
export interface Store { id: string; name: string; address: string; distanceKm?: number; hours?: string; stock?: number; pickupReady?: string }
export interface MenuCategory { id: string; label: string; highlight?: boolean; columns?: { title: string; links: string[] }[]; feature?: { title: string; image?: string; cta: string } }
export interface SignatureProps { tone?: 'positive' | 'negative'; size?: 'sm' | 'md' | 'lg' }
export declare function Signature(props: SignatureProps): React.ReactElement;
export interface IconProps { name: string; size?: number; title?: string; className?: string }
export declare function Icon(props: IconProps): React.ReactElement;
export interface ButtonProps { variant?: 'primary' | 'secondary' | 'tertiary' | 'destructive' | 'promo' | 'inverse'; size?: 'sm' | 'md' | 'lg'; loading?: boolean; fullWidth?: boolean; iconStart?: string; iconEnd?: string; disabled?: boolean; children?: any; onClick?: any; type?: string; className?: string; [k: string]: any }
export declare function Button(props: ButtonProps): React.ReactElement;
export interface IconButtonProps { icon: string; label: string; variant?: 'ghost' | 'outline' | 'solid' | 'overlay'; size?: 'sm' | 'md'; badge?: number; pressed?: boolean; [k: string]: any }
export declare function IconButton(props: IconButtonProps): React.ReactElement;
export interface LinkProps { href?: string; children: any; variant?: 'default' | 'subtle' | 'inverse' | 'cta'; external?: boolean; [k: string]: any }
export declare function Link(props: LinkProps): React.ReactElement;
export interface TextFieldProps { label: string; value?: string; defaultValue?: string; onChange?: (v: string) => void; mask?: 'cep' | 'cpf' | 'phone' | 'card' | 'expiry'; type?: string; placeholder?: string; hint?: string; error?: string; success?: string; disabled?: boolean; loading?: boolean; required?: boolean; optional?: boolean; action?: { label: string; onClick: any }; inputMode?: string; autoComplete?: string; iconStart?: string }
export declare function TextField(props: TextFieldProps): React.ReactElement;
export interface TextareaProps { label: string; maxLength?: number; hint?: string; error?: string; defaultValue?: string; placeholder?: string; disabled?: boolean }
export declare function Textarea(props: TextareaProps): React.ReactElement;
export interface SelectProps { label: string; options: { value: string; label: string; disabled?: boolean }[]; value?: string; defaultValue?: string; onChange?: any; hint?: string; error?: string; disabled?: boolean; placeholder?: string }
export declare function Select(props: SelectProps): React.ReactElement;
export interface CheckboxProps { label: any; checked?: boolean; defaultChecked?: boolean; onChange?: any; disabled?: boolean; indeterminate?: boolean; error?: string; description?: string }
export declare function Checkbox(props: CheckboxProps): React.ReactElement;
export interface RadioGroupProps { label: string; name?: string; options: { value: string; label: any; description?: any; disabled?: boolean; aside?: any }[]; value?: string; defaultValue?: string; onChange?: any; error?: string; layout?: 'list' | 'cards' }
export declare function RadioGroup(props: RadioGroupProps): React.ReactElement;
export interface SwitchProps { label: string; checked?: boolean; defaultChecked?: boolean; onChange?: any; disabled?: boolean; description?: string }
export declare function Switch(props: SwitchProps): React.ReactElement;
export interface SearchFieldProps { placeholder?: string; suggestions?: Suggestion[]; recent?: string[]; onSubmit?: any; size?: 'md' | 'lg'; defaultValue?: string }
export declare function SearchField(props: SearchFieldProps): React.ReactElement;
export interface QuantityStepperProps { value?: number; defaultValue?: number; min?: number; max?: number; onChange?: any; size?: 'sm' | 'md'; disabled?: boolean; label?: string }
export declare function QuantityStepper(props: QuantityStepperProps): React.ReactElement;
export interface ChipProps { selected?: boolean; onToggle?: any; children: any; removable?: boolean; onRemove?: any; disabled?: boolean; count?: number }
export declare function Chip(props: ChipProps): React.ReactElement;
export interface BadgeProps { tone?: 'neutral' | 'new' | 'promo' | 'success' | 'warning' | 'error' | 'info' | 'outline' | 'exclusive'; children: any; icon?: string }
export declare function Badge(props: BadgeProps): React.ReactElement;
export interface TabsProps { tabs: { id: string; label: string; count?: number; content?: any }[]; value?: string; defaultValue?: string; onChange?: any; variant?: 'line' | 'segmented' }
export declare function Tabs(props: TabsProps): React.ReactElement;
export interface AccordionProps { items: { id: string; title: string; content: any; meta?: string }[]; multiple?: boolean; defaultOpen?: string[] }
export declare function Accordion(props: AccordionProps): React.ReactElement;
export interface BreadcrumbProps { items: { label: string; href?: string }[] }
export declare function Breadcrumb(props: BreadcrumbProps): React.ReactElement;
export interface PaginationProps { page: number; total: number; onChange?: any; mode?: 'pages' | 'load-more'; shown?: number; totalItems?: number }
export declare function Pagination(props: PaginationProps): React.ReactElement;
export interface TooltipProps { content: string; children: any; placement?: 'top' | 'bottom' }
export declare function Tooltip(props: TooltipProps): React.ReactElement;
export declare function Modal(props: ModalProps): React.ReactElement;
export declare function Drawer(props: DrawerProps): React.ReactElement;
export declare function BottomSheet(props: BottomSheetProps): React.ReactElement;
export interface AlertProps { tone?: 'success' | 'error' | 'warning' | 'info' | 'promo' | 'neutral'; title?: string; children?: any; action?: { label: string; onClick?: any }; onDismiss?: any }
export declare function Alert(props: AlertProps): React.ReactElement;
export interface ToastProps { tone?: 'neutral' | 'success' | 'error'; children: any; action?: { label: string; onClick?: any }; onClose?: any }
export declare function Toast(props: ToastProps): React.ReactElement;
export interface SkeletonProps { variant?: 'text' | 'block' | 'circle' | 'product-card'; width?: any; height?: any; lines?: number }
export declare function Skeleton(props: SkeletonProps): React.ReactElement;
export interface LoadingProps { label?: string; variant?: 'inline' | 'block' | 'overlay' }
export declare function Loading(props: LoadingProps): React.ReactElement;
export interface EmptyStateProps { icon?: string; title: string; children?: any; primary?: { label: string; onClick?: any }; secondary?: { label: string; onClick?: any }; compact?: boolean }
export declare function EmptyState(props: EmptyStateProps): React.ReactElement;
export interface ErrorStateProps { title?: string; children?: any; onRetry?: any; code?: string }
export declare function ErrorState(props: ErrorStateProps): React.ReactElement;
export interface BenefitsBarProps { items: { icon?: string; text: string; href?: string }[]; interval?: number }
export declare function BenefitsBar(props: BenefitsBarProps): React.ReactElement;
export interface HeaderProps { categories: MenuCategory[]; layout?: 'desktop' | 'mobile'; bagCount?: number; favCount?: number; loggedIn?: boolean; userName?: string; suggestions?: any[]; defaultOpen?: string; defaultMenu?: boolean }
export declare function Header(props: HeaderProps): React.ReactElement;
export interface MegaMenuProps { category: MenuCategory; inline?: boolean }
export declare function MegaMenu(props: MegaMenuProps): React.ReactElement;
export interface CategoryNavProps { items: { id: string; label: string; image?: string }[]; active?: string; variant?: 'chips' | 'images' }
export declare function CategoryNav(props: CategoryNavProps): React.ReactElement;
export interface SearchOverlayProps { suggestions: any[]; trending?: string[]; recent?: string[]; open?: boolean; onClose?: any }
export declare function SearchOverlay(props: SearchOverlayProps): React.ReactElement;
export interface BottomNavProps { active?: string; bagCount?: number }
export declare function BottomNav(props: BottomNavProps): React.ReactElement;
export interface AccountMenuProps { name?: string; points?: number; open?: boolean }
export declare function AccountMenu(props: AccountMenuProps): React.ReactElement;
export interface FooterProps { columns: { title: string; links: string[] }[]; stores?: string[] }
export declare function Footer(props: FooterProps): React.ReactElement;
export interface ProductCardProps { product: Product; density?: 'compact' | 'default' | 'large' | 'list'; showQuickAdd?: boolean; showRating?: boolean; rank?: number; onAdd?: any }
export declare function ProductCard(props: ProductCardProps): React.ReactElement;
export interface PriceProps { price: number; listPrice?: number; pixPercent?: number; maxInstallments?: number; size?: 'sm' | 'md' | 'lg'; variant?: 'default' | 'campaign'; showInstallments?: boolean; showPix?: boolean; unavailable?: boolean }
export declare function Price(props: PriceProps): React.ReactElement;
export interface ProductGalleryProps { images: { src: string; alt: string; kind?: string }[]; layout?: 'thumbs' | 'grid' }
export declare function ProductGallery(props: ProductGalleryProps): React.ReactElement;
export interface ColorSelectorProps { colors: { id: string; label: string; hex: string; available?: boolean; image?: string }[]; value?: string; onChange?: any; size?: 'sm' | 'md' }
export declare function ColorSelector(props: ColorSelectorProps): React.ReactElement;
export interface SizeSelectorProps { sizes: { label: string; available: boolean; low?: boolean }[]; value?: string; onChange?: any; onGuide?: any; error?: string }
export declare function SizeSelector(props: SizeSelectorProps): React.ReactElement;
export interface SizeGuideProps { kind?: 'tops' | 'bottoms' }
export declare function SizeGuide(props: SizeGuideProps): React.ReactElement;
export interface AvailabilityProps { status: 'in' | 'low' | 'out' | 'store-only' | 'preorder'; detail?: string }
export declare function Availability(props: AvailabilityProps): React.ReactElement;
export interface FavoriteButtonProps { active?: boolean; onToggle?: any; variant?: 'overlay' | 'ghost' | 'outline'; label?: string }
export declare function FavoriteButton(props: FavoriteButtonProps): React.ReactElement;
export interface RatingProps { value: number; count?: number; size?: 'sm' | 'md'; showValue?: boolean }
export declare function Rating(props: RatingProps): React.ReactElement;
export interface ReviewCardProps { author: string; rating: number; date: string; title?: string; text: string; photos?: string[]; size?: string; fit?: string; verified?: boolean; helpful?: number }
export declare function ReviewCard(props: ReviewCardProps): React.ReactElement;
export interface CategoryCardProps { label: string; image?: string; count?: number; variant?: 'tile' | 'circle' }
export declare function CategoryCard(props: CategoryCardProps): React.ReactElement;
export interface CollectionCardProps { kicker?: string; title: string; subtitle?: string; image: string; cta?: string; size?: 'md' | 'lg' }
export declare function CollectionCard(props: CollectionCardProps): React.ReactElement;
export interface BrandCardProps { name: string; count?: number; own?: boolean; image?: string }
export declare function BrandCard(props: BrandCardProps): React.ReactElement;
export interface EditorialCardProps { kicker?: string; title: string; excerpt?: string; image: string; meta?: string; layout?: 'stacked' | 'overlay' | 'horizontal' }
export declare function EditorialCard(props: EditorialCardProps): React.ReactElement;
export interface FiltersProps { groups: FilterGroup[]; layout?: 'sidebar' | 'bar'; defaultSelected?: Record<string, string[]> }
export declare function Filters(props: FiltersProps): React.ReactElement;
export interface SortSelectProps { value?: string; onChange?: any }
export declare function SortSelect(props: SortSelectProps): React.ReactElement;
export interface ProductShelfProps { title: string; subtitle?: string; products: Product[]; variant?: 'default' | 'launches' | 'bestsellers'; cta?: string; density?: 'compact' | 'default' }
export declare function ProductShelf(props: ProductShelfProps): React.ReactElement;
export interface CountdownProps { ends: number | string; label?: string; variant?: 'bar' | 'inline' | 'card'; title?: string }
export declare function Countdown(props: CountdownProps): React.ReactElement;
export interface CouponProps { code: string; title: string; rule?: string; state?: 'available' | 'applied' | 'expired' | 'locked'; expires?: string }
export declare function Coupon(props: CouponProps): React.ReactElement;
export interface DiscountSummaryProps { lines: { label: string; value: number; kind?: 'product' | 'look' | 'coupon' | 'pix' | 'shipping' }[]; saved?: number; title?: string }
export declare function DiscountSummary(props: DiscountSummaryProps): React.ReactElement;
export interface LookCardProps { look: Look; rule?: LookRule; size?: 'sm' | 'md' | 'lg' }
export declare function LookCard(props: LookCardProps): React.ReactElement;
export interface LookHotspotsProps { look: Look; active?: string; onSelect?: any; showList?: boolean }
export declare function LookHotspots(props: LookHotspotsProps): React.ReactElement;
export interface LookGalleryProps { looks: Look[]; rule?: LookRule }
export declare function LookGallery(props: LookGalleryProps): React.ReactElement;
export interface ShopTheLookProps { look: Look; rule?: LookRule; editableRule?: boolean; onAddToBag?: any }
export declare function ShopTheLook(props: ShopTheLookProps): React.ReactElement;
export interface StoreCardProps { store: Store; selected?: boolean; onSelect?: any; mode?: 'info' | 'select' }
export declare function StoreCard(props: StoreCardProps): React.ReactElement;
export interface StoreSelectorProps { stores: Store[]; defaultSelected?: string; title?: string }
export declare function StoreSelector(props: StoreSelectorProps): React.ReactElement;
export interface StockCheckProps { stores: Store[]; size?: string; product?: string }
export declare function StockCheck(props: StockCheckProps): React.ReactElement;
export interface ShippingCalculatorProps { options?: ShippingOption[]; freeFrom?: number }
export declare function ShippingCalculator(props: ShippingCalculatorProps): React.ReactElement;
export interface FulfillmentOptionsProps { defaultValue?: string }
export declare function FulfillmentOptions(props: FulfillmentOptionsProps): React.ReactElement;
export interface DeliveryEstimateProps { kind?: 'standard' | 'express' | 'pickup'; eta: string; detail?: string }
export declare function DeliveryEstimate(props: DeliveryEstimateProps): React.ReactElement;
export interface PickupStatusProps { status?: 'confirmed' | 'preparing' | 'ready' | 'picked' | 'expired'; code?: string; store?: string; deadline?: string }
export declare function PickupStatus(props: PickupStatusProps): React.ReactElement;
export interface ReservationCardProps { product: { name: string; image: string; price: number }; size: string; store: string; until: string; status?: 'active' | 'expired' | 'converted' }
export declare function ReservationCard(props: ReservationCardProps): React.ReactElement;
export interface CartItemProps { product: Product; size?: string; color?: string; qty?: number; onRemove?: any; compact?: boolean; inLook?: boolean; error?: string }
export declare function CartItem(props: CartItemProps): React.ReactElement;
export interface CartLookGroupProps { title: string; items: { product: Product; size: string }[]; discount: number; onRemoveLook?: any }
export declare function CartLookGroup(props: CartLookGroupProps): React.ReactElement;
export interface CouponInputProps { validCodes?: string[] }
export declare function CouponInput(props: CouponInputProps): React.ReactElement;
export interface OrderSummaryProps { subtotal: number; discounts?: { label: string; value: number }[]; shipping?: number | null; pixPercent?: number; cta?: string; sticky?: boolean; items?: number }
export declare function OrderSummary(props: OrderSummaryProps): React.ReactElement;
export interface CheckoutStepperProps { current?: number; steps?: string[] }
export declare function CheckoutStepper(props: CheckoutStepperProps): React.ReactElement;
export interface AuthPanelProps { defaultTab?: 'login' | 'signup' | 'guest' }
export declare function AuthPanel(props: AuthPanelProps): React.ReactElement;
export interface AddressCardProps { name: string; lines: string[]; selected?: boolean; onSelect?: any; label?: string; error?: string }
export declare function AddressCard(props: AddressCardProps): React.ReactElement;
export interface DeliveryMethodProps { options?: any[]; defaultValue?: string }
export declare function DeliveryMethod(props: DeliveryMethodProps): React.ReactElement;
export interface PaymentMethodProps { total?: number; defaultValue?: string }
export declare function PaymentMethod(props: PaymentMethodProps): React.ReactElement;
export interface OrderConfirmationProps { number?: string; email?: string; method?: 'delivery' | 'pickup' }
export declare function OrderConfirmation(props: OrderConfirmationProps): React.ReactElement;
export interface OrderTimelineProps { events: { label: string; date?: string; detail?: string }[]; current: number }
export declare function OrderTimeline(props: OrderTimelineProps): React.ReactElement;
export interface LoyaltyCardProps { name: string; points: number; tier?: string; memberSince?: string; layout?: 'card' | 'compact' }
export declare function LoyaltyCard(props: LoyaltyCardProps): React.ReactElement;
export interface LoyaltyBenefitsProps { tier?: string; benefits: { label: string; tier: string; icon?: string }[] }
export declare function LoyaltyBenefits(props: LoyaltyBenefitsProps): React.ReactElement;
export interface PointsHistoryProps { entries: { date: string; label: string; points: number; status?: 'ok' | 'pending' | 'expired' }[] }
export declare function PointsHistory(props: PointsHistoryProps): React.ReactElement;
export interface EarlyAccessProps { title: string; date: string; image: string; locked?: boolean }
export declare function EarlyAccess(props: EarlyAccessProps): React.ReactElement;
export interface SavedLooksProps { looks: Look[] }
export declare function SavedLooks(props: SavedLooksProps): React.ReactElement;
export interface CommunityCardProps { creator: string; handle?: string; role?: string; image: string; quote: string; look?: { title: string; pieces: number; total: number } }
export declare function CommunityCard(props: CommunityCardProps): React.ReactElement;
export interface ExchangeCardProps { status?: 'open' | 'approved' | 'in-store' | 'done'; product: { name: string; image: string }; reason?: string }
export declare function ExchangeCard(props: ExchangeCardProps): React.ReactElement;
export interface SpinnerProps { size?: number; label?: string; tone?: 'current' | 'inverse' }
export declare function Spinner(props: SpinnerProps): React.ReactElement;
export interface CardFormProps { total?: number }
export declare function CardForm(props: CardFormProps): React.ReactElement;
export interface PixPanelProps { total?: number; expiresIn?: number }
export declare function PixPanel(props: PixPanelProps): React.ReactElement;
export interface ReviewSummaryProps { value: number; count: number; dist: number[]; fit?: number }
export declare function ReviewSummary(props: ReviewSummaryProps): React.ReactElement;
export interface FieldProps { label: string; hint?: string; error?: string; success?: string; required?: boolean; optional?: boolean; children?: any; id?: string; counter?: string }
export declare function Field(props: FieldProps): React.ReactElement;
export declare function lookTotals(items: { product: Product; included: boolean }[], rule: LookRule): { count: number; subtotal: number; listTotal: number; lookDiscount: number; total: number; saved: number; eligible: boolean; missing: number };
export declare function installmentsFor(price: number, max?: number, min?: number): { n: number; value: number };
export declare const commerceRules: { minInstallment: number; maxInstallments: number; pixPercent: number };
export declare function brl(v: number): string;
export declare const masks: Record<'cep' | 'cpf' | 'phone' | 'card' | 'expiry', (v: string) => string>;
export declare function useToasts(): { push(t: { tone?: 'neutral' | 'success' | 'error'; text: string; action?: { label: string; onClick?: () => void }; duration?: number }): void; node: React.ReactElement };
export declare const demoLookRule: LookRule;
export declare const Demos: Record<string, () => React.ReactElement>;
export declare function Overview(): React.ReactElement;
declare global { interface Window { C18: typeof import('./index') } }
