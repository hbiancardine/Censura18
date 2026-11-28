declare const React: any;
import { Icon } from './icons';
import { cx, brl, Badge, Button, Signature } from './core';
import type { Look } from './look';
import { LookCard } from './look';
const { useState } = React;

export const demoTiers = [{ id: 'base', label: 'C18', min: 0 }, { id: 'plus', label: 'C18 Plus', min: 1000 }, { id: 'pro', label: 'C18 Pro', min: 3000 }];
export function LoyaltyCard({ name, points, tier = 'base', memberSince = '2026', layout = 'card' }: { name: string; points: number; tier?: string; memberSince?: string; layout?: 'card' | 'compact' }) {
  const i = demoTiers.findIndex(t => t.id === tier); const next = demoTiers[i + 1];
  const pct = next ? Math.min(100, ((points - demoTiers[i].min) / (next.min - demoTiers[i].min)) * 100) : 100;
  return (
    <section className={cx('c18-loyalty', 'c18-loyalty--' + layout)} aria-label="Clube C18">
      <div className="c18-loyalty__top"><span className="c18-loyalty__club">Clube C18</span><Badge tone="outline">Proposta · demo</Badge></div>
      <p className="c18-loyalty__name">{name}</p>
      <p className="c18-loyalty__tier">Status <strong>{demoTiers[i].label}</strong> · desde {memberSince}</p>
      <p className="c18-loyalty__points"><strong>{points.toLocaleString('pt-BR')}</strong> pontos</p>
      {next && <div className="c18-loyalty__progress"><div className="c18-loyalty__bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)} aria-label={'Progresso até ' + next.label}><span style={{ width: pct + '%' }} /></div>
        <p className="c18-loyalty__next">Faltam {(next.min - points).toLocaleString('pt-BR')} pontos para {next.label}</p></div>}
      {layout === 'card' && <div className="c18-loyalty__sig"><Signature tone="negative" size="sm" /></div>}
    </section>);
}
export function LoyaltyBenefits({ tier = 'base', benefits }: { tier?: string; benefits: { label: string; tier: string; icon?: string }[] }) {
  const rank = (t: string) => demoTiers.findIndex(x => x.id === t); const me = rank(tier);
  return (
    <ul className="c18-benefitlist">{benefits.map(b => { const locked = rank(b.tier) > me; return (
      <li key={b.label} className={cx(locked && 'is-locked')}><span className="c18-benefitlist__icon"><Icon name={locked ? 'lock' : (b.icon || 'gift')} size={18} /></span>
        <span><span className="c18-benefitlist__label">{b.label}</span><span className="c18-benefitlist__tier">{locked ? 'Libera no ' + demoTiers[rank(b.tier)].label : 'Ativo para você'}</span></span></li>); })}</ul>);
}
export function PointsHistory({ entries }: { entries: { date: string; label: string; points: number; status?: 'ok' | 'pending' | 'expired' }[] }) {
  return (
    <table className="c18-history"><caption className="c18-sr">Histórico de pontos</caption>
      <thead><tr><th scope="col">Data</th><th scope="col">Movimento</th><th scope="col" className="is-num">Pontos</th></tr></thead>
      <tbody>{entries.map((e, i) => <tr key={i} className={'is-' + (e.status || 'ok')}><td>{e.date}</td><td>{e.label}{e.status === 'pending' && <Badge tone="warning">Pendente</Badge>}{e.status === 'expired' && <Badge tone="neutral">Expirado</Badge>}</td><td className={cx('is-num', e.points > 0 ? 'is-plus' : 'is-minus')}>{e.points > 0 ? '+' : '−'}{Math.abs(e.points)}</td></tr>)}</tbody>
    </table>);
}
export function EarlyAccess({ title, date, image, locked = false }: { title: string; date: string; image: string; locked?: boolean }) {
  return (
    <article className="c18-early">
      <img src={image} alt="" /><div className="c18-early__body"><span className="c18-early__kicker"><Icon name="clock" size={14} />Acesso antecipado</span>
        <h3 className="c18-early__title">{title}</h3><p className="c18-early__date">{locked ? 'Para membros do Clube C18 · ' : 'Liberado para você · '}{date}</p>
        <Button variant={locked ? 'inverse' : 'promo'} size="sm" iconStart={locked ? 'lock' : 'arrow-right'}>{locked ? 'Entrar no Clube' : 'Comprar antes'}</Button></div>
    </article>);
}
export function SavedLooks({ looks }: { looks: Look[] }) {
  if (!looks.length) return <p className="c18-empty__text">Você ainda não salvou nenhum look.</p>;
  return <ul className="c18-savedlooks">{looks.map(l => <li key={l.id}><LookCard look={l} size="sm" /></li>)}</ul>;
}
export function CommunityCard({ creator, handle, role = 'Criador C18 Community', image, quote, look }: { creator: string; handle?: string; role?: string; image: string; quote: string; look?: { title: string; pieces: number; total: number } }) {
  return (
    <article className="c18-community">
      <div className="c18-community__media"><img src={image} alt={'Foto de ' + creator + ' usando o look'} /><span className="c18-community__tag">C18 Community</span></div>
      <div className="c18-community__body"><p className="c18-community__creator">{creator}{handle && <span> {handle}</span>}</p><p className="c18-community__role">{role}</p>
        <blockquote className="c18-community__quote">“{quote}”</blockquote>
        {look && <a href="#" className="c18-community__look"><Icon name="layers" size={16} /><span>{look.title} · {look.pieces} peças · {brl(look.total)}</span><Icon name="arrow-right" size={16} /></a>}
        <p className="c18-community__disc">Conteúdo de parceria — sinalizar #publi quando houver relação comercial.</p></div>
    </article>);
}
export function ExchangeCard({ status = 'open', product, reason }: { status?: 'open' | 'approved' | 'in-store' | 'done'; product: { name: string; image: string }; reason?: string }) {
  const M: any = { open: ['Solicitação enviada', 'info'], approved: ['Troca aprovada — envie ou leve à loja', 'success'], 'in-store': ['Troca na loja', 'info'], done: ['Troca concluída', 'success'] };
  return (
    <article className="c18-exchange"><img src={product.image} alt="" /><div><Badge tone={M[status][1]} icon="refresh">{M[status][0]}</Badge><p className="c18-stl__name">{product.name}</p>{reason && <p className="c18-reserve__meta">Motivo: {reason}</p>}
      <p className="c18-reserve__meta">Troque em qualquer loja física ou pelos Correios. Política oficial de trocas a confirmar.</p></div></article>);
}
