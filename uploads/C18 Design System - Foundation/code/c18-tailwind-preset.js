/* C18 Design System — preset Tailwind CSS (opcional). Mapeia utilitários para as variáveis de tokens.css: nenhum valor duplicado. */
const v = (n) => `var(--${n})`;
const colors = ['black','white','yellow-500','yellow-100','gray-0','gray-50','gray-100','gray-200','gray-300','gray-400','gray-500','gray-600','gray-700','gray-800','gray-900','gray-950','gray-1000',
  'bg-canvas','bg-subtle','bg-muted','bg-inverse','bg-inverse-raised','text-primary','text-secondary','text-tertiary','text-disabled','text-inverse','text-inverse-secondary','text-link',
  'border-subtle','border-default','border-strong','border-inverse','border-selected','focus-ring','focus-halo','action-primary','action-primary-hover','action-primary-active','on-action-primary',
  'action-secondary-hover','action-disabled','promo-bg','on-promo','promo-soft','promo-on-inverse','price-current','price-previous','success','success-soft','error','error-soft','warning','warning-soft','info','info-soft'];
module.exports = {
  theme: {
    colors: Object.fromEntries(colors.map((c) => [c, v(c)]).concat([['transparent', 'transparent'], ['current', 'currentColor']])),
    spacing: { 0: '0', 1: v('space-1'), 2: v('space-2'), 3: v('space-3'), 4: v('space-4'), 6: v('space-6'), 8: v('space-8'), 12: v('space-12'), 16: v('space-16'), 24: v('space-24') },
    borderRadius: { none: v('radius-none'), sm: v('radius-sm'), md: v('radius-md'), lg: v('radius-lg'), full: v('radius-full') },
    boxShadow: { sm: v('shadow-sm'), md: v('shadow-md'), lg: v('shadow-lg'), none: 'none' },
    fontFamily: { editorial: v('font-editorial'), ui: v('font-ui') },
    screens: { tablet: '768px', desktop: '1024px', wide: '1440px' },
    extend: { transitionDuration: { instant: v('duration-instant'), fast: v('duration-fast'), base: v('duration-base'), slow: v('duration-slow') }, maxWidth: { content: v('content-max') } },
  },
};
