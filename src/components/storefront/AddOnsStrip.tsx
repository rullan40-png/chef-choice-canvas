import { Check, Plus } from "lucide-react";
import { addOns } from "@/lib/menu-data";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

type Props = {
  qtyOf: (id: string) => number;
  onAdd: (item: { id: string; title: string; price: number }) => void;
};

/** Compact, minimal 1-click cross-sell cards. */
export function AddOnsStrip({ qtyOf, onAdd }: Props) {
  return (
    <section id="addons" className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-7xl px-6 py-10">
        <Reveal className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Add to your box</p>
            <h2 className="font-serif text-2xl">Small extras. One tap.</h2>
          </div>
          <p className="text-xs text-muted-foreground">Tap a card to add it instantly — no page reload.</p>
        </Reveal>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {addOns.map((a, i) => {
            const qty = qtyOf(a.id);
            return (
              <Reveal key={a.id} index={i}>
                <button
                  type="button"
                  onClick={() => onAdd({ id: a.id, title: a.title, price: a.price })}
                  aria-label={`Add ${a.title} for $${a.price}`}
                  className={cn(
                    "group relative flex h-full w-full flex-col items-start gap-1 rounded-xl border bg-card p-3 text-left transition active:scale-[0.97]",
                    qty > 0 ? "border-primary ring-1 ring-primary/30" : "border-border hover:border-primary/50 hover:shadow-md",
                  )}
                >
                  <span className="text-lg leading-none">{a.emoji}</span>
                  <span className="text-xs font-semibold leading-tight">{a.title}</span>
                  <span className="text-[11px] text-muted-foreground">${a.price}</span>
                  <span
                    className={cn(
                      "absolute right-2 top-2 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold transition",
                      qty > 0 ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground",
                    )}
                  >
                    {qty > 0 ? qty : <Plus className="h-3 w-3" />}
                  </span>
                  {qty > 0 && (
                    <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-primary">
                      <Check className="h-3 w-3" /> Added
                    </span>
                  )}
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}