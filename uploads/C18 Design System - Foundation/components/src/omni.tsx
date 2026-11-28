declare const React: any;
import { Icon } from './icons';
import { cx, brl, Badge, Button } from './core';
import { TextField, RadioGroup } from './forms';
const { useState } = React;

export interface Store { id: string; name: string; address: string; distanceKm?: number; hours?: string; stock?: number; pickupReady?: string }
const stockLabel = (n?: number) => n == null ? null : n === 0 ? { t: 'Sem estoque', tone: 'neutral', i: 'x-circle' } : n <= 2 ? { t: (n === 1 ? '1 unidade' : n + ' unidades') + ' — últimas', tone: 'warning', i: 'clock' } : { t: 'Disponível', tone: 'success', i: 'check-circle' };
export function StoreCard({ store, selected, onSelect, mode = 'info' }: { store: Store; selected?: boolean; onSelect?: any; mode?: 'info' | 'select' }) {
  const s = stockLabel(store.stock);
  return (
    <article className={cx('c18-store', selected && 'is-selected', store.stock === 0 && 'is-na')}>
      <div className="c18-store__head"><h4 className="c18-store__name">{store.name}</h4>{store.distanceKm != null && <span className="c18-store__dist"><Icon name="pin" size={14} />{store.distanceKm.toString().replace('.', ',')} km</span>}</div>
      <p className="c18-store__addr">{store.address}</p>
      {store.hours && <p className="c18-store__hours"><Icon name="clock" size={14} />{store.hours}</p>}
      {s && <p className={cx('c18-avail', 'c18-avail--' + s.tone)}><Icon name={s.i} size={16} /><strong>{s.t}</strong>{store.stock! > 0 && store.pickupReady && <span> · Retire {store.pickupReady.toLowerCase()}</span>}</p>}
      <div className="c18-store__actions">{mode === 'select' ? <Button size="sm" variant={selected ? 'primary' : 'secondary'} iconStart={selected ? 'check' : undefined} disabled={store.stock === 0} onClick={onSelect}>{selected ? 'Loja escolhida' : 'Escolher esta loja'}</Button> : <a href="#" className="c18-link c18-link--subtle">Como chegar</a>}</div>
    </article>);
}
export function StoreSelector({ stores, defaultSelected, title = 'Escolha uma loja' }: { stores: Store[]; defaultSelected?: string; title?: string }) {
  const [sel, setSel] = useState(defaultSelected); const [onlyStock, setOnly] = useState(false);
  const list = stores.filter(s => !onlyStock || (s.stock || 0) > 0);
  return (
    <div className="c18-storesel">
      <div className="c18-storesel__head"><h3 className="c18-storesel__title">{title}</h3><label className="c18-storesel__toggle"><input type="checkbox" checked={onlyStock} onChange={(e: any) => setOnly(e.target.checked)} /> Só lojas com estoque</label></div>
      <ul>{list.map(s => <li key={s.id}><StoreCard store={s} mode="select" selected={sel === s.id} onSelect={() => setSel(s.id)} /></li>)}</ul>
      <p className="c18-storesel__note"><Icon name="info" size={14} />Estoque por loja atualizado em tempo real (simulado). Endereços fictícios.</p>
    </div>);
}
export function StockCheck({ stores, size = 'M', product = 'Camiseta C18 Ondalha' }: { stores: Store[]; size?: string; product?: string }) {
  const [cep, setCep] = useState(''); const [state, setState] = useState('idle');
  const run = () => { if (cep.replace(/\D/g, '').length < 8) { setState('error'); return; } setState('loading'); setTimeout(() => setState('done'), 700); };
  return (
    <div className="c18-stockcheck">
      <h3 className="c18-storesel__title">Disponível na loja?</h3><p className="c18-stockcheck__sub">{product} · Tamanho {size}</p>
      <TextField label="Seu CEP" mask="cep" value={cep} onChange={setCep} loading={state === 'loading'} error={state === 'error' ? 'Digite os 8 números do CEP' : undefined} action={{ label: 'Consultar', onClick: run }} hint="Mostramos as lojas mais próximas com estoque." />
      {state === 'done' && <ul className="c18-stockcheck__list">{stores.map(s => <li key={s.id}><StoreCard store={s} /></li>)}</ul>}
    </div>);
}
export interface ShippingOption { id: string; kind: 'standard' | 'express' | 'pickup' | 'reserve'; label: string; eta: string; price: number; note?: string }
export const demoShipping: ShippingOption[] = [
  { id: 'std', kind: 'standard', label: 'Entrega convencional', eta: 'Em até 5 dias úteis', price: 14.9 },
  { id: 'exp', kind: 'express', label: 'Entrega expressa', eta: 'Amanhã, até 20h', price: 24.9, note: 'Pedidos até 14h' },
  { id: 'pick', kind: 'pickup', label: 'Retirar na loja', eta: 'Hoje, a partir das 16h', price: 0, note: 'Loja Exemplo Centro · 2,4 km' },
];
const KIND_ICON: any = { standard: 'truck', express: 'bolt', pickup: 'store', reserve: 'calendar' };
export function ShippingCalculator({ options = demoShipping, freeFrom }: { options?: ShippingOption[]; freeFrom?: number }) {
  const [cep, setCep] = useState(''); const [state, setState] = useState('idle');
  const run = () => { if (cep.replace(/\D/g, '').length < 8) { setState('error'); return; } setState('loading'); setTimeout(() => setState(cep.startsWith('00000') ? 'nf' : 'done'), 700); };
  return (
    <div className="c18-shipcalc">
      <TextField label="Calcular frete e prazo" mask="cep" value={cep} onChange={(v: string) => { setCep(v); if (state !== 'loading') setState('idle'); }} placeholder="00000-000" loading={state === 'loading'} autoComplete="postal-code"
        error={state === 'error' ? 'Digite os 8 números do CEP' : state === 'nf' ? 'Não encontramos esse CEP. Confira os números.' : undefined} action={{ label: 'Calcular', onClick: run }} />
      <a href="#" className="c18-link c18-link--subtle c18-shipcalc__dunno">Não sei meu CEP</a>
      {state === 'done' && <ul className="c18-shipcalc__list" aria-live="polite">{options.map(o => <li key={o.id}><Icon name={KIND_ICON[o.kind]} size={20} /><span className="c18-shipcalc__l"><strong>{o.label}</strong><span>{o.eta}{o.note ? ' · ' + o.note : ''}</span></span><span className="c18-shipcalc__p">{o.price === 0 ? 'Grátis' : brl(o.price)}</span></li>)}</ul>}
      {freeFrom && <p className="c18-shipcalc__free"><Icon name="truck" size={16} />Frete grátis acima de {brl(freeFrom)} (valor demonstrativo)</p>}
    </div>);
}
export function FulfillmentOptions({ defaultValue = 'delivery' }: { defaultValue?: string }) {
  return <RadioGroup label="Como você quer receber?" layout="cards" defaultValue={defaultValue} options={[
    { value: 'delivery', label: <><Icon name="truck" size={18} /> Receber em casa</>, description: 'Compra paga agora. Entrega convencional ou expressa.', aside: 'a partir de R$ 14,90' },
    { value: 'pickup', label: <><Icon name="store" size={18} /> Comprar e retirar na loja</>, description: 'Compra paga agora. Retire com documento e código do pedido.', aside: 'Grátis' },
    { value: 'reserve', label: <><Icon name="calendar" size={18} /> Reservar para experimentar</>, description: 'Nada é cobrado agora. Separamos a peça por 24h; você prova e decide na loja.', aside: 'Sem pagamento' },
  ]} />;
}
export function DeliveryEstimate({ kind = 'standard', eta, detail }: { kind?: 'standard' | 'express' | 'pickup'; eta: string; detail?: string }) {
  return <p className={cx('c18-eta', 'c18-eta--' + kind)}><Icon name={KIND_ICON[kind]} size={18} /><span><strong>{eta}</strong>{detail && <span> · {detail}</span>}</span></p>;
}
export function PickupStatus({ status = 'ready', code = 'DEMO-4821', store = 'Loja Exemplo Centro', deadline = 'até 05/12 (demo)' }: { status?: 'confirmed' | 'preparing' | 'ready' | 'picked' | 'expired'; code?: string; store?: string; deadline?: string }) {
  const steps = [['confirmed', 'Pedido confirmado'], ['preparing', 'Separando na loja'], ['ready', 'Pronto para retirada'], ['picked', 'Retirado']];
  const idx = steps.findIndex(s => s[0] === status);
  return (
    <div className="c18-pickup">
      <div className="c18-pickup__head"><Icon name="store" size={20} /><div><p className="c18-pickup__title">{status === 'expired' ? 'Prazo de retirada encerrado' : status === 'ready' ? 'Seu pedido está pronto para retirada' : status === 'picked' ? 'Pedido retirado' : 'Retirada na loja'}</p><p className="c18-pickup__store">{store}</p></div></div>
      {status !== 'expired' && <ol className="c18-pickup__steps">{steps.map((s, i) => <li key={s[0]} className={cx(i < idx && 'is-done', i === idx && 'is-current')} aria-current={i === idx ? 'step' : undefined}><span className="c18-pickup__dot">{i < idx || (i === idx && status === 'picked') ? <Icon name="check" size={12} /> : null}</span>{s[1]}</li>)}</ol>}
      {status === 'ready' && <div className="c18-pickup__code"><span>Código de retirada</span><strong>{code}</strong><span>Apresente com um documento com foto · Retire {deadline}</span></div>}
      {status === 'expired' && <p className="c18-field__msg c18-field__msg--warning"><Icon name="alert" size={16} />O valor será estornado na forma de pagamento original (texto demonstrativo).</p>}
    </div>);
}
export function ReservationCard({ product, size, store, until, status = 'active' }: { product: { name: string; image: string; price: number }; size: string; store: string; until: string; status?: 'active' | 'expired' | 'converted' }) {
  return (
    <article className={cx('c18-reserve', 'c18-reserve--' + status)}>
      <img src={product.image} alt="" />
      <div><Badge tone={status === 'active' ? 'info' : status === 'converted' ? 'success' : 'neutral'} icon="calendar">{status === 'active' ? 'Reserva ativa' : status === 'converted' ? 'Comprado na loja' : 'Reserva expirada'}</Badge>
        <p className="c18-stl__name">{product.name}</p><p className="c18-reserve__meta">Tamanho {size} · {brl(product.price)} · <strong>não cobrado</strong></p>
        <p className="c18-reserve__meta"><Icon name="store" size={14} />{store} · separado até {until}</p>
        {status === 'active' && <div className="c18-reserve__actions"><Button size="sm" variant="secondary">Como chegar</Button><Button size="sm" variant="tertiary">Cancelar reserva</Button></div>}</div>
    </article>);
}
