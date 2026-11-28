declare const React: any;
import { Icon } from './icons';
import { cx, brl, Badge, Button, IconButton, Chip } from './core';
import { Select } from './forms';
import { Rating, Availability } from './commerce';
import type { Product } from './data';
const { useState, useId, useMemo } = React;

/** x/y em % da foto; null = peça fora do enquadramento (aparece só na lista). */
export interface LookPiece { product: Product; x: number | null; y: number | null; alternatives?: Product[] }
export interface Look { id: string; title: string; universe?: string; image: string; imageAlt: string; creator?: string; pieces: LookPiece[] }
/** Regra comercial DEMONSTRATIVA e configurável — nunca apresentar como condição oficial. */
export interface LookRule { type: 'none' | 'percent' | 'fixed'; value: number; minItems: number; label?: string }
export const demoLookRule: LookRule = { type: 'percent', value: 10, minItems: 3, label: 'Regra demonstrativa' };
export function lookTotals(items: { product: Product; included: boolean }[], rule: LookRule) {
  const inc = items.filter(i => i.included);
  const subtotal = inc.reduce((a, i) => a + i.product.price, 0);
  const listTotal = inc.reduce((a, i) => a + (i.product.listPrice || i.product.price), 0);
  const eligible = rule.type !== 'none' && inc.length >= rule.minItems;
  const lookDiscount = eligible ? (rule.type === 'percent' ? subtotal * rule.value / 100 : Math.min(rule.value, subtotal)) : 0;
  const total = subtotal - lookDiscount;
  return { count: inc.length, subtotal, listTotal, lookDiscount, total, saved: listTotal - total, eligible, missing: Math.max(0, rule.minItems - inc.length) };
}
export function LookCard({ look, rule = demoLookRule, size = 'md' }: { look: Look; rule?: LookRule; size?: 'sm' | 'md' | 'lg' }) {
  const t = lookTotals(look.pieces.map(p => ({ product: p.product, included: true })), rule);
  return (
    <article className={cx('c18-lookcard', 'c18-lookcard--' + size)}>
      <a href="#" className="c18-lookcard__media"><img src={look.image} alt={look.imageAlt} /><span className="c18-lookcard__count"><Icon name="layers" size={14} />{look.pieces.length} peças</span></a>
      <div className="c18-lookcard__body">
        {look.universe && <p className="c18-pcard__brand">{look.universe}</p>}
        <h3 className="c18-lookcard__title"><a href="#">{look.title}</a></h3>
        <ul className="c18-lookcard__thumbs" aria-label="Peças do look">{look.pieces.map(p => <li key={p.product.id}><img src={p.product.image} alt={p.product.name} /></li>)}</ul>
        <p className="c18-lookcard__price"><span className="c18-sr">Look completo por</span><strong>{brl(t.total)}</strong>{t.lookDiscount > 0 && <span className="c18-lookcard__save">economize {brl(t.saved)}</span>}</p>
        {look.creator && <p className="c18-lookcard__creator">Look por {look.creator}</p>}
      </div>
    </article>);
}
export function LookHotspots({ look, active, onSelect, showList = true }: { look: Look; active?: string; onSelect?: any; showList?: boolean }) {
  const [cur, setCur] = useState(active || null);
  const sel = look.pieces.find(p => p.product.id === cur);
  return (
    <div className="c18-hotspots">
      <figure className="c18-hotspots__media">
        <img src={look.image} alt={look.imageAlt} />
        {look.pieces.map((p, i) => p.x == null ? null : <button key={p.product.id} type="button" className={cx('c18-hotspot', cur === p.product.id && 'is-active')} style={{ left: p.x + '%', top: p.y + '%' }}
          aria-label={'Peça ' + (i + 1) + ': ' + p.product.name} aria-expanded={cur === p.product.id} onClick={() => { const n = cur === p.product.id ? null : p.product.id; setCur(n); onSelect && onSelect(n); }}><span>{i + 1}</span></button>)}
        {sel && <div className="c18-hotspots__pop" role="dialog" aria-label={sel.product.name} style={{ left: Math.min(sel.x ?? 20, 55) + '%', top: Math.min((sel.y ?? 40) + 6, 70) + '%' }}>
          <img src={sel.product.image} alt="" /><div><p className="c18-pcard__brand">{sel.product.brand}</p><p className="c18-hotspots__name">{sel.product.name}</p><p className="c18-hotspots__price">{brl(sel.product.price)}</p><a href="#" className="c18-link c18-link--cta">Ver peça<Icon name="arrow-right" size={14} /></a></div>
          <IconButton icon="close" label="Fechar" size="sm" onClick={() => setCur(null)} /></div>}
      </figure>
      {showList && <ol className="c18-hotspots__list">{look.pieces.map((p, i) => <li key={p.product.id}><button type="button" className={cx(cur === p.product.id && 'is-active')} onClick={() => setCur(p.product.id)}><span className="c18-hotspots__n">{i + 1}</span>{p.product.name}{p.x == null && <span className="c18-hotspots__off"> · fora da foto</span>}</button></li>)}</ol>}
    </div>);
}
export function LookGallery({ looks, rule = demoLookRule }: { looks: Look[]; rule?: LookRule }) {
  const universes = ['Todos', ...Array.from(new Set(looks.map(l => l.universe).filter(Boolean))) as string[]]; const [u, setU] = useState('Todos');
  const list = looks.filter(l => u === 'Todos' || l.universe === u);
  return (
    <section className="c18-lookgallery" aria-label="Looks">
      <div className="c18-lookgallery__filters" role="group" aria-label="Filtrar looks por universo">{universes.map(x => <Chip key={x} selected={u === x} onToggle={() => setU(x)}>{x}</Chip>)}</div>
      <ul className="c18-lookgallery__grid">{list.map(l => <li key={l.id}><LookCard look={l} rule={rule} /></li>)}</ul>
    </section>);
}
interface Item { key: string; product: Product; included: boolean; size?: string; alternatives: Product[]; hotspot: LookPiece }
export function ShopTheLook({ look, rule: initialRule = demoLookRule, editableRule = true, onAddToBag }: { look: Look; rule?: LookRule; editableRule?: boolean; onAddToBag?: any }) {
  const [rule, setRule] = useState(initialRule);
  const [items, setItems] = useState(look.pieces.map((p, i) => ({ key: 'k' + i, product: p.product, included: true, size: undefined, alternatives: p.alternatives || [], hotspot: p })) as Item[]);
  const [swapping, setSwapping] = useState(null as any); const [tried, setTried] = useState(false); const [added, setAdded] = useState(false);
  const t = lookTotals(items, rule);
  const upd = (k: string, patch: any) => { setAdded(false); setItems((l: Item[]) => l.map(i => i.key === k ? { ...i, ...patch } : i)); };
  const missingSize = items.filter(i => i.included && i.product.stock !== 'out' && !i.size);
  const outIncluded = items.filter(i => i.included && i.product.stock === 'out');
  const buy = () => { setTried(true); if (missingSize.length || outIncluded.length || t.count === 0) return; setAdded(true); onAddToBag && onAddToBag(items.filter(i => i.included)); };
  return (
    <div className="c18-stl">
      <div className="c18-stl__media"><LookHotspots look={{ ...look, pieces: items.map(i => ({ ...i.hotspot, product: i.product })) }} showList={false} />
        <p className="c18-stl__caption">{look.title}{look.creator ? ' · Look por ' + look.creator : ''}</p></div>
      <div className="c18-stl__panel">
        <header className="c18-stl__head"><p className="c18-pcard__brand">Shop the Look</p><h3 className="c18-stl__title">Monte o seu look</h3><p className="c18-stl__sub">Escolha tamanho e cor de cada peça. Remova ou troque o que quiser.</p></header>
        <ol className="c18-stl__items">
          {items.map((it, idx) => { const p = it.product; const out = p.stock === 'out'; const err = tried && it.included && !out && !it.size; return (
            <li key={it.key} className={cx('c18-stl__item', !it.included && 'is-removed', out && 'is-out')}>
              <span className="c18-hotspots__n" aria-hidden="true">{idx + 1}</span>
              <img src={p.image} alt="" className="c18-stl__thumb" />
              <div className="c18-stl__info">
                <p className="c18-pcard__brand">{p.brand}</p><p className="c18-stl__name">{p.name}</p>
                <p className="c18-stl__price">{p.listPrice && <s>{brl(p.listPrice)}</s>} <strong>{brl(p.price)}</strong></p>
                {out ? <Availability status="out" detail="troque por uma alternativa" /> : p.stock === 'low' ? <Availability status="low" /> : null}
                {it.included && !out && <div className="c18-stl__opts">
                  <Select label="Tamanho" placeholder="Selecione" value={it.size || ''} options={(p.sizes || []).map(s => ({ value: s.label, label: s.label + (s.available ? (s.low ? ' — últimas' : '') : ' — esgotado'), disabled: !s.available }))} onChange={(v: string) => upd(it.key, { size: v })} error={err ? 'Escolha o tamanho' : undefined} />
                  {p.colors && <Select label="Cor" value={p.colors[0].id} options={p.colors.map(c => ({ value: c.id, label: c.label + (c.available === false ? ' — indisponível' : ''), disabled: c.available === false }))} />}
                </div>}
                {swapping === it.key && <div className="c18-stl__swap" role="group" aria-label={'Alternativas para ' + p.name}>
                  <p className="c18-field__label">Trocar por</p>
                  <ul>{it.alternatives.map(a => <li key={a.id}><button type="button" onClick={() => { const old = it.product; upd(it.key, { product: a, size: undefined, alternatives: [old, ...it.alternatives.filter(x => x.id !== a.id)] }); setSwapping(null); }}><img src={a.image} alt="" /><span><span className="c18-stl__name">{a.name}</span><span className="c18-stl__price">{brl(a.price)}</span></span></button></li>)}</ul>
                </div>}
              </div>
              <div className="c18-stl__actions">
                {it.alternatives.length > 0 && <IconButton icon="swap" label={'Trocar ' + p.name} variant="outline" size="sm" aria-expanded={swapping === it.key} onClick={() => setSwapping(swapping === it.key ? null : it.key)} />}
                {it.included ? <IconButton icon="trash" label={'Remover ' + p.name + ' do look'} variant="outline" size="sm" onClick={() => upd(it.key, { included: false })} />
                  : <Button size="sm" variant="tertiary" onClick={() => upd(it.key, { included: true })}>Incluir</Button>}
              </div>
            </li>); })}
        </ol>
        <div className="c18-stl__totals" aria-live="polite">
          <p><span>Subtotal ({t.count} {t.count === 1 ? 'peça' : 'peças'})</span><span>{brl(t.subtotal)}</span></p>
          {rule.type !== 'none' && (t.eligible ? <p className="c18-stl__disc"><span><Icon name="layers" size={16} />Desconto do look {rule.type === 'percent' ? '(' + rule.value + '%)' : ''}</span><span>- {brl(t.lookDiscount)}</span></p>
            : <p className="c18-stl__hint"><Icon name="info" size={16} />Inclua mais {t.missing} {t.missing === 1 ? 'peça' : 'peças'} para liberar o desconto do look.</p>)}
          <p className="c18-stl__total"><span>Total do look</span><strong>{brl(t.total)}</strong></p>
          {t.saved > 0 && <p className="c18-stl__saved">Você economiza {brl(t.saved)} em relação ao preço de tabela</p>}
        </div>
        {tried && (missingSize.length > 0 || outIncluded.length > 0) && <p className="c18-field__msg c18-field__msg--error" role="alert"><Icon name="x-circle" size={16} />{outIncluded.length ? 'Uma peça está esgotada: troque ou remova para continuar.' : 'Escolha o tamanho de ' + missingSize.length + (missingSize.length === 1 ? ' peça' : ' peças') + ' para continuar.'}</p>}
        {added ? <div className="c18-alert c18-alert--success" role="status"><Icon name="check-circle" size={20} /><div className="c18-alert__body"><p className="c18-alert__title">Look adicionado à sacola</p><div className="c18-alert__text">{t.count} peças agrupadas como “{look.title}”.</div></div></div>
          : <Button fullWidth size="lg" iconStart="bag" disabled={t.count === 0} onClick={buy}>Comprar look completo · {brl(t.total)}</Button>}
        <p className="c18-stl__or">ou adicione as peças separadamente na página de cada produto</p>
        {editableRule && <details className="c18-stl__rule"><summary><Icon name="info" size={16} />Regra comercial: <strong>{rule.label || 'demonstrativa'}</strong> — não é condição oficial</summary>
          <div className="c18-stl__rulegrid">
            <Select label="Tipo de desconto" value={rule.type} options={[{ value: 'percent', label: 'Percentual' }, { value: 'fixed', label: 'Valor fixo' }, { value: 'none', label: 'Sem desconto' }]} onChange={(v: string) => setRule({ ...rule, type: v })} />
            <Select label={rule.type === 'fixed' ? 'Valor (R$)' : 'Percentual'} value={String(rule.value)} options={(rule.type === 'fixed' ? [10, 20, 30, 50] : [5, 10, 15, 20]).map(n => ({ value: String(n), label: rule.type === 'fixed' ? 'R$ ' + n : n + '%' }))} onChange={(v: string) => setRule({ ...rule, value: Number(v) })} disabled={rule.type === 'none'} />
            <Select label="Mínimo de peças" value={String(rule.minItems)} options={[2, 3, 4].map(n => ({ value: String(n), label: n + ' peças' }))} onChange={(v: string) => setRule({ ...rule, minItems: Number(v) })} disabled={rule.type === 'none'} />
          </div></details>}
      </div>
    </div>);
}
