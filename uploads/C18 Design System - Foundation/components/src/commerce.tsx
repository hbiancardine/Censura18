declare const React: any;
import { Icon } from './icons';
import { cx, brl, Badge, Button, IconButton, Chip } from './core';
import { Checkbox, Select } from './forms';
import type { Product } from './data';
const { useState, useEffect, useRef, useId } = React;

/** Regras de parcelamento/Pix são CONFIGURÁVEIS e demonstrativas. */
export const commerceRules = { minInstallment: 30, maxInstallments: 10, pixPercent: 5 };
export function installmentsFor(price: number, max = commerceRules.maxInstallments, min = commerceRules.minInstallment) {
  const n = Math.max(1, Math.min(max, Math.floor(price / min))); return { n, value: price / n };
}
export interface PriceProps { price: number; listPrice?: number; pixPercent?: number; maxInstallments?: number; size?: 'sm' | 'md' | 'lg'; variant?: 'default' | 'campaign'; showInstallments?: boolean; showPix?: boolean; unavailable?: boolean }
export function Price({ price, listPrice, pixPercent, maxInstallments, size = 'md', variant = 'default', showInstallments = true, showPix = true, unavailable }: PriceProps) {
  const off = listPrice && listPrice > price ? Math.round((1 - price / listPrice) * 100) : 0;
  const inst = installmentsFor(price, maxInstallments);
  if (unavailable) return <div className={cx('c18-price', 'c18-price--' + size)}><span className="c18-price__na">Indisponível</span></div>;
  if (variant === 'campaign') return (
    <div className="c18-price c18-price--campaign">
      {off > 0 && <span className="c18-price__de">DE: <s>{brl(listPrice!)}</s></span>}
      <span className="c18-price__por"><span>POR:</span> <strong>{brl(price)}</strong></span>
    </div>);
  return (
    <div className={cx('c18-price', 'c18-price--' + size)}>
      {off > 0 && <span className="c18-price__prev"><span className="c18-sr">Preço anterior:</span><s>{brl(listPrice!)}</s></span>}
      <span className="c18-price__row"><span className="c18-price__now"><span className="c18-sr">{off > 0 ? 'Preço promocional:' : 'Preço:'}</span>{brl(price)}</span>{off > 0 && <span className="c18-badge c18-badge--promo">-{off}%</span>}</span>
      {showPix && pixPercent ? <span className="c18-price__pix"><strong>{brl(price * (1 - pixPercent / 100))}</strong> no Pix <span className="c18-price__muted">({pixPercent}% off)</span></span> : null}
      {showInstallments && inst.n > 1 && <span className="c18-price__inst">ou {inst.n}x de {brl(inst.value)} sem juros</span>}
    </div>);
}
export function FavoriteButton({ active, onToggle, variant = 'overlay', label }: { active?: boolean; onToggle?: any; variant?: 'overlay' | 'ghost' | 'outline'; label?: string }) {
  const [on, setOn] = useState(!!active); const [pulse, setPulse] = useState(false);
  return <IconButton icon="heart" variant={variant} pressed={on} className={cx('c18-fav', on && 'is-on', pulse && 'is-pulse')} label={on ? 'Remover dos favoritos' + (label ? ': ' + label : '') : 'Adicionar aos favoritos' + (label ? ': ' + label : '')}
    onClick={() => { setOn(!on); setPulse(true); setTimeout(() => setPulse(false), 300); onToggle && onToggle(!on); }} />;
}
export function Rating({ value, count, size = 'sm', showValue = true }: { value: number; count?: number; size?: 'sm' | 'md'; showValue?: boolean }) {
  return (
    <span className={cx('c18-rating', 'c18-rating--' + size)}>
      <span className="c18-rating__stars" aria-hidden="true">{[1, 2, 3, 4, 5].map(i => <span key={i} className="c18-rating__star"><Icon name="star" size={size === 'sm' ? 14 : 18} /><span className="c18-rating__fill" style={{ width: Math.max(0, Math.min(1, value - i + 1)) * 100 + '%' }}><Icon name="star-filled" size={size === 'sm' ? 14 : 18} /></span></span>)}</span>
      <span className="c18-sr">Nota {value.toFixed(1).replace('.', ',')} de 5</span>
      {showValue && <span className="c18-rating__val" aria-hidden="true">{value.toFixed(1).replace('.', ',')}</span>}
      {count != null && <span className="c18-rating__count">({count}<span className="c18-sr"> avaliações</span>)</span>}
    </span>);
}
export interface ProductCardProps { product: Product; density?: 'compact' | 'default' | 'large' | 'list'; showQuickAdd?: boolean; showRating?: boolean; rank?: number; onAdd?: any }
export function ProductCard({ product: p, density = 'default', showQuickAdd = false, showRating = true, rank, onAdd }: ProductCardProps) {
  const id = useId(); const out = p.stock === 'out'; const [added, setAdded] = useState(false);
  return (
    <article className={cx('c18-pcard', 'c18-pcard--' + density, out && 'is-out')} aria-labelledby={id}>
      <div className="c18-pcard__media">
        <img src={p.image} alt={p.imageAlt} loading="lazy" />
        {rank != null && <span className="c18-pcard__rank" aria-label={'Posição ' + rank}>{rank}</span>}
        <div className="c18-pcard__badges">{p.badges?.map(b => <Badge key={b} tone={b === 'Lançamento' ? 'new' : 'exclusive'}>{b}</Badge>)}{out && <Badge tone="neutral">Esgotado</Badge>}{p.stock === 'low' && !out && <Badge tone="warning" icon="clock">Últimas unidades</Badge>}</div>
        <div className="c18-pcard__fav"><FavoriteButton label={p.name} /></div>
        {showQuickAdd && !out && density !== 'compact' && <div className="c18-pcard__quick"><Button size="sm" variant={added ? 'secondary' : 'primary'} fullWidth iconStart={added ? 'check' : 'bag'} onClick={() => { setAdded(true); onAdd && onAdd(p); }}>{added ? 'Na sacola' : 'Adicionar'}</Button></div>}
      </div>
      <div className="c18-pcard__body">
        <p className="c18-pcard__brand">{p.brand}</p>
        <h3 id={id} className="c18-pcard__name"><a href="#">{p.name}</a></h3>
        {showRating && p.rating && density !== 'compact' && <Rating value={p.rating} count={p.reviews} />}
        <Price price={p.price} listPrice={p.listPrice} pixPercent={density === 'compact' ? undefined : p.pixPercent} maxInstallments={p.maxInstallments} size={density === 'large' ? 'lg' : 'md'} unavailable={out} showInstallments={density !== 'compact'} />
        {p.colors && density !== 'compact' && <span className="c18-pcard__colors" aria-label={p.colors.length + ' cores'}>{p.colors.slice(0, 4).map(c => <span key={c.id} style={{ background: c.hex }} title={c.label} />)}<span className="c18-pcard__morecolors">{p.colors.length} cores</span></span>}
        {p.stock === 'store-only' && <p className="c18-pcard__note"><Icon name="store" size={14} /> Só nas lojas físicas</p>}
        {out && <button type="button" className="c18-link c18-link--subtle c18-pcard__notify">Avise-me quando chegar</button>}
      </div>
    </article>);
}
export function CategoryCard({ label, image, count, variant = 'tile' }: { label: string; image?: string; count?: number; variant?: 'tile' | 'circle' }) {
  return <a href="#" className={cx('c18-catcard', 'c18-catcard--' + variant)}><span className="c18-catcard__img">{image && <img src={image} alt="" />}</span><span className="c18-catcard__label">{label}{count != null && <small>{count} produtos</small>}</span></a>;
}
export function CollectionCard({ kicker, title, subtitle, image, cta = 'Ver coleção', size = 'md' }: { kicker?: string; title: string; subtitle?: string; image: string; cta?: string; size?: 'md' | 'lg' }) {
  return (
    <a href="#" className={cx('c18-collcard', 'c18-collcard--' + size)}>
      <img src={image} alt="" /><span className="c18-collcard__shade" aria-hidden="true" />
      <span className="c18-collcard__text">{kicker && <span className="c18-collcard__kicker">{kicker}</span>}<span className="c18-collcard__title">{title}</span>{subtitle && <span className="c18-collcard__sub">{subtitle}</span>}<span className="c18-collcard__cta">{cta}<Icon name="arrow-right" size={16} /></span></span>
    </a>);
}
export function BrandCard({ name, count, own, image }: { name: string; count?: number; own?: boolean; image?: string }) {
  return (
    <a href="#" className={cx('c18-brandcard', own && 'is-own')}>
      {image && <span className="c18-brandcard__img"><img src={image} alt="" /></span>}
      <span className="c18-brandcard__name">{name}</span>
      <span className="c18-brandcard__meta">{own ? 'Marca própria' : 'Marca parceira'}{count != null ? ' · ' + count + ' produtos' : ''}</span>
    </a>);
}
export function EditorialCard({ kicker, title, excerpt, image, meta, layout = 'stacked' }: { kicker?: string; title: string; excerpt?: string; image: string; meta?: string; layout?: 'stacked' | 'overlay' | 'horizontal' }) {
  return (
    <article className={cx('c18-edcard', 'c18-edcard--' + layout)}>
      <a href="#" className="c18-edcard__media"><img src={image} alt="" /></a>
      <div className="c18-edcard__body">{kicker && <p className="c18-edcard__kicker">{kicker}</p>}<h3 className="c18-edcard__title"><a href="#">{title}</a></h3>{excerpt && <p className="c18-edcard__excerpt">{excerpt}</p>}{meta && <p className="c18-edcard__meta">{meta}</p>}</div>
    </article>);
}
export function ProductGallery({ images, layout = 'thumbs' }: { images: { src: string; alt: string; kind?: string }[]; layout?: 'thumbs' | 'grid' }) {
  const [i, setI] = useState(0); const n = images.length;
  if (layout === 'grid') return <div className="c18-gallery c18-gallery--grid">{images.map((im, k) => <figure key={k}><img src={im.src} alt={im.alt} />{im.kind && <figcaption>{im.kind}</figcaption>}</figure>)}</div>;
  return (
    <div className="c18-gallery" role="region" aria-roledescription="galeria" aria-label="Fotos do produto" onKeyDown={(e: any) => { if (e.key === 'ArrowRight') setI((i + 1) % n); if (e.key === 'ArrowLeft') setI((i - 1 + n) % n); }}>
      <div className="c18-gallery__thumbs" role="tablist" aria-label="Miniaturas">{images.map((im, k) => <button key={k} role="tab" aria-selected={k === i} aria-label={'Foto ' + (k + 1) + ' de ' + n + (im.kind ? ': ' + im.kind : '')} className={cx(k === i && 'is-active')} onClick={() => setI(k)}><img src={im.src} alt="" /></button>)}</div>
      <figure className="c18-gallery__main"><img src={images[i].src} alt={images[i].alt} />{images[i].kind && <figcaption className="c18-gallery__kind">{images[i].kind}</figcaption>}
        <IconButton icon="chevron-left" label="Foto anterior" variant="overlay" className="c18-gallery__prev" onClick={() => setI((i - 1 + n) % n)} />
        <IconButton icon="chevron-right" label="Próxima foto" variant="overlay" className="c18-gallery__next" onClick={() => setI((i + 1) % n)} />
        <span className="c18-gallery__count" aria-live="polite">{i + 1}/{n}</span></figure>
      <div className="c18-gallery__dots" aria-hidden="true">{images.map((_, k) => <span key={k} className={cx(k === i && 'is-active')} />)}</div>
    </div>);
}
export function ColorSelector({ colors, value, onChange, size = 'md' }: { colors: { id: string; label: string; hex: string; available?: boolean; image?: string }[]; value?: string; onChange?: any; size?: 'sm' | 'md' }) {
  const [cur, setCur] = useState(value || colors.find(c => c.available !== false)?.id); const sel = colors.find(c => c.id === cur);
  return (
    <fieldset className={cx('c18-colors', 'c18-colors--' + size)}><legend className="c18-field__label">Cor: <span className="c18-colors__name">{sel?.label}</span></legend>
      <div className="c18-colors__list">{colors.map(c => { const na = c.available === false; return (
        <label key={c.id} className={cx('c18-swatch', cur === c.id && 'is-selected', na && 'is-na')} title={c.label + (na ? ' — indisponível' : '')}>
          <input type="radio" name="c18-color" value={c.id} checked={cur === c.id} disabled={na} onChange={() => { setCur(c.id); onChange && onChange(c.id); }} />
          <span className="c18-swatch__chip" style={{ background: c.hex }} /><span className="c18-sr">{c.label}{na ? ' (indisponível)' : ''}</span>
        </label>); })}</div>
    </fieldset>);
}
export function SizeSelector({ sizes, value, onChange, onGuide, error }: { sizes: { label: string; available: boolean; low?: boolean }[]; value?: string; onChange?: any; onGuide?: any; error?: string }) {
  const [cur, setCur] = useState(value); const sel = sizes.find(s => s.label === cur);
  return (
    <fieldset className={cx('c18-sizes', error && 'has-error')} aria-describedby={error ? 'c18-size-err' : undefined}>
      <div className="c18-sizes__top"><legend className="c18-field__label">Tamanho{cur ? ': ' + cur : ''}</legend>{onGuide && <button type="button" className="c18-link c18-link--subtle" onClick={onGuide}><Icon name="ruler" size={16} />Guia de medidas</button>}</div>
      <div className="c18-sizes__list">{sizes.map(s => (
        <label key={s.label} className={cx('c18-size', cur === s.label && 'is-selected', !s.available && 'is-na')}>
          <input type="radio" name="c18-size" value={s.label} checked={cur === s.label} disabled={!s.available} onChange={() => { setCur(s.label); onChange && onChange(s.label); }} />
          <span>{s.label}</span>{!s.available && <span className="c18-sr"> (esgotado)</span>}{s.low && s.available && <span className="c18-size__dot" aria-hidden="true" />}
        </label>))}</div>
      {sel?.low && <p className="c18-field__msg c18-field__msg--warning"><Icon name="clock" size={16} />Últimas unidades no tamanho {sel.label}</p>}
      {error && <p id="c18-size-err" className="c18-field__msg c18-field__msg--error"><Icon name="x-circle" size={16} />{error}</p>}
      {sizes.some(s => !s.available) && <button type="button" className="c18-link c18-link--subtle c18-sizes__notify">Não achou seu tamanho? Avise-me</button>}
    </fieldset>);
}
export function SizeGuide({ kind = 'tops' }: { kind?: 'tops' | 'bottoms' }) {
  const rows = kind === 'tops' ? [['P', '96–100', '70'], ['M', '100–106', '72'], ['G', '106–112', '74'], ['GG', '112–118', '76']] : [['38', '76–80', '96–100'], ['40', '80–84', '100–104'], ['42', '84–88', '104–108'], ['44', '88–92', '108–112']];
  const head = kind === 'tops' ? ['Tamanho', 'Tórax (cm)', 'Comprimento (cm)'] : ['Tamanho', 'Cintura (cm)', 'Quadril (cm)'];
  return (
    <div className="c18-sizeguide">
      <p className="c18-sizeguide__note"><Icon name="info" size={16} /> Medidas demonstrativas — a tabela oficial virá por marca/modelagem.</p>
      <table><caption className="c18-sr">Tabela de medidas</caption><thead><tr>{head.map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table>
      <div className="c18-sizeguide__how"><p className="c18-field__label">Como medir</p><ol><li>{kind === 'tops' ? 'Tórax: passe a fita na parte mais larga do peito.' : 'Cintura: meça na altura em que você usa a peça.'}</li><li>{kind === 'tops' ? 'Comprimento: do ombro até a barra.' : 'Quadril: na parte mais larga, com os pés juntos.'}</li><li>Entre dois tamanhos? Prefira o maior para caimento mais solto.</li></ol></div>
    </div>);
}
export function Availability({ status, detail }: { status: 'in' | 'low' | 'out' | 'store-only' | 'preorder'; detail?: string }) {
  const M: any = { in: ['check-circle', 'Em estoque', 'success'], low: ['clock', 'Últimas unidades', 'warning'], out: ['x-circle', 'Esgotado', 'neutral'], 'store-only': ['store', 'Disponível só nas lojas', 'info'], preorder: ['calendar', 'Pré-venda', 'info'] };
  const [ic, label, tone] = M[status];
  return <p className={cx('c18-avail', 'c18-avail--' + tone)}><Icon name={ic} size={16} /><strong>{label}</strong>{detail && <span> · {detail}</span>}</p>;
}
export function ReviewSummary({ value, count, dist, fit }: { value: number; count: number; dist: number[]; fit?: number }) {
  return (
    <div className="c18-revsum">
      <div className="c18-revsum__score"><span className="c18-revsum__big">{value.toFixed(1).replace('.', ',')}</span><Rating value={value} showValue={false} size="md" /><span className="c18-revsum__count">{count} avaliações</span></div>
      <ul className="c18-revsum__dist">{dist.map((d, i) => <li key={i}><span>{5 - i} estrelas</span><span className="c18-revsum__bar"><span style={{ width: (d / count) * 100 + '%' }} /></span><span>{d}</span></li>)}</ul>
      {fit != null && <div className="c18-revsum__fit"><p className="c18-field__label">Caimento</p><div className="c18-revsum__fitbar"><span style={{ left: fit + '%' }} aria-hidden="true" /></div><div className="c18-revsum__fitlbl"><span>Pequeno</span><span>Fiel ao tamanho</span><span>Grande</span></div></div>}
    </div>);
}
export function ReviewCard({ author, rating, date, title, text, photos = [], size, fit, verified, helpful = 0 }: { author: string; rating: number; date: string; title?: string; text: string; photos?: string[]; size?: string; fit?: string; verified?: boolean; helpful?: number }) {
  const [h, setH] = useState(helpful); const [voted, setVoted] = useState(false);
  return (
    <article className="c18-review">
      <header className="c18-review__head"><Rating value={rating} showValue={false} /><span className="c18-review__date">{date}</span></header>
      {title && <h4 className="c18-review__title">{title}</h4>}<p className="c18-review__text">{text}</p>
      {photos.length > 0 && <ul className="c18-review__photos">{photos.map((p, i) => <li key={i}><button type="button" aria-label={'Ampliar foto ' + (i + 1) + ' enviada por ' + author}><img src={p} alt="" /></button></li>)}</ul>}
      <footer className="c18-review__foot"><span className="c18-review__author">{author}{verified && <span className="c18-review__verified"><Icon name="check-circle" size={14} />Compra verificada</span>}</span>{(size || fit) && <span className="c18-review__meta">{size && 'Tamanho comprado: ' + size}{size && fit && ' · '}{fit && 'Caimento: ' + fit}</span>}
        <button type="button" className="c18-review__helpful" aria-pressed={voted} disabled={voted} onClick={() => { setH(h + 1); setVoted(true); }}>Útil ({h})</button></footer>
    </article>);
}
export interface FilterGroup { id: string; label: string; type: 'chips' | 'checkbox' | 'swatch' | 'price'; options: { value: string; label: string; count?: number; hex?: string }[] }
export function Filters({ groups, layout = 'sidebar', defaultSelected = {} }: { groups: FilterGroup[]; layout?: 'sidebar' | 'bar'; defaultSelected?: Record<string, string[]> }) {
  const [sel, setSel] = useState(defaultSelected as Record<string, string[]>);
  const tog = (g: string, v: string) => setSel((s: any) => { const a = s[g] || []; return { ...s, [g]: a.includes(v) ? a.filter((x: string) => x !== v) : [...a, v] }; });
  const applied = Object.entries(sel).flatMap(([g, vs]) => (vs as string[]).map(v => ({ g, v, label: groups.find(x => x.id === g)?.options.find(o => o.value === v)?.label || v })));
  return (
    <div className={cx('c18-filters', 'c18-filters--' + layout)}>
      {layout === 'bar' && <div className="c18-filters__bar"><Button variant="secondary" size="sm" iconStart="filter">Filtrar{applied.length ? ' (' + applied.length + ')' : ''}</Button><Button variant="secondary" size="sm" iconStart="sort">Ordenar</Button><span className="c18-filters__total">128 produtos (demo)</span></div>}
      {applied.length > 0 && <div className="c18-filters__applied" aria-label="Filtros aplicados">{applied.map(a => <Chip key={a.g + a.v} removable onRemove={() => tog(a.g, a.v)}>{a.label}</Chip>)}<button type="button" className="c18-link c18-link--subtle" onClick={() => setSel({})}>Limpar tudo</button></div>}
      {layout === 'sidebar' && groups.map(g => (
        <fieldset key={g.id} className="c18-filters__group"><legend className="c18-filters__legend">{g.label}</legend>
          {g.type === 'chips' && <div className="c18-filters__chips">{g.options.map(o => <Chip key={o.value} selected={(sel[g.id] || []).includes(o.value)} onToggle={() => tog(g.id, o.value)}>{o.label}</Chip>)}</div>}
          {g.type === 'checkbox' && g.options.map(o => <Checkbox key={o.value} label={<>{o.label} <span className="c18-filters__count">({o.count})</span></>} checked={(sel[g.id] || []).includes(o.value)} onChange={() => tog(g.id, o.value)} />)}
          {g.type === 'swatch' && <div className="c18-filters__swatches">{g.options.map(o => <button key={o.value} type="button" aria-pressed={(sel[g.id] || []).includes(o.value)} className={cx('c18-filters__sw', (sel[g.id] || []).includes(o.value) && 'is-selected')} onClick={() => tog(g.id, o.value)}><span style={{ background: o.hex }} />{o.label}</button>)}</div>}
          {g.type === 'price' && <div className="c18-filters__chips">{g.options.map(o => <Chip key={o.value} selected={(sel[g.id] || []).includes(o.value)} onToggle={() => tog(g.id, o.value)}>{o.label}</Chip>)}</div>}
        </fieldset>))}
    </div>);
}
export const sortOptions = [{ value: 'relevance', label: 'Mais relevantes' }, { value: 'new', label: 'Lançamentos' }, { value: 'best', label: 'Mais vendidos' }, { value: 'price-asc', label: 'Menor preço' }, { value: 'price-desc', label: 'Maior preço' }, { value: 'discount', label: 'Maior desconto' }, { value: 'rating', label: 'Melhor avaliados' }];
export function SortSelect({ value = 'relevance', onChange }: { value?: string; onChange?: any }) { return <div className="c18-sort"><Select label="Ordenar por" options={sortOptions} defaultValue={value} onChange={onChange} /></div>; }
export function ProductShelf({ title, subtitle, products, variant = 'default', cta = 'Ver tudo', density = 'default' }: { title: string; subtitle?: string; products: Product[]; variant?: 'default' | 'launches' | 'bestsellers'; cta?: string; density?: 'compact' | 'default' }) {
  const ref = useRef(null); const id = useId();
  const go = (d: number) => { const el: any = ref.current; el && el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); };
  return (
    <section className={cx('c18-shelf', 'c18-shelf--' + variant)} aria-labelledby={id}>
      <header className="c18-shelf__head"><div>{variant === 'launches' && <p className="c18-shelf__kicker">Acabou de chegar</p>}<h2 id={id} className="c18-shelf__title">{title}</h2>{subtitle && <p className="c18-shelf__sub">{subtitle}</p>}</div>
        <div className="c18-shelf__ctrl"><a href="#" className="c18-link c18-link--cta">{cta}<Icon name="arrow-right" size={16} /></a><IconButton icon="chevron-left" label="Rolar para a esquerda" variant="outline" onClick={() => go(-1)} /><IconButton icon="chevron-right" label="Rolar para a direita" variant="outline" onClick={() => go(1)} /></div></header>
      <ul ref={ref} className="c18-shelf__track">{products.map((p, i) => <li key={p.id}><ProductCard product={variant === 'launches' ? { ...p, badges: ['Lançamento'] } : p} density={density} rank={variant === 'bestsellers' ? i + 1 : undefined} /></li>)}</ul>
    </section>);
}
export function Countdown({ ends, label = 'Termina em', variant = 'bar', title }: { ends: number | string; label?: string; variant?: 'bar' | 'inline' | 'card'; title?: string }) {
  const t = typeof ends === 'string' ? Date.parse(ends) : ends; const [now, setNow] = useState(Date.now());
  useEffect(() => { const x = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(x); }, []);
  const s = Math.max(0, Math.floor((t - now) / 1000)); const parts = [[Math.floor(s / 86400), 'dias'], [Math.floor(s / 3600) % 24, 'horas'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 'seg']];
  const ended = s === 0;
  return (
    <div className={cx('c18-countdown', 'c18-countdown--' + variant, ended && 'is-ended')} role="timer" aria-label={ended ? 'Campanha encerrada' : label + ' ' + parts.map(p => p[0] + ' ' + p[1]).join(', ')}>
      {title && <span className="c18-countdown__title">{title}</span>}
      {ended ? <span className="c18-countdown__label">Campanha encerrada</span> : <><span className="c18-countdown__label">{label}</span>
        <span className="c18-countdown__units" aria-hidden="true">{parts.map(([v, u]) => <span key={u as string} className="c18-countdown__unit"><strong>{String(v).padStart(2, '0')}</strong><small>{u}</small></span>)}</span></>}
    </div>);
}
export function Coupon({ code, title, rule, state = 'available', expires }: { code: string; title: string; rule?: string; state?: 'available' | 'applied' | 'expired' | 'locked'; expires?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className={cx('c18-coupon', 'c18-coupon--' + state)}>
      <div className="c18-coupon__main"><Icon name="tag" size={20} /><div><p className="c18-coupon__title">{title}</p>{rule && <p className="c18-coupon__rule">{rule}</p>}{expires && <p className="c18-coupon__exp">{state === 'expired' ? 'Expirou em ' : 'Válido até '}{expires}</p>}</div></div>
      <div className="c18-coupon__code"><span className="c18-coupon__codetxt">{code}</span>
        {state === 'available' && <button type="button" className="c18-coupon__copy" onClick={() => { try { navigator.clipboard.writeText(code); } catch (e) { } setCopied(true); setTimeout(() => setCopied(false), 2000); }}>{copied ? 'Copiado' : 'Copiar'}</button>}
        {state === 'applied' && <span className="c18-coupon__state"><Icon name="check" size={14} />Aplicado</span>}
        {state === 'expired' && <span className="c18-coupon__state">Expirado</span>}
        {state === 'locked' && <span className="c18-coupon__state"><Icon name="lock" size={14} />Clube C18</span>}
      </div>
      <span className="c18-sr" aria-live="polite">{copied ? 'Código copiado' : ''}</span>
    </div>);
}
export function DiscountSummary({ lines, saved, title = 'Seus descontos' }: { lines: { label: string; value: number; kind?: 'product' | 'look' | 'coupon' | 'pix' | 'shipping' }[]; saved?: number; title?: string }) {
  const total = saved ?? lines.reduce((a, l) => a + l.value, 0);
  return (
    <div className="c18-discounts"><p className="c18-discounts__title">{title}</p>
      <ul>{lines.map((l, i) => <li key={i}><span><Icon name={l.kind === 'coupon' ? 'tag' : l.kind === 'pix' ? 'qr' : l.kind === 'shipping' ? 'truck' : l.kind === 'look' ? 'layers' : 'percent'} size={16} />{l.label}</span><span>- {brl(l.value)}</span></li>)}</ul>
      <p className="c18-discounts__total"><span>Você economiza</span><strong>{brl(total)}</strong></p>
    </div>);
}
