import chefImg from "@/assets/about-chef.jpg";
import { Award, Star, Truck, UtensilsCrossed } from "lucide-react";
import { Reveal } from "./Reveal";

const expertise = [
  { icon: <UtensilsCrossed className="h-5 w-5" />, value: "18", unit: "years", label: "Fine dining", bar: 100 },
  { icon: <Star className="h-5 w-5" />, value: "2", unit: "kitchens", label: "Michelin starred", bar: 85 },
  { icon: <Award className="h-5 w-5" />, value: "40+", unit: "events", label: "State dinner catering", bar: 72 },
  { icon: <Truck className="h-5 w-5" />, value: "6", unit: "seasons", label: "Food truck flavour", bar: 60 },
];

/** Waterfall: food falls plate → tray → to-go bag. */
function PlatingWaterfall() {
  return (
    <div className="relative mx-auto h-64 w-full max-w-xs">
      {["🥕", "🥦", "🍗", "🍚", "🥑"].map((f, i) => (
        <span
          key={f}
          className="lek-fall absolute left-1/2 top-0 -ml-3 text-2xl"
          style={{ animationDelay: `${i * 0.55}s` }}
        >
          {f}
        </span>
      ))}
      {/* plate */}
      <div className="lek-stage absolute left-1/2 top-[42%] -ml-14 h-4 w-28 rounded-full bg-card shadow-md ring-1 ring-border" />
      <p className="absolute left-1/2 top-[42%] ml-16 -translate-y-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Plate</p>
      {/* tray */}
      <div className="lek-stage absolute left-1/2 top-[64%] -ml-16 h-5 w-32 rounded-md bg-secondary shadow-md ring-1 ring-border [animation-delay:.4s]" />
      <p className="absolute left-1/2 top-[64%] ml-18 -translate-y-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Tray</p>
      {/* to-go bag */}
      <div className="lek-stage absolute left-1/2 bottom-2 -ml-10 h-14 w-20 rounded-b-lg rounded-t-sm bg-accent/25 ring-1 ring-accent/40 [animation-delay:.8s]">
        <div className="mx-auto mt-1 h-2 w-10 rounded-full border-2 border-accent/50 border-b-transparent" />
      </div>
      <p className="absolute bottom-6 left-1/2 ml-12 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">To-go</p>
    </div>
  );
}

export function ChefBio() {
  return (
    <section id="chef" className="border-t border-border bg-secondary/40 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mb-14 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Who signs off on your food</p>
          <h2 className="font-serif text-4xl md:text-5xl">Presidential-chef trained.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Every dish clears Antoine's pass before it leaves the North Vancouver kitchen.
          </p>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="overflow-hidden rounded-3xl bg-card shadow-xl ring-1 ring-border">
            <div className="grid gap-0 sm:grid-cols-2">
              <div className="aspect-square overflow-hidden sm:aspect-auto">
                <img src={chefImg} alt="Chef Antoine Marchetti plating a dish" loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="p-7">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-accent">
                  <Award className="h-3.5 w-3.5" /> Executive Chef
                </div>
                <h3 className="font-serif text-3xl leading-tight">Antoine Marchetti</h3>
                <p className="mt-1 text-sm text-muted-foreground">Formerly White House State Dining · Le Bernardin</p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  "We cook the way we'd cook for a head of state — clean fires, real reductions, respect for the ingredient."
                </p>
              </div>
            </div>
            <div className="grid gap-4 border-t border-border p-7 sm:grid-cols-2">
              {expertise.map((e, i) => (
                <Reveal key={e.label} index={i}>
                  <div className="rounded-2xl border border-border bg-background p-4">
                    <div className="flex items-center gap-2 text-primary">{e.icon}
                      <span className="font-serif text-2xl text-foreground">{e.value}</span>
                      <span className="text-xs uppercase tracking-wider text-muted-foreground">{e.unit}</span>
                    </div>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{e.label}</p>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                      <div className="h-full rounded-full bg-primary transition-[width] duration-1000" style={{ width: `${e.bar}%` }} />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </Reveal>

          <Reveal index={1} className="flex flex-col justify-center rounded-3xl bg-card p-8 shadow-xl ring-1 ring-border">
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary">From pass to porch</p>
            <h3 className="mb-4 font-serif text-2xl">Plated, trayed, bagged.</h3>
            <PlatingWaterfall />
          </Reveal>
        </div>
      </div>
    </section>
  );
}