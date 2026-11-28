declare const React: any;
import { Icon } from './icons';
import { cx, brl, Badge, Button, IconButton, Tabs } from './core';
import { TextField, QuantityStepper, RadioGroup, Select, Checkbox } from './forms';
import { installmentsFor, commerceRules } from './commerce';
import { demoShipping } from './omni';
import type { Product } from './data';
const { useState, useEffect } = React;

export function CartItem({ product: p, size, color, qty = 1, onRemove, compact, inLook, error }: { product: Product; size?: string; color?: string; qty?: number; onRemove?: any; compact?: boolean; inLook?: boolean; error?: string }) {
  const [q, setQ] = useState(qty);
  return (
    <article className={cx('c18-cartitem', compact && 'is-compact', inLook && 'is-inlook', error && 'has-error')}>
      <img src={p.image} alt="" className="c18-cartitem__img" />
      <div className="c18-cartitem__info">
        <p className="c18-pcard__brand">{p.brand}</p><h4 className="c18-cartitem__name"><a href="#">{p.name}</a></h4>
        <p className="c18-cartitem__var">{[size && 'Tamanho ' + size, color && 'Cor ' + color].filter(Boolean).join(' · ')}</p>
        {p.stock === 'low' && !error && <p className="c18-field__msg c18-field__msg--warning"><Icon name="clock" size={14} />Últimas unidades</p>}
        {error && <p className="c18-field__msg c18-field__msg--error"><Icon name="x-circle" size={14} />{error}</p>}
        <div className="c18-cartitem__row">{!inLook && <QuantityStepper size="sm" value={q} onChange={setQ} max={5} />}{inLook && <span className="c18-cartitem__qty">Qtd. 1</span>}
          <span className="c18-cartitem__price">{p.listPrice && <s>{brl(p.listPrice * q)}</s>}<strong>{brl(p.price * q)}</strong></span></div>
      </div>
      <IconButton icon="trash" size="sm" label={'Remover ' + p.name} onClick={onRemove} />
    </article>);
}
export function CartLookGroup({ title, items, discount, onRemoveLook }: { title: string; items: { product: Product; size: string }[]; discount: number; onRemoveLook?: any }) {
  const sub = items.reduce((a, i) => a + i.product.price, 0);
  return (
    <section className="c18-lookgroup" aria-label={'Look ' + title}>
      <header className="c18-lookgroup__head"><span className="c18-lookgroup__tag"><Icon name="layers" size={14} />Look</span><h4>{title}</h4><button type="button" className="c18-link c18-link--subtle" onClick={onRemoveLook}>Remover look</button></header>
      {items.map(i => <CartItem key={i.product.id} product={i.product} size={i.size} inLook />)}
      <footer className="c18-lookgroup__foot"><span>Desconto do look (demonstrativo)</span><span>- {brl(discount)}</span></footer>
      <p className="c18-lookgroup__note">Removendo uma peça, o desconto do look é recalculado.</p>
    </section>);
}
export function CouponInput({ validCodes = ['C18DEMO'] }: { validCodes?: string[] }) {
  const [open, setOpen] = useState(false); const [v, setV] = useState(''); const [st, setSt] = useState('idle'); const [applied, setApplied] = useState(null as any);
  const apply = () => { if (!v.trim()) { setSt('empty'); return; } setSt('loading'); setTimeout(() => { if (validCodes.includes(v.trim().toUpperCase())) { setApplied(v.trim().toUpperCase()); setSt('ok'); } else setSt('invalid'); }, 600); };
  if (applied) return <div className="c18-couponin is-applied"><span><Icon name="tag" size={16} />Cupom <strong>{applied}</strong> aplicado</span><button type="button" className="c18-link c18-link--subtle" onClick={() => { setApplied(null); setV(''); setSt('idle'); }}>Remover</button></div>;
  return (
    <div className="c18-couponin">
      <button type="button" className="c18-couponin__toggle" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name="tag" size={16} />Tem um cupom?<Icon name={open ? 'chevron-up' : 'chevron-down'} size={16} /></button>
      {open && <TextField label="Código do cupom" value={v} onChange={(x: string) => { setV(x.toUpperCase()); setSt('idle'); }} loading={st === 'loading'} action={{ label: 'Aplicar', onClick: apply }}
        error={st === 'invalid' ? 'Cupom inválido ou expirado. Confira o código.' : st === 'empty' ? 'Digite o código do cupom' : undefined} hint="Teste com C18DEMO (demonstrativo)." />}
    </div>);
}
export function OrderSummary({ subtotal, discounts = [], shipping, pixPercent = commerceRules.pixPercent, cta = 'Continuar', sticky, items }: { subtotal: number; discounts?: { label: string; value: number }[]; shipping?: number | null; pixPercent?: number; cta?: string; sticky?: boolean; items?: number }) {
  const dsum = discounts.reduce((a, d) => a + d.value, 0); const total = subtotal - dsum + (shipping || 0); const inst = installmentsFor(total);
  return (
    <aside className={cx('c18-summary', sticky && 'is-sticky')} aria-label="Resumo do pedido">
      <h3 className="c18-summary__title">Resumo do pedido</h3>
      <dl>
        <div><dt>Subtotal{items ? ' (' + items + ' itens)' : ''}</dt><dd>{brl(subtotal)}</dd></div>
        {discounts.map((d, i) => <div key={i} className="c18-summary__disc"><dt>{d.label}</dt><dd>- {brl(d.value)}</dd></div>)}
        <div><dt>Frete</dt><dd>{shipping == null ? <span className="c18-summary__muted">Calcule no próximo passo</span> : shipping === 0 ? 'Grátis' : brl(shipping)}</dd></div>
        <div className="c18-summary__total"><dt>Total</dt><dd>{brl(total)}</dd></div>
      </dl>
      <p className="c18-summary__pay">ou <strong>{brl(total * (1 - pixPercent / 100))}</strong> no Pix · em até {inst.n}x de {brl(inst.value)} sem juros</p>
      <Button fullWidth size="lg">{cta}</Button>
      <p className="c18-summary__secure"><Icon name="lock" size={14} />Ambiente de demonstração · nenhum pagamento real</p>
    </aside>);
}
export function CheckoutStepper({ current = 1, steps = ['Identificação', 'Entrega', 'Pagamento', 'Revisão'] }: { current?: number; steps?: string[] }) {
  return (
    <nav aria-label="Etapas da compra" className="c18-cstepper"><ol>
      {steps.map((s, i) => { const st = i < current ? 'done' : i === current ? 'current' : 'next'; return (
        <li key={s} className={'is-' + st} aria-current={st === 'current' ? 'step' : undefined}><span className="c18-cstepper__n">{st === 'done' ? <Icon name="check" size={14} /> : i + 1}</span><span className="c18-cstepper__l">{s}<span className="c18-sr">{st === 'done' ? ' (concluída)' : st === 'next' ? ' (próxima)' : ' (atual)'}</span></span></li>); })}
    </ol><p className="c18-cstepper__mobile">Etapa {current + 1} de {steps.length}: <strong>{steps[current]}</strong></p></nav>);
}
export function AuthPanel({ defaultTab = 'login' }: { defaultTab?: 'login' | 'signup' | 'guest' }) {
  return (
    <div className="c18-auth">
      <Tabs variant="segmented" defaultValue={defaultTab} tabs={[
        { id: 'login', label: 'Entrar', content: <form className="c18-form" onSubmit={(e: any) => e.preventDefault()}><TextField label="E-mail ou CPF" autoComplete="username" /><TextField label="Senha" type="password" autoComplete="current-password" /><a href="#" className="c18-link c18-link--subtle">Esqueci minha senha</a><Button fullWidth type="submit">Entrar</Button><Button fullWidth variant="secondary" iconStart="mail">Receber código por e-mail</Button></form> },
        { id: 'signup', label: 'Criar conta', content: <form className="c18-form" onSubmit={(e: any) => e.preventDefault()}><TextField label="Nome completo" autoComplete="name" /><TextField label="CPF" mask="cpf" hint="Usamos para emitir a nota fiscal." /><TextField label="Celular" mask="phone" autoComplete="tel" /><TextField label="E-mail" type="email" autoComplete="email" /><TextField label="Crie uma senha" type="password" hint="Mínimo de 8 caracteres, com letras e números." autoComplete="new-password" /><Checkbox label="Quero receber novidades e ofertas do Clube C18" /><Button fullWidth type="submit">Criar conta</Button></form> },
        { id: 'guest', label: 'Sem cadastro', content: <form className="c18-form" onSubmit={(e: any) => e.preventDefault()}><p className="c18-auth__note">Compre sem criar conta. Você acompanha o pedido pelo e-mail.</p><TextField label="E-mail" type="email" autoComplete="email" /><TextField label="CPF" mask="cpf" /><Button fullWidth type="submit">Continuar como visitante</Button></form> },
      ]} />
    </div>);
}
export function AddressCard({ name, lines, selected, onSelect, label, error }: { name: string; lines: string[]; selected?: boolean; onSelect?: any; label?: string; error?: string }) {
  return (
    <div className={cx('c18-address', selected && 'is-selected', error && 'has-error')}>
      <label className="c18-address__main"><input type="radio" name="c18-address" checked={!!selected} onChange={onSelect} /><span className="c18-radio__dot" aria-hidden="true" />
        <span><span className="c18-address__name">{name}{label && <Badge tone="outline">{label}</Badge>}</span>{lines.map(l => <span key={l} className="c18-address__line">{l}</span>)}</span></label>
      {error && <p className="c18-field__msg c18-field__msg--error"><Icon name="x-circle" size={14} />{error}</p>}
      <div className="c18-address__actions"><button type="button" className="c18-link c18-link--subtle">Editar</button></div>
    </div>);
}
export function DeliveryMethod({ options = demoShipping, defaultValue = 'std' }: { options?: any[]; defaultValue?: string }) {
  const I: any = { standard: 'truck', express: 'bolt', pickup: 'store' };
  return <RadioGroup label="Forma de entrega" layout="cards" defaultValue={defaultValue} options={options.map(o => ({ value: o.id, label: <><Icon name={I[o.kind]} size={18} /> {o.label}</>, description: o.eta + (o.note ? ' · ' + o.note : ''), aside: o.price === 0 ? 'Grátis' : brl(o.price) }))} />;
}
export function CardForm({ total = 499.7 }: { total?: number }) {
  const max = installmentsFor(total).n;
  return (
    <div className="c18-form c18-cardform">
      <p className="c18-cardform__warn"><Icon name="info" size={16} />Formulário demonstrativo — não digite dados reais.</p>
      <TextField label="Número do cartão" mask="card" autoComplete="off" placeholder="0000 0000 0000 0000" iconStart="card" />
      <TextField label="Nome impresso no cartão" autoComplete="off" />
      <div className="c18-form__row"><TextField label="Validade" mask="expiry" placeholder="MM/AA" autoComplete="off" /><TextField label="CVV" inputMode="numeric" autoComplete="off" hint="3 ou 4 dígitos no verso" /></div>
      <Select label="Parcelamento" defaultValue="1" options={Array.from({ length: max }).map((_, i) => ({ value: String(i + 1), label: (i + 1) + 'x de ' + brl(total / (i + 1)) + ' sem juros' + (i === 0 ? ' (à vista)' : '') }))} hint={'Parcela mínima de ' + brl(commerceRules.minInstallment) + ' (regra demonstrativa).'} />
    </div>);
}
export function PixPanel({ total = 474.72, expiresIn = 1800 }: { total?: number; expiresIn?: number }) {
  const [s, setS] = useState(expiresIn); const [copied, setCopied] = useState(false);
  useEffect(() => { const t = setInterval(() => setS((x: number) => Math.max(0, x - 1)), 1000); return () => clearInterval(t); }, []);
  const code = '00020126-DEMO-C18-PIX-NAO-PAGAVEL-0000';
  return (
    <div className="c18-pix">
      <div className="c18-pix__qr" role="img" aria-label="QR Code demonstrativo (não pagável)"><Icon name="qr" size={72} /><span>DEMO</span></div>
      <div className="c18-pix__info"><p className="c18-pix__total">{brl(total)}</p><p className="c18-pix__exp"><Icon name="clock" size={14} />Expira em {String(Math.floor(s / 60)).padStart(2, '0')}:{String(s % 60).padStart(2, '0')}</p>
        <ol className="c18-pix__steps"><li>Abra o app do seu banco e escolha pagar com Pix.</li><li>Escaneie o QR Code ou cole o código.</li><li>A confirmação aparece aqui em instantes.</li></ol>
        <div className="c18-pix__code"><code>{code}</code><Button size="sm" variant="secondary" onClick={() => { try { navigator.clipboard.writeText(code); } catch (e) { } setCopied(true); }}>{copied ? 'Copiado' : 'Copiar código'}</Button></div></div>
    </div>);
}
export function PaymentMethod({ total = 499.7, defaultValue = 'card' }: { total?: number; defaultValue?: string }) {
  const [m, setM] = useState(defaultValue); const pix = total * (1 - commerceRules.pixPercent / 100); const inst = installmentsFor(total);
  return (
    <div className="c18-payment">
      <RadioGroup label="Forma de pagamento" layout="cards" value={m} onChange={setM} options={[
        { value: 'card', label: <><Icon name="card" size={18} /> Cartão de crédito</>, description: 'em até ' + inst.n + 'x de ' + brl(inst.value) + ' sem juros', aside: brl(total) },
        { value: 'pix', label: <><Icon name="qr" size={18} /> Pix</>, description: 'Aprovação na hora · ' + commerceRules.pixPercent + '% de desconto (demo)', aside: brl(pix) },
      ]} />
      <div className="c18-payment__panel">{m === 'card' ? <CardForm total={total} /> : <PixPanel total={pix} />}</div>
    </div>);
}
export function OrderConfirmation({ number = 'DEMO-102938', email = 'cliente@exemplo.com', method = 'pickup' }: { number?: string; email?: string; method?: 'delivery' | 'pickup' }) {
  return (
    <section className="c18-confirm" aria-labelledby="c18-confirm-t">
      <span className="c18-confirm__icon"><Icon name="check" size={32} /></span>
      <p className="c18-pcard__brand">Pedido {number}</p>
      <h2 id="c18-confirm-t" className="c18-confirm__title">Pedido confirmado. Valeu pela compra!</h2>
      <p className="c18-confirm__text">Enviamos os detalhes para <strong>{email}</strong>. {method === 'pickup' ? 'Avisamos por e-mail e WhatsApp quando estiver pronto para retirada.' : 'Você recebe o código de rastreio assim que o pedido sair para entrega.'}</p>
      <div className="c18-confirm__actions"><Button>Acompanhar pedido</Button><Button variant="secondary">Continuar comprando</Button></div>
      <p className="c18-confirm__club"><Icon name="gift" size={16} />Esta compra rendeu <strong>120 pontos</strong> no Clube C18 (demonstrativo).</p>
    </section>);
}
export function OrderTimeline({ events, current }: { events: { label: string; date?: string; detail?: string }[]; current: number }) {
  return (
    <ol className="c18-timeline">
      {events.map((e, i) => { const st = i < current ? 'done' : i === current ? 'current' : 'next'; return (
        <li key={e.label} className={'is-' + st} aria-current={st === 'current' ? 'step' : undefined}>
          <span className="c18-timeline__dot">{st === 'done' && <Icon name="check" size={12} />}</span>
          <div><p className="c18-timeline__label">{e.label}<span className="c18-sr">{st === 'done' ? ' — concluído' : st === 'current' ? ' — etapa atual' : ' — próxima etapa'}</span></p>{e.date && <p className="c18-timeline__date">{e.date}</p>}{e.detail && st !== 'next' && <p className="c18-timeline__detail">{e.detail}</p>}</div>
        </li>); })}
    </ol>);
}
