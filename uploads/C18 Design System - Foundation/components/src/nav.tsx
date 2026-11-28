declare const React: any;
import { Icon } from './icons';
import { cx, Signature, IconButton, Button } from './core';
import { SearchField } from './forms';
const { useState, useEffect, useId } = React;

export function BenefitsBar({ items, interval = 5000 }: { items: { icon?: string; text: string; href?: string }[]; interval?: number }) {
  const [i, setI] = useState(0); const [paused, setPaused] = useState(false);
  useEffect(() => { const rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches; if (paused || rm || items.length < 2) return; const t = setInterval(() => setI((x: number) => (x + 1) % items.length), interval); return () => clearInterval(t); }, [paused, items.length]);
  return (
    <aside className="c18-benefits" aria-label="Benefícios" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <ul className="c18-benefits__all">{items.map((it, k) => <li key={k}>{it.icon && <Icon name={it.icon} size={16} />}{it.href ? <a href={it.href}>{it.text}</a> : it.text}</li>)}</ul>
      <div className="c18-benefits__one" aria-live="off">
        {items[i].icon && <Icon name={items[i].icon} size={16} />}<span>{items[i].text}</span>
        {items.length > 1 && <button type="button" className="c18-benefits__pause" aria-label={paused ? 'Retomar rotação' : 'Pausar rotação'} onClick={() => setPaused(!paused)}>{paused ? '▶' : 'II'}</button>}
      </div>
    </aside>);
}
export interface MenuCategory { id: string; label: string; highlight?: boolean; columns?: { title: string; links: string[] }[]; feature?: { title: string; image?: string; cta: string } }
export function MegaMenu({ category, inline }: { category: MenuCategory; inline?: boolean }) {
  if (!category.columns) return null;
  return (
    <div className={cx('c18-mega', inline && 'is-inline')} role="region" aria-label={'Menu ' + category.label}>
      <div className="c18-mega__cols">
        {category.columns.map(c => <div key={c.title} className="c18-mega__col"><p className="c18-mega__title">{c.title}</p><ul>{c.links.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul></div>)}
        <a href="#" className="c18-mega__all">Ver tudo em {category.label}<Icon name="arrow-right" size={16} /></a>
      </div>
      {category.feature && <a href="#" className="c18-mega__feature">{category.feature.image && <img src={category.feature.image} alt="" />}<span className="c18-mega__ftitle">{category.feature.title}</span><span className="c18-link c18-link--cta">{category.feature.cta}<Icon name="arrow-right" size={16} /></span></a>}
    </div>);
}
export function Header({ categories, layout = 'desktop', bagCount = 0, favCount = 0, loggedIn = false, userName, suggestions = [], defaultOpen, defaultMenu }: { categories: MenuCategory[]; layout?: 'desktop' | 'mobile'; bagCount?: number; favCount?: number; loggedIn?: boolean; userName?: string; suggestions?: any[]; defaultOpen?: string; defaultMenu?: boolean }) {
  const [open, setOpen] = useState(defaultOpen || null); const [menu, setMenu] = useState(!!defaultMenu); const [search, setSearch] = useState(false);
  if (layout === 'mobile') return (
    <header className="c18-header c18-header--mobile">
      <div className="c18-header__row">
        <IconButton icon="menu" label="Abrir menu" onClick={() => setMenu(!menu)} aria-expanded={menu} />
        <a href="#" className="c18-header__brand" aria-label="Censura 18 — página inicial"><Signature size="sm" /></a>
        <div className="c18-header__actions"><IconButton icon="search" label="Buscar" onClick={() => setSearch(!search)} aria-expanded={search} /><IconButton icon="bag" label={'Sacola, ' + bagCount + ' itens'} badge={bagCount} /></div>
      </div>
      {search && <div className="c18-header__search"><SearchField suggestions={suggestions} recent={['bermuda', 'vans']} /></div>}
      {menu && <nav className="c18-header__mnav" aria-label="Categorias"><ul>{categories.map(c => <li key={c.id}><a href="#" className={cx(c.highlight && 'is-highlight')}>{c.label}<Icon name="chevron-right" size={18} /></a></li>)}</ul></nav>}
    </header>);
  const cur = categories.find(c => c.id === open);
  return (
    <header className="c18-header c18-header--desktop" onMouseLeave={() => setOpen(null)}>
      <div className="c18-header__row">
        <a href="#" className="c18-header__brand" aria-label="Censura 18 — página inicial"><Signature /></a>
        <div className="c18-header__search c18-header__search--inline"><SearchField suggestions={suggestions} recent={['bermuda', 'vans']} /></div>
        <div className="c18-header__actions">
          <a href="#" className="c18-header__account"><Icon name="user" size={22} /><span>{loggedIn ? <>Olá, {userName}<small>Minha conta</small></> : <>Entrar<small>ou cadastrar</small></>}</span></a>
          <IconButton icon="heart" label={'Favoritos, ' + favCount} badge={favCount} />
          <IconButton icon="bag" label={'Sacola, ' + bagCount + ' itens'} badge={bagCount} />
        </div>
      </div>
      <nav aria-label="Categorias" className="c18-header__nav"><ul>
        {categories.map(c => <li key={c.id}><button type="button" className={cx('c18-header__cat', c.highlight && 'is-highlight', open === c.id && 'is-open')} aria-expanded={c.columns ? open === c.id : undefined}
          onMouseEnter={() => setOpen(c.columns ? c.id : null)} onClick={() => setOpen(open === c.id ? null : c.id)} onKeyDown={(e: any) => e.key === 'Escape' && setOpen(null)}>{c.label}{c.columns && <Icon name="chevron-down" size={14} />}</button></li>)}
      </ul></nav>
      {cur && <MegaMenu category={cur} />}
    </header>);
}
export function CategoryNav({ items, active, variant = 'chips' }: { items: { id: string; label: string; image?: string }[]; active?: string; variant?: 'chips' | 'images' }) {
  const [cur, setCur] = useState(active || items[0]?.id);
  return (
    <nav aria-label="Navegar por categoria" className={cx('c18-catnav', 'c18-catnav--' + variant)}><ul>
      {items.map(it => <li key={it.id}><a href="#" aria-current={cur === it.id ? 'true' : undefined} className={cx(cur === it.id && 'is-active')} onClick={(e: any) => { e.preventDefault(); setCur(it.id); }}>
        {variant === 'images' && <span className="c18-catnav__img">{it.image ? <img src={it.image} alt="" /> : null}</span>}<span>{it.label}</span></a></li>)}
    </ul></nav>);
}
export function SearchOverlay({ suggestions, trending = [], recent = [], open: o = true, onClose }: { suggestions: any[]; trending?: string[]; recent?: string[]; open?: boolean; onClose?: any }) {
  if (!o) return null;
  return (
    <div className="c18-searchx" role="dialog" aria-label="Buscar">
      <div className="c18-searchx__bar"><SearchField size="lg" suggestions={suggestions} recent={recent} /><Button variant="tertiary" onClick={onClose}>Cancelar</Button></div>
      <div className="c18-searchx__groups">
        {recent.length > 0 && <div><p className="c18-mega__title">Buscas recentes</p><ul className="c18-searchx__terms">{recent.map(r => <li key={r}><a href="#"><Icon name="clock" size={16} />{r}</a></li>)}</ul></div>}
        {trending.length > 0 && <div><p className="c18-mega__title">Em alta</p><ul className="c18-searchx__terms c18-searchx__terms--chips">{trending.map(r => <li key={r}><a href="#">{r}</a></li>)}</ul></div>}
      </div>
    </div>);
}
export function BottomNav({ active = 'home', bagCount = 0 }: { active?: string; bagCount?: number }) {
  const items = [{ id: 'home', icon: 'home', label: 'Início' }, { id: 'cats', icon: 'grid', label: 'Categorias' }, { id: 'looks', icon: 'layers', label: 'Looks' }, { id: 'fav', icon: 'heart', label: 'Favoritos' }, { id: 'bag', icon: 'bag', label: 'Sacola', badge: bagCount }];
  const [cur, setCur] = useState(active);
  return (
    <nav className="c18-bottomnav" aria-label="Navegação principal"><ul>
      {items.map(it => <li key={it.id}><a href="#" aria-current={cur === it.id ? 'page' : undefined} className={cx(cur === it.id && 'is-active')} onClick={(e: any) => { e.preventDefault(); setCur(it.id); }}>
        <span className="c18-bottomnav__icon"><Icon name={it.icon} size={22} />{it.badge ? <span className="c18-iconbtn__badge">{it.badge}</span> : null}</span><span>{it.label}</span></a></li>)}
    </ul></nav>);
}
export function AccountMenu({ name, points, open: o = true }: { name?: string; points?: number; open?: boolean }) {
  if (!o) return null;
  const links = [{ i: 'package', l: 'Meus pedidos' }, { i: 'store', l: 'Reservas e retiradas' }, { i: 'heart', l: 'Favoritos e looks salvos' }, { i: 'gift', l: 'Clube C18' }, { i: 'pin', l: 'Endereços' }, { i: 'user', l: 'Dados pessoais' }];
  return (
    <div className="c18-account" role="menu" aria-label="Minha conta">
      {name ? <div className="c18-account__head"><p className="c18-account__hello">Olá, {name}</p>{points != null && <p className="c18-account__pts">{points} pontos no Clube C18 <span className="c18-badge c18-badge--outline">demo</span></p>}</div>
        : <div className="c18-account__head"><Button fullWidth>Entrar</Button><Button variant="tertiary" fullWidth>Criar conta</Button></div>}
      <ul>{links.map(x => <li key={x.l} role="none"><a role="menuitem" href="#"><Icon name={x.i} size={18} />{x.l}</a></li>)}</ul>
      {name && <a role="menuitem" href="#" className="c18-account__out">Sair</a>}
    </div>);
}
export function Footer({ columns, stores = [] }: { columns: { title: string; links: string[] }[]; stores?: string[] }) {
  const [open, setOpen] = useState(null as any);
  return (
    <footer className="c18-footer">
      <div className="c18-footer__top">
        <div className="c18-footer__brand"><Signature tone="negative" size="lg" /><p>Seu estilo. Suas regras.</p><p className="c18-footer__muted">Conceito de comunicação provisório.</p></div>
        <div className="c18-footer__news"><p className="c18-footer__title">Receba lançamentos e acesso antecipado</p>
          <form className="c18-footer__form" onSubmit={(e: any) => e.preventDefault()}><label htmlFor="c18-news" className="c18-sr">E-mail</label><input id="c18-news" type="email" placeholder="seu@email.com" autoComplete="email" /><button type="submit" className="c18-btn c18-btn--inverse c18-btn--md">Cadastrar</button></form>
          <p className="c18-footer__muted">Ao cadastrar, você concorda com a Política de Privacidade.</p></div>
      </div>
      <div className="c18-footer__cols">
        {columns.map((c, i) => <div key={c.title} className={cx('c18-footer__col', open === i && 'is-open')}>
          <h2 className="c18-footer__title"><button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>{c.title}<Icon name="chevron-down" size={16} /></button><span>{c.title}</span></h2>
          <ul>{c.links.map(l => <li key={l}><a href="#">{l}</a></li>)}</ul></div>)}
        {stores.length > 0 && <div className="c18-footer__col is-static"><h2 className="c18-footer__title"><span>Lojas físicas</span></h2><ul>{stores.map(s => <li key={s}><a href="#"><Icon name="pin" size={14} /> {s}</a></li>)}</ul></div>}
      </div>
      <div className="c18-footer__base"><span>Formas de pagamento: cartão de crédito · Pix · (demonstrativo)</span><span>© Censura 18 — dados institucionais (CNPJ, endereço) a confirmar</span></div>
    </footer>);
}
