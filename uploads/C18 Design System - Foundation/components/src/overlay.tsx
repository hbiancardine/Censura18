declare const React: any;
import { Icon } from './icons';
import { cx, Button, IconButton } from './core';
const { useEffect, useRef, useId, useState } = React;

function useDialog(open: boolean, onClose: any, inline?: boolean) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open || inline) return; const prev = document.activeElement as any; const el: any = ref.current;
    const f = () => Array.from(el?.querySelectorAll('button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])') || []).filter((n: any) => !n.disabled) as any[];
    setTimeout(() => (f()[0] || el)?.focus(), 10);
    const k = (e: any) => { if (e.key === 'Escape') onClose && onClose(); if (e.key === 'Tab') { const l = f(); if (!l.length) return; const a = l[0], b = l[l.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); } else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); } } };
    document.addEventListener('keydown', k); const ov = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ov; prev && prev.focus && prev.focus(); };
  }, [open, inline]);
  return ref;
}
interface DialogProps { open: boolean; onClose?: any; title: string; description?: string; children?: any; footer?: any; inline?: boolean; size?: 'sm' | 'md' | 'lg' }
export function Modal({ open, onClose, title, description, children, footer, inline, size = 'md' }: DialogProps) {
  const ref = useDialog(open, onClose, inline); const id = useId(); if (!open) return null;
  return (
    <div className={cx('c18-overlay', inline && 'is-inline')} onMouseDown={(e: any) => e.target === e.currentTarget && onClose && onClose()}>
      <div ref={ref} role="dialog" aria-modal={!inline} aria-labelledby={id} tabIndex={-1} className={cx('c18-modal', 'c18-modal--' + size)}>
        <header className="c18-dialog__head"><h2 id={id} className="c18-dialog__title">{title}</h2><IconButton icon="close" label="Fechar" onClick={onClose} /></header>
        {description && <p className="c18-dialog__desc">{description}</p>}
        <div className="c18-dialog__body">{children}</div>
        {footer && <footer className="c18-dialog__foot">{footer}</footer>}
      </div>
    </div>);
}
export function Drawer({ open, onClose, title, children, footer, inline, side = 'right' }: DialogProps & { side?: 'right' | 'left' }) {
  const ref = useDialog(open, onClose, inline); const id = useId(); if (!open) return null;
  return (
    <div className={cx('c18-overlay c18-overlay--drawer', 'c18-overlay--' + side, inline && 'is-inline')} onMouseDown={(e: any) => e.target === e.currentTarget && onClose && onClose()}>
      <div ref={ref} role="dialog" aria-modal={!inline} aria-labelledby={id} tabIndex={-1} className={cx('c18-drawer', 'c18-drawer--' + side)}>
        <header className="c18-dialog__head"><h2 id={id} className="c18-dialog__title">{title}</h2><IconButton icon="close" label="Fechar" onClick={onClose} /></header>
        <div className="c18-dialog__body">{children}</div>
        {footer && <footer className="c18-dialog__foot c18-dialog__foot--sticky">{footer}</footer>}
      </div>
    </div>);
}
export function BottomSheet({ open, onClose, title, children, footer, inline }: DialogProps) {
  const ref = useDialog(open, onClose, inline); const id = useId(); if (!open) return null;
  return (
    <div className={cx('c18-overlay c18-overlay--sheet', inline && 'is-inline')} onMouseDown={(e: any) => e.target === e.currentTarget && onClose && onClose()}>
      <div ref={ref} role="dialog" aria-modal={!inline} aria-labelledby={id} tabIndex={-1} className="c18-sheet">
        <span className="c18-sheet__grip" aria-hidden="true" />
        <header className="c18-dialog__head"><h2 id={id} className="c18-dialog__title">{title}</h2><IconButton icon="close" label="Fechar" onClick={onClose} /></header>
        <div className="c18-dialog__body">{children}</div>
        {footer && <footer className="c18-dialog__foot">{footer}</footer>}
      </div>
    </div>);
}
const TONE_ICON: Record<string, string> = { success: 'check-circle', error: 'x-circle', warning: 'alert', info: 'info', promo: 'tag', neutral: 'info' };
export function Alert({ tone = 'info', title, children, action, onDismiss }: { tone?: 'success' | 'error' | 'warning' | 'info' | 'promo' | 'neutral'; title?: string; children?: any; action?: { label: string; onClick?: any }; onDismiss?: any }) {
  return (
    <div className={cx('c18-alert', 'c18-alert--' + tone)} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon name={TONE_ICON[tone]} size={20} />
      <div className="c18-alert__body">{title && <p className="c18-alert__title">{title}</p>}{children && <div className="c18-alert__text">{children}</div>}
        {action && <button type="button" className="c18-alert__action" onClick={action.onClick}>{action.label}</button>}</div>
      {onDismiss && <IconButton icon="close" label="Fechar aviso" size="sm" onClick={onDismiss} />}
    </div>);
}
export function Toast({ tone = 'neutral', children, action, onClose }: { tone?: 'neutral' | 'success' | 'error'; children: any; action?: { label: string; onClick?: any }; onClose?: any }) {
  return (
    <div className={cx('c18-toast', 'c18-toast--' + tone)} role={tone === 'error' ? 'alert' : 'status'}>
      <Icon name={tone === 'error' ? 'x-circle' : 'check-circle'} size={20} /><span className="c18-toast__text">{children}</span>
      {action && <button type="button" className="c18-toast__action" onClick={action.onClick}>{action.label}</button>}
      {onClose && <button type="button" className="c18-toast__close" aria-label="Fechar notificação" onClick={onClose}><Icon name="close" size={16} /></button>}
    </div>);
}
export function useToasts() {
  const [list, setList] = useState([] as any[]);
  const push = (t: any) => { const id = Math.random(); setList((l: any[]) => [...l, { ...t, id }]); setTimeout(() => setList((l: any[]) => l.filter(x => x.id !== id)), t.duration || 5000); };
  const node = <div className="c18-toast-stack" aria-live="polite">{list.map((t: any) => <Toast key={t.id} tone={t.tone} action={t.action} onClose={() => setList((l: any[]) => l.filter(x => x.id !== t.id))}>{t.text}</Toast>)}</div>;
  return { push, node };
}
export function EmptyState({ icon = 'bag', title, children, primary, secondary, compact }: { icon?: string; title: string; children?: any; primary?: { label: string; onClick?: any }; secondary?: { label: string; onClick?: any }; compact?: boolean }) {
  return (
    <div className={cx('c18-empty', compact && 'is-compact')}>
      <span className="c18-empty__icon"><Icon name={icon} size={28} /></span>
      <h3 className="c18-empty__title">{title}</h3>{children && <p className="c18-empty__text">{children}</p>}
      <div className="c18-empty__actions">{primary && <Button onClick={primary.onClick}>{primary.label}</Button>}{secondary && <Button variant="tertiary" onClick={secondary.onClick}>{secondary.label}</Button>}</div>
    </div>);
}
export function ErrorState({ title = 'Algo deu errado por aqui', children = 'Não conseguimos carregar esta parte. Seus itens na sacola estão salvos.', onRetry, code }: { title?: string; children?: any; onRetry?: any; code?: string }) {
  return (
    <div className="c18-empty c18-empty--error" role="alert">
      <span className="c18-empty__icon"><Icon name="alert" size={28} /></span>
      <h3 className="c18-empty__title">{title}</h3><p className="c18-empty__text">{children}</p>
      <div className="c18-empty__actions"><Button variant="secondary" iconStart="refresh" onClick={onRetry}>Tentar de novo</Button></div>
      {code && <p className="c18-empty__code">Código: {code}</p>}
    </div>);
}
