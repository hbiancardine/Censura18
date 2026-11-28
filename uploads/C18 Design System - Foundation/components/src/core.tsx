declare const React: any;
import { Icon } from './icons';
const { useState, useId, useRef, useEffect } = React;
export const cx = (...a: any[]) => a.filter(Boolean).join(' ');
export const brl = (v: number) => 'R$ ' + v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');

/** Assinatura textual PROVISÓRIA — não é a logomarca. Substituir pelo arquivo mestre quando aprovado. */
export function Signature({ tone = 'positive', size = 'md' }: { tone?: 'positive' | 'negative'; size?: 'sm' | 'md' | 'lg' }) {
  return <span className={cx('c18-signature', 'c18-signature--' + tone, 'c18-signature--' + size)} aria-label="Censura 18">CENSURA 18</span>;
}

export interface ButtonProps { variant?: 'primary' | 'secondary' | 'tertiary' | 'destructive' | 'promo' | 'inverse'; size?: 'sm' | 'md' | 'lg'; loading?: boolean; fullWidth?: boolean; iconStart?: string; iconEnd?: string; disabled?: boolean; children?: any; onClick?: any; type?: string; className?: string; [k: string]: any }
export function Button({ variant = 'primary', size = 'md', loading, fullWidth, iconStart, iconEnd, disabled, children, className, type = 'button', ...rest }: ButtonProps) {
  return (
    <button type={type} {...rest} disabled={disabled || loading} aria-busy={loading || undefined}
      className={cx('c18-btn', 'c18-btn--' + variant, 'c18-btn--' + size, fullWidth && 'c18-btn--full', loading && 'is-loading', className)}>
      {loading ? <Spinner size={16} label="Carregando" /> : iconStart && <Icon name={iconStart} size={18} />}
      <span className="c18-btn__label">{children}</span>
      {!loading && iconEnd && <Icon name={iconEnd} size={18} />}
    </button>
  );
}
export function IconButton({ icon, label, variant = 'ghost', size = 'md', badge, pressed, ...rest }: { icon: string; label: string; variant?: 'ghost' | 'outline' | 'solid' | 'overlay'; size?: 'sm' | 'md'; badge?: number; pressed?: boolean; [k: string]: any }) {
  return (
    <button type="button" aria-label={label} aria-pressed={pressed} title={label} {...rest} className={cx('c18-iconbtn', 'c18-iconbtn--' + variant, 'c18-iconbtn--' + size, rest.className)}>
      <Icon name={pressed && icon === 'heart' ? 'heart-filled' : icon} size={size === 'sm' ? 18 : 22} />
      {badge ? <span className="c18-iconbtn__badge" aria-hidden="true">{badge > 9 ? '9+' : badge}</span> : null}
    </button>
  );
}
export function Link({ href = '#', children, variant = 'default', external, ...rest }: { href?: string; children: any; variant?: 'default' | 'subtle' | 'inverse' | 'cta'; external?: boolean; [k: string]: any }) {
  return (
    <a href={href} {...rest} className={cx('c18-link', 'c18-link--' + variant)} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}{variant === 'cta' && <Icon name="arrow-right" size={16} />}{external && <span className="c18-sr">(abre em nova aba)</span>}
    </a>
  );
}
export function Badge({ tone = 'neutral', children, icon }: { tone?: 'neutral' | 'new' | 'promo' | 'success' | 'warning' | 'error' | 'info' | 'outline' | 'exclusive'; children: any; icon?: string }) {
  return <span className={cx('c18-badge', 'c18-badge--' + tone)}>{icon && <Icon name={icon} size={14} />}{children}</span>;
}
export function Chip({ selected, onToggle, children, removable, onRemove, disabled, count }: { selected?: boolean; onToggle?: any; children: any; removable?: boolean; onRemove?: any; disabled?: boolean; count?: number }) {
  if (removable) return (
    <span className="c18-chip c18-chip--removable is-selected">{children}
      <button type="button" className="c18-chip__remove" aria-label={'Remover filtro ' + children} onClick={onRemove}><Icon name="close" size={14} /></button>
    </span>);
  return (
    <button type="button" className={cx('c18-chip', selected && 'is-selected')} aria-pressed={!!selected} disabled={disabled} onClick={onToggle}>
      {selected && <Icon name="check" size={14} />}{children}{count != null && <span className="c18-chip__count">({count})</span>}
    </button>);
}
export function Tabs({ tabs, value, defaultValue, onChange, variant = 'line' }: { tabs: { id: string; label: string; count?: number; content?: any }[]; value?: string; defaultValue?: string; onChange?: any; variant?: 'line' | 'segmented' }) {
  const [inner, setInner] = useState(defaultValue ?? tabs[0]?.id); const cur = value ?? inner; const id = useId();
  const set = (v: string) => { setInner(v); onChange && onChange(v); };
  const refs = useRef({});
  const onKey = (e: any, i: number) => {
    const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : -2;
    if (n === -2) return; e.preventDefault(); const t = tabs[(n + tabs.length) % tabs.length]; set(t.id); (refs.current as any)[t.id]?.focus();
  };
  const active = tabs.find(t => t.id === cur);
  return (
    <div className={cx('c18-tabs', 'c18-tabs--' + variant)}>
      <div role="tablist" className="c18-tabs__list">
        {tabs.map((t, i) => (
          <button key={t.id} ref={(el: any) => ((refs.current as any)[t.id] = el)} role="tab" id={id + t.id} aria-selected={cur === t.id} aria-controls={id + t.id + '-p'} tabIndex={cur === t.id ? 0 : -1}
            className={cx('c18-tabs__tab', cur === t.id && 'is-active')} onClick={() => set(t.id)} onKeyDown={(e: any) => onKey(e, i)}>
            {t.label}{t.count != null && <span className="c18-tabs__count">{t.count}</span>}
          </button>))}
      </div>
      {active?.content != null && <div role="tabpanel" id={id + cur + '-p'} aria-labelledby={id + cur} className="c18-tabs__panel" tabIndex={0}>{active.content}</div>}
    </div>);
}
export function Accordion({ items, multiple = false, defaultOpen = [] }: { items: { id: string; title: string; content: any; meta?: string }[]; multiple?: boolean; defaultOpen?: string[] }) {
  const [open, setOpen] = useState(defaultOpen); const id = useId();
  const toggle = (k: string) => setOpen((o: string[]) => o.includes(k) ? o.filter(x => x !== k) : multiple ? [...o, k] : [k]);
  return (
    <div className="c18-accordion">
      {items.map(it => { const isOpen = open.includes(it.id); return (
        <div key={it.id} className={cx('c18-accordion__item', isOpen && 'is-open')}>
          <h3 className="c18-accordion__h"><button type="button" aria-expanded={isOpen} aria-controls={id + it.id} className="c18-accordion__trigger" onClick={() => toggle(it.id)}>
            <span>{it.title}</span>{it.meta && <span className="c18-accordion__meta">{it.meta}</span>}<Icon name={isOpen ? 'minus' : 'plus'} size={18} /></button></h3>
          <div id={id + it.id} role="region" hidden={!isOpen} className="c18-accordion__panel">{it.content}</div>
        </div>); })}
    </div>);
}
export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Você está em" className="c18-breadcrumb"><ol>
      {items.map((it, i) => <li key={i}>{i < items.length - 1 ? <a href={it.href || '#'}>{it.label}</a> : <span aria-current="page">{it.label}</span>}
        {i < items.length - 1 && <Icon name="chevron-right" size={14} />}</li>)}
    </ol></nav>);
}
export function Pagination({ page, total, onChange, mode = 'pages', shown, totalItems }: { page: number; total: number; onChange?: any; mode?: 'pages' | 'load-more'; shown?: number; totalItems?: number }) {
  if (mode === 'load-more') return (
    <div className="c18-pagination c18-pagination--more">
      <p className="c18-pagination__status">Você viu {shown} de {totalItems} produtos</p>
      <div className="c18-pagination__bar" aria-hidden="true"><span style={{ width: ((shown || 0) / (totalItems || 1)) * 100 + '%' }} /></div>
      <Button variant="secondary" onClick={() => onChange && onChange(page + 1)}>Carregar mais produtos</Button>
    </div>);
  const pages: (number | string)[] = [];
  for (let i = 1; i <= total; i++) if (i === 1 || i === total || Math.abs(i - page) <= 1) pages.push(i); else if (pages[pages.length - 1] !== '…') pages.push('…');
  return (
    <nav className="c18-pagination" aria-label="Paginação">
      <IconButton icon="chevron-left" label="Página anterior" variant="outline" disabled={page <= 1} onClick={() => onChange && onChange(page - 1)} />
      {pages.map((p, i) => typeof p === 'string' ? <span key={i} className="c18-pagination__gap">…</span> :
        <button key={i} type="button" className={cx('c18-pagination__page', p === page && 'is-current')} aria-current={p === page ? 'page' : undefined} aria-label={'Página ' + p} onClick={() => onChange && onChange(p)}>{p}</button>)}
      <IconButton icon="chevron-right" label="Próxima página" variant="outline" disabled={page >= total} onClick={() => onChange && onChange(page + 1)} />
    </nav>);
}
export function Tooltip({ content, children, placement = 'top' }: { content: string; children: any; placement?: 'top' | 'bottom' }) {
  const [show, setShow] = useState(false); const id = useId();
  useEffect(() => { const k = (e: any) => e.key === 'Escape' && setShow(false); document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k); }, []);
  return (
    <span className="c18-tooltip" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)} onFocus={() => setShow(true)} onBlur={() => setShow(false)}>
      {React.cloneElement(children, { 'aria-describedby': id })}
      <span role="tooltip" id={id} className={cx('c18-tooltip__bubble', 'c18-tooltip__bubble--' + placement, show && 'is-visible')}>{content}</span>
    </span>);
}
export function Spinner({ size = 24, label = 'Carregando', tone = 'current' }: { size?: number; label?: string; tone?: 'current' | 'inverse' }) {
  return <span className={cx('c18-spinner', 'c18-spinner--' + tone)} role="status" style={{ width: size, height: size }}><span className="c18-sr">{label}</span></span>;
}
export function Skeleton({ variant = 'text', width, height, lines = 1 }: { variant?: 'text' | 'block' | 'circle' | 'product-card'; width?: any; height?: any; lines?: number }) {
  if (variant === 'product-card') return (
    <div className="c18-skeleton-card" aria-hidden="true"><Skeleton variant="block" height={0} /><Skeleton lines={2} /><Skeleton width="40%" /></div>);
  if (variant === 'text') return <span className="c18-skeleton-lines" aria-hidden="true">{Array.from({ length: lines }).map((_, i) => <span key={i} className="c18-skeleton c18-skeleton--text" style={{ width: i === lines - 1 && lines > 1 ? '60%' : width }} />)}</span>;
  return <span aria-hidden="true" className={cx('c18-skeleton', 'c18-skeleton--' + variant)} style={{ width, height: height === 0 ? undefined : height }} />;
}
export function Loading({ label = 'Carregando produtos', variant = 'inline' }: { label?: string; variant?: 'inline' | 'block' | 'overlay' }) {
  return <div className={cx('c18-loading', 'c18-loading--' + variant)} role="status" aria-live="polite"><Spinner size={variant === 'inline' ? 18 : 28} label="" /><span>{label}</span></div>;
}
