import { Minus } from 'lucide-react';
import { useState } from 'react';
import { PrintedCard } from '@/components/layout/backdrop';
import { SlipPart, SlipRow } from '@/components/shared/receipt';
import { billOf, rupees, TRY_ITEMS, type Counts } from '../utils/bill';

const MOST = 99;

/** A small counter to try: items on one side, the bill that prints on the other. */
export function TryCounter() {
  const [counts, setCounts] = useState<Counts>({ croissant: 2, coffee: 1 });
  const change = (id: string, by: number) => setCounts((now) => ({ ...now, [id]: Math.min(MOST, Math.max(0, (now[id] ?? 0) + by)) }));
  const { lines, tax, total } = billOf(counts);
  return (
    <section aria-label="Try the counter" className="grid items-start gap-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
      <div>
        <h2 className="text-base font-semibold">Try it: tap what the customer takes</h2>
        <ul className="mt-3 grid grid-cols-2 gap-2">
          {TRY_ITEMS.map(({ id, name, price }) => (
            <li key={id}>
              <button
                type="button" onClick={() => change(id, 1)}
                className="flex h-24 w-full flex-col justify-between rounded-md border border-line bg-surface p-3 text-start text-sm text-foreground transition-colors hover:border-accent hover:bg-primary-subtle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-ink"
              >
                <span className="leading-tight font-medium">{name}</span><span className="text-base font-semibold tabular-nums">{rupees(price)}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <PrintedCard className="mx-auto">
        <div className="text-center text-sm"><p className="text-base font-semibold">Your Shop</p><p className="text-muted">Example bill</p></div>
        {lines.length ? (
          <div className="text-sm">
            <SlipPart>
              <ul className="flex flex-col gap-1">
                {lines.map(({ id, name, count, amount }) => (
                  <li key={id} className="flex items-center gap-2">
                    <button type="button" aria-label={`One ${name} less`} onClick={() => change(id, -1)} className="grid size-6 shrink-0 place-items-center rounded-md border border-control-line hover:bg-subtle focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-focus"><Minus aria-hidden className="size-3" /></button>
                    <span className="min-w-0 flex-1 break-words">{count} × {name}</span><span>{rupees(amount)}</span>
                  </li>
                ))}
              </ul>
            </SlipPart>
            <SlipPart>
              <SlipRow name="GST in the prices" value={rupees(tax)} />
              <div role="status"><SlipRow strong name="Total" value={<span className="text-2xl tracking-tight">{rupees(total)}</span>} /></div>
            </SlipPart>
            <button type="button" onClick={() => setCounts({})} className="mt-3 rounded-md text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">Next customer</button>
          </div>
        ) : <p className="mt-3 border-t border-dashed border-control-line py-10 text-center text-sm text-muted">Tap an item to start a bill.</p>}
      </PrintedCard>
    </section>
  );
}
