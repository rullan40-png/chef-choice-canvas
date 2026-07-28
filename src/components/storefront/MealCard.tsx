import { useState } from "react";
import { Plus, Minus, Microscope, Flame } from "lucide-react";
import type { Meal } from "@/lib/menu-data";
import { cn } from "@/lib/utils";

type Props = {
  meal: Meal;
  qty: number;
  onAdd: () => void;
  onRemove: () => void;
  className?: string;
};

/** Meal card with hover/click ingredient inspection tooltip. */
export function MealCard({ meal, qty, onAdd, onRemove, className }: Props) {
  const [pinned, setPinned] = useState(false);
  const n = meal.nutrition;

  return (
    <article
      className={cn(
        "group/card relative flex flex-col overflow-hidden rounded-3xl bg-card shadow-sm ring-1 ring-border transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={meal.img}
          alt={meal.title}
          width={900}
          height={675}
          loading="lazy"
          className="h-full w-full object-cover transition duration-[900ms] group-hover/card:scale-110 group-hover/card:saturate-125"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/45 via-transparent to-transparent" />
        <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
          {meal.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-background/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Ingredient inspector trigger */}
        <button
          type="button"
          onClick={() => setPinned((p) => !p)}
          aria-expanded={pinned}
          className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-background/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-foreground shadow-md backdrop-blur transition hover:bg-primary hover:text-primary-foreground"
        >
          <Microscope className="h-3.5 w-3.5" /> Inspect
        </button>

        {/* Zoom inspection panel */}
        <div
          className={cn(
            "absolute inset-0 z-10 flex flex-col justify-end bg-foreground/92 p-5 text-background transition-all duration-300",
            pinned
              ? "pointer-events-auto opacity-100"
              : "pointer-events-none opacity-0 group-hover/card:pointer-events-auto group-hover/card:opacity-100",
          )}
        >
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-background/60">
            Ingredient inspection
          </p>
          <ul className="mb-3 space-y-1.5 overflow-y-auto text-xs">
            {meal.ingredients.map((ing) => (
              <li key={ing.name} className="flex items-baseline justify-between gap-3 border-b border-background/15 pb-1">
                <span>
                  <span className="font-semibold">{ing.name}</span>
                  <span className="block text-[10px] text-background/60">{ing.note}</span>
                </span>
                <span className="shrink-0 tabular-nums text-background/80">
                  {ing.kcal} kcal · {ing.protein}g P
                </span>
              </li>
            ))}
          </ul>
          <div className="grid grid-cols-3 gap-2 rounded-xl bg-background/10 p-3 text-center text-[10px] uppercase tracking-wider">
            {[
              ["kcal", n.kcal],
              ["protein", `${n.protein}g`],
              ["carbs", `${n.carbs}g`],
              ["fat", `${n.fat}g`],
              ["fiber", `${n.fiber}g`],
              ["sodium", `${n.sodium}mg`],
            ].map(([label, value]) => (
              <div key={label as string}>
                <p className="font-serif text-sm normal-case tracking-normal text-background">{value}</p>
                <p className="text-background/55">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-2 flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl leading-tight">{meal.title}</h3>
          <span className="font-serif text-xl text-primary">${meal.price}</span>
        </div>
        <p className="mb-3 text-sm text-muted-foreground">{meal.desc}</p>
        <p className="mb-5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent">
          <Flame className="h-3.5 w-3.5" /> {n.kcal} kcal · {n.protein}g protein
        </p>

        <div className="mt-auto">
          {qty > 0 ? (
            <div className="flex items-center justify-between rounded-full border border-primary bg-primary/5 px-2 py-2">
              <button
                onClick={onRemove}
                aria-label={`Remove one ${meal.title}`}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">In box · {qty}</span>
              <button
                onClick={onAdd}
                aria-label={`Add one ${meal.title}`}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onAdd}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary px-4 py-3 text-sm font-semibold uppercase tracking-wider text-primary transition hover:bg-primary hover:text-primary-foreground"
            >
              <Plus className="h-4 w-4" /> Add to Box
            </button>
          )}
        </div>
      </div>
    </article>
  );
}