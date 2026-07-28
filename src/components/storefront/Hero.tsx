import heroImg from "@/assets/hero-cooking.jpg";
import { meals } from "@/lib/menu-data";
import { Award, HeartPulse, Leaf, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section className="relative min-h-[94vh] w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Chef searing meat over an open flame"
        width={1920}
        height={1280}
        className="lek-kenburns absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/80 via-foreground/40 to-foreground/85" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,var(--color-accent)_0%,transparent_62%)] opacity-30" />

      <div className="relative z-10 mx-auto flex min-h-[94vh] max-w-6xl flex-col items-center justify-center px-6 pb-16 pt-28 text-center">
        <Reveal>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-background backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> North Vancouver · flat $13 a meal
          </span>
        </Reveal>
        <Reveal index={1}>
          <h1 className="font-serif text-5xl leading-[1.05] text-background sm:text-6xl md:text-7xl">
            Chef-Crafted &<br />
            <em className="italic text-background/95">Nutritionist-Approved</em> Meals.
          </h1>
        </Reveal>
        <Reveal index={2}>
          <p className="mt-6 max-w-xl text-lg text-background/85">
            One honest price. Weekly menus cooked from scratch and delivered fresh every Monday.
          </p>
        </Reveal>
        <Reveal index={3} className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <a href="#menu" className="rounded-full bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-lg transition hover:brightness-110">
            View This Week's Menu
          </a>
          <a href="#quote" className="rounded-full border border-background/40 bg-background/10 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-background backdrop-blur transition hover:bg-background/20">
            Build my quote →
          </a>
        </Reveal>

        {/* Waterfall of dish thumbnails */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {meals.slice(0, 6).map((m, i) => (
            <Reveal key={m.id} index={i + 4}>
              <div className="lek-float h-16 w-16 overflow-hidden rounded-2xl ring-2 ring-background/30 sm:h-20 sm:w-20" style={{ animationDelay: `${i * 0.4}s` }}>
                <img src={m.img} alt={m.title} loading="lazy" className="h-full w-full object-cover saturate-125" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal index={6} className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-widest text-background/80">
          <span className="flex items-center gap-2"><Award className="h-4 w-4 text-accent" /> Presidential chef alumni</span>
          <span className="flex items-center gap-2"><HeartPulse className="h-4 w-4 text-accent" /> RD-approved menus</span>
          <span className="flex items-center gap-2"><Leaf className="h-4 w-4 text-accent" /> 100-mile sourcing</span>
        </Reveal>
      </div>
    </section>
  );
}