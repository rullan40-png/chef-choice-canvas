import { useMemo, useRef, useState } from "react";
import { ChefHat, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { meals, chefsChoiceMeals, type DietCategory } from "@/lib/menu-data";
import { MealCard } from "./MealCard";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";
import weeklyMenuBoard from "@/assets/weekly-menu-board.jpg.asset.json";


const filters: { key: DietCategory | "all"; label: string }[] = [
  { key: "all", label: "All meals" },
  { key: "vegetarian", label: "Vegetarian" },
  { key: "carnivore", label: "Carnivore" },
  { key: "omnivore", label: "Omnivore" },
];

type Props = {
  qtyOf: (id: string) => number;
  onAdd: (m: { id: string; title: string; price: number }) => void;
  onRemove: (id: string) => void;
};

export function WeeklyMenu({ qtyOf, onAdd, onRemove }: Props) {
  const [diet, setDiet] = useState<DietCategory | "all">("all");
  const trackRef = useRef<HTMLDivElement>(null);

  const visible = useMemo(
    () => (diet === "all" ? meals : meals.filter((m) => m.diets.includes(diet))),
    [diet],
  );

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 420), behavior: "smooth" });
  };

  const weekLabel = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); // Monday of current week
    return d.toLocaleDateString("en-CA", { month: "long", day: "numeric" });
  }, []);

  return (
    <section id="menu" className="overflow-hidden bg-secondary/50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Featured weekly menu board */}
        <Reveal className="mb-14">
          <div className="overflow-hidden rounded-3xl bg-grass shadow-2xl">
            <div className="px-6 py-6 text-center md:py-8">
              <h2 className="font-serif text-4xl font-semibold tracking-tight text-grass-foreground md:text-6xl">
                Menú de la semana
              </h2>
              <p className="mt-2 text-sm font-medium uppercase tracking-[0.2em] text-grass-foreground/80">
                Cocinado fresco · Entregado los lunes en North Vancouver
              </p>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-black/10 md:aspect-[16/7]">
              <img
                src={weeklyMenuBoard.url}
                alt="Menú de la semana de Lettuce Everyday Kitchen"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </Reveal>

        <Reveal className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">This week's menu</p>
            <h2 className="font-serif text-4xl md:text-5xl">Week of {weekLabel}</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Cooked fresh Sunday, delivered Monday across North Vancouver. Every meal $13.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Previous meals"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="Next meals"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:bg-primary hover:text-primary-foreground"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </Reveal>


        <Reveal index={1} className="mb-8 flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setDiet(f.key)}
              className={cn(
                "rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition",
                diet === f.key
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "border border-border bg-card text-muted-foreground hover:text-foreground",
              )}
            >
              {f.label}
            </button>
          ))}
        </Reveal>

        {/* Horizontal rotating carousel */}
        <div
          ref={trackRef}
          className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {visible.map((m, i) => (
            <Reveal
              key={m.id}
              index={i}
              className="w-[85vw] shrink-0 snap-start sm:w-[340px]"
            >
              <MealCard
                meal={m}
                qty={qtyOf(m.id)}
                onAdd={() => onAdd({ id: m.id, title: m.title, price: m.price })}
                onRemove={() => onRemove(m.id)}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>

        {/* Chef's Choice — independent block */}
        <Reveal className="mt-16 overflow-hidden rounded-3xl bg-foreground text-background shadow-2xl">
          <div className="grid gap-8 p-8 md:grid-cols-[1fr_1.4fr] md:items-center md:p-10">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-background">
                <ChefHat className="h-3.5 w-3.5" /> Chef's Choice
              </div>
              <h3 className="font-serif text-3xl leading-tight md:text-4xl">
                Let Antoine build your week.
              </h3>
              <p className="mt-3 text-sm text-background/70">
                Three seasonal favourites hand-picked every Monday. No decisions, no waste — same flat $13 per meal.
              </p>
              <button
                onClick={() =>
                  chefsChoiceMeals.forEach((m) => onAdd({ id: m.id, title: m.title, price: m.price }))
                }
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-xs font-semibold uppercase tracking-wider text-accent-foreground transition hover:brightness-110"
              >
                <Sparkles className="h-4 w-4" /> Add chef's box
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {chefsChoiceMeals.map((m, i) => (
                <Reveal key={m.id} index={i} className="overflow-hidden rounded-2xl">
                  <div className="relative aspect-square overflow-hidden rounded-2xl">
                    <img
                      src={m.img}
                      alt={m.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 hover:scale-110"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/90 to-transparent p-2">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-background">{m.title}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}