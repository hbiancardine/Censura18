declare const React: any;
import { Icon } from './icons';
import { cx, Spinner } from './core';
const { useState, useId, useRef } = React;

const MASKS: Record<string, (v: string) => string> = {
  cep: v => v.replace(/\D/g, '').slice(0, 8).replace(/^(\d{5})(\d)/, '$1-$2'),
  cpf: v => v.replace(/\D/g, '').slice(0, 11).replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2'),
  phone: v => { const d = v.replace(/\D/g, '').slice(0, 11); return d.length <= 2 ? d.replace(/^(\d+)/, '($1') : d.length <= 7 ? d.replace(/^(\d{2})(\d+)/, '($1) $2') : d.replace(/^(\d{2})(\d{5})(\d+)/, '($1) $2-$3'); },
  card: v => v.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1 '),
  expiry: v => v.replace(/\D/g, '').slice(0, 4).replace(/^(\d{2})(\d)/, '$1/$2'),
};
export const masks = MASKS;
export interface FieldProps { label: string; hint?: string; error?: string; success?: string; required?: boolean; optional?: boolean; children?: any; id?: string; counter?: string }
export function Field({ label, hint, error, success, required, optional, children, id, counter }: FieldProps) {
  return (
    <div className={cx('c18-field', error && 'has-error', success && 'has-success')}>
      <div className="c18-field__top"><label htmlFor={id} className="c18-field__label">{label}{required && <span aria-hidden="true"> *</span>}{optional && <span className="c18-field__opt"> (opcional)</span>}</label>{counter && <span className="c18-field__counter">{counter}</span>}</div>
      {children}
      {error ? <p className="c18-field__msg c18-field__msg--error" id={id + '-msg'}><Icon name="x-circle" size={16} />{error}</p>
        : success ? <p className="c18-field__msg c18-field__msg--success" id={id + '-msg'}><Icon name="check-circle" size={16} />{success}</p>
        : hint ? <p className="c18-field__msg" id={id + '-msg'}>{hint}</p> : null}
    </div>);
}
export interface TextFieldProps { label: string; value?: string; defaultValue?: string; onChange?: (v: string) => void; mask?: 'cep' | 'cpf' | 'phone' | 'card' | 'expiry'; type?: string; placeholder?: string; hint?: string; error?: string; success?: string; disabled?: boolean; loading?: boolean; required?: boolean; optional?: boolean; action?: { label: string; onClick: any }; inputMode?: string; autoComplete?: string; iconStart?: string }
export function TextField({ label, value, defaultValue = '', onChange, mask, type = 'text', placeholder, hint, error, success, disabled, loading, required, optional, action, inputMode, autoComplete, iconStart }: TextFieldProps) {
  const id = useId(); const [inner, setInner] = useState(defaultValue); const v = value ?? inner;
  const im = inputMode || (mask && mask !== 'expiry' ? 'numeric' : mask === 'expiry' ? 'numeric' : undefined);
  return (
    <Field label={label} hint={hint} error={error} success={success} required={required} optional={optional} id={id}>
      <div className={cx('c18-input', disabled && 'is-disabled', iconStart && 'has-icon')}>
        {iconStart && <Icon name={iconStart} size={18} />}
        <input id={id} type={type} value={v} placeholder={placeholder} disabled={disabled} required={required} inputMode={im} autoComplete={autoComplete}
          aria-invalid={!!error || undefined} aria-describedby={error || success || hint ? id + '-msg' : undefined}
          onChange={(e: any) => { const nv = mask ? MASKS[mask](e.target.value) : e.target.value; setInner(nv); onChange && onChange(nv); }} />
        {loading && <Spinner size={18} label="Consultando" />}
        {!loading && success && <Icon name="check" size={18} className="c18-input__ok" />}
        {action && <button type="button" className="c18-input__action" onClick={action.onClick} disabled={disabled}>{action.label}</button>}
      </div>
    </Field>);
}
export function Textarea({ label, maxLength = 500, hint, error, defaultValue = '', placeholder, disabled }: { label: string; maxLength?: number; hint?: string; error?: string; defaultValue?: string; placeholder?: string; disabled?: boolean }) {
  const id = useId(); const [v, setV] = useState(defaultValue);
  return (
    <Field label={label} hint={hint} error={error} id={id} counter={v.length + '/' + maxLength}>
      <div className={cx('c18-input c18-input--area', disabled && 'is-disabled')}>
        <textarea id={id} rows={4} maxLength={maxLength} value={v} placeholder={placeholder} disabled={disabled} aria-invalid={!!error || undefined} aria-describedby={id + '-msg'} onChange={(e: any) => setV(e.target.value)} />
      </div>
    </Field>);
}
export function Select({ label, options, value, defaultValue, onChange, hint, error, disabled, placeholder }: { label: string; options: { value: string; label: string; disabled?: boolean }[]; value?: string; defaultValue?: string; onChange?: any; hint?: string; error?: string; disabled?: boolean; placeholder?: string }) {
  const id = useId();
  return (
    <Field label={label} hint={hint} error={error} id={id}>
      <div className={cx('c18-input c18-select', disabled && 'is-disabled')}>
        <select id={id} value={value} defaultValue={value == null ? (defaultValue ?? '') : undefined} disabled={disabled} aria-invalid={!!error || undefined} aria-describedby={id + '-msg'} onChange={(e: any) => onChange && onChange(e.target.value)}>
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map(o => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>)}
        </select><Icon name="chevron-down" size={18} />
      </div>
    </Field>);
}
export function Checkbox({ label, checked, defaultChecked, onChange, disabled, indeterminate, error, description }: { label: any; checked?: boolean; defaultChecked?: boolean; onChange?: any; disabled?: boolean; indeterminate?: boolean; error?: string; description?: string }) {
  const id = useId(); const [inner, setInner] = useState(!!defaultChecked); const c = checked ?? inner;
  return (
    <div className={cx('c18-check', disabled && 'is-disabled', error && 'has-error')}>
      <input id={id} type="checkbox" checked={c} disabled={disabled} aria-invalid={!!error || undefined} aria-describedby={error ? id + '-e' : undefined}
        ref={(el: any) => el && (el.indeterminate = !!indeterminate)} onChange={(e: any) => { setInner(e.target.checked); onChange && onChange(e.target.checked); }} />
      <span className="c18-check__box" aria-hidden="true"><Icon name={indeterminate ? 'minus' : 'check'} size={14} /></span>
      <label htmlFor={id}>{label}{description && <span className="c18-check__desc">{description}</span>}</label>
      {error && <p id={id + '-e'} className="c18-field__msg c18-field__msg--error"><Icon name="x-circle" size={16} />{error}</p>}
    </div>);
}
export function RadioGroup({ label, name, options, value, defaultValue, onChange, error, layout = 'list' }: { label: string; name?: string; options: { value: string; label: any; description?: any; disabled?: boolean; aside?: any }[]; value?: string; defaultValue?: string; onChange?: any; error?: string; layout?: 'list' | 'cards' }) {
  const gid = useId(); const [inner, setInner] = useState(defaultValue); const cur = value ?? inner;
  return (
    <fieldset className={cx('c18-radio-group', 'c18-radio-group--' + layout, error && 'has-error')} aria-describedby={error ? gid + '-e' : undefined}>
      <legend className="c18-field__label">{label}</legend>
      {options.map(o => (
        <label key={o.value} className={cx('c18-radio', cur === o.value && 'is-checked', o.disabled && 'is-disabled')}>
          <input type="radio" name={name || gid} value={o.value} checked={cur === o.value} disabled={o.disabled} onChange={() => { setInner(o.value); onChange && onChange(o.value); }} />
          <span className="c18-radio__dot" aria-hidden="true" />
          <span className="c18-radio__body"><span className="c18-radio__label">{o.label}</span>{o.description && <span className="c18-radio__desc">{o.description}</span>}</span>
          {o.aside && <span className="c18-radio__aside">{o.aside}</span>}
        </label>))}
      {error && <p id={gid + '-e'} className="c18-field__msg c18-field__msg--error"><Icon name="x-circle" size={16} />{error}</p>}
    </fieldset>);
}
export function Switch({ label, checked, defaultChecked, onChange, disabled, description }: { label: string; checked?: boolean; defaultChecked?: boolean; onChange?: any; disabled?: boolean; description?: string }) {
  const id = useId(); const [inner, setInner] = useState(!!defaultChecked); const c = checked ?? inner;
  return (
    <div className={cx('c18-switch', disabled && 'is-disabled')}>
      <span className="c18-switch__text"><label htmlFor={id}>{label}</label>{description && <span className="c18-check__desc">{description}</span>}</span>
      <button id={id} type="button" role="switch" aria-checked={c} disabled={disabled} className={cx('c18-switch__track', c && 'is-on')} onClick={() => { setInner(!c); onChange && onChange(!c); }}>
        <span className="c18-switch__thumb">{c && <Icon name="check" size={12} />}</span><span className="c18-sr">{c ? 'ligado' : 'desligado'}</span>
      </button>
    </div>);
}
export interface Suggestion { type: 'term' | 'category' | 'product'; label: string; meta?: string; image?: string }
export function SearchField({ placeholder = 'Buscar produtos, marcas e categorias', suggestions = [], recent = [], onSubmit, size = 'md', defaultValue = '' }: { placeholder?: string; suggestions?: Suggestion[]; recent?: string[]; onSubmit?: any; size?: 'md' | 'lg'; defaultValue?: string }) {
  const [q, setQ] = useState(defaultValue); const [open, setOpen] = useState(false); const [act, setAct] = useState(-1); const id = useId();
  const list: Suggestion[] = q.trim() ? suggestions.filter(s => s.label.toLowerCase().includes(q.toLowerCase().trim())).slice(0, 7) : recent.map(r => ({ type: 'term' as const, label: r, meta: 'Busca recente' }));
  const choose = (s: Suggestion) => { setQ(s.label); setOpen(false); onSubmit && onSubmit(s.label); };
  const hl = (t: string) => { const i = t.toLowerCase().indexOf(q.toLowerCase().trim()); if (!q.trim() || i < 0) return t; const n = q.trim().length; return <>{t.slice(0, i)}<mark>{t.slice(i, i + n)}</mark>{t.slice(i + n)}</>; };
  return (
    <form role="search" className={cx('c18-search', 'c18-search--' + size)} onSubmit={(e: any) => { e.preventDefault(); setOpen(false); onSubmit && onSubmit(q); }}>
      <div className="c18-input has-icon">
        <Icon name="search" size={20} />
        <input type="search" role="combobox" aria-label="Buscar na loja" aria-expanded={open && list.length > 0} aria-controls={id} aria-autocomplete="list" aria-activedescendant={act >= 0 ? id + '-' + act : undefined}
          value={q} placeholder={placeholder} onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)}
          onChange={(e: any) => { setQ(e.target.value); setOpen(true); setAct(-1); }}
          onKeyDown={(e: any) => { if (e.key === 'ArrowDown') { e.preventDefault(); setAct((a: number) => Math.min(a + 1, list.length - 1)); } else if (e.key === 'ArrowUp') { e.preventDefault(); setAct((a: number) => Math.max(a - 1, -1)); } else if (e.key === 'Enter' && act >= 0) { e.preventDefault(); choose(list[act]); } else if (e.key === 'Escape') setOpen(false); }} />
        {q && <button type="button" className="c18-search__clear" aria-label="Limpar busca" onClick={() => { setQ(''); setAct(-1); }}><Icon name="close" size={18} /></button>}
      </div>
      {open && list.length > 0 && (
        <ul id={id} role="listbox" className="c18-search__list" aria-label="Sugestões">
          {list.map((s, i) => (
            <li key={i} id={id + '-' + i} role="option" aria-selected={act === i} className={cx('c18-search__opt', act === i && 'is-active')} onMouseDown={(e: any) => { e.preventDefault(); choose(s); }}>
              {s.image ? <img src={s.image} alt="" /> : <Icon name={s.meta === 'Busca recente' ? 'clock' : s.type === 'category' ? 'grid' : 'search'} size={18} />}
              <span className="c18-search__optl">{hl(s.label)}</span>{s.meta && <span className="c18-search__meta">{s.meta}</span>}
            </li>))}
        </ul>)}
      {open && q.trim() && list.length === 0 && <div className="c18-search__list c18-search__empty" role="status">Nada encontrado para “{q}”. Tente outra palavra ou navegue pelas categorias.</div>}
    </form>);
}
export function QuantityStepper({ value, defaultValue = 1, min = 1, max = 10, onChange, size = 'md', disabled, label = 'Quantidade' }: { value?: number; defaultValue?: number; min?: number; max?: number; onChange?: any; size?: 'sm' | 'md'; disabled?: boolean; label?: string }) {
  const [inner, setInner] = useState(defaultValue); const v = value ?? inner;
  const set = (n: number) => { const c = Math.max(min, Math.min(max, n)); setInner(c); onChange && onChange(c); };
  return (
    <div className={cx('c18-stepper', 'c18-stepper--' + size, disabled && 'is-disabled')} role="group" aria-label={label}>
      <button type="button" aria-label="Diminuir quantidade" disabled={disabled || v <= min} onClick={() => set(v - 1)}><Icon name="minus" size={16} /></button>
      <output aria-live="polite" aria-label={label + ': ' + v}>{v}</output>
      <button type="button" aria-label="Aumentar quantidade" disabled={disabled || v >= max} onClick={() => set(v + 1)}><Icon name="plus" size={16} /></button>
      {v >= max && !disabled && <span className="c18-stepper__max">Máx. {max}</span>}
    </div>);
}
