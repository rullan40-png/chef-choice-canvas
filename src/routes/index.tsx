import { createFileRoute } from "@tanstack/react-router";
import { Check, Leaf, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/hooks/use-cart";
import { PRICING, formatMoney } from "@/lib/pricing";
import { Hero } from "@/components/storefront/Hero";
import { HowItWorks } from "@/components/storefront/HowItWorks";
import { QuoteCalculator } from "@/components/storefront/QuoteCalculator";
import { WeeklyMenu } from "@/components/storefront/WeeklyMenu";
import { AddOnsStrip } from "@/components/storefront/AddOnsStrip";
import { ChefBio } from "@/components/storefront/ChefBio";
import { NutritionPlanner } from "@/components/storefront/NutritionPlanner";
import { SiteFooter } from "@/components/storefront/SiteFooter";
import { Reveal } from "@/components/storefront/Reveal";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Lettuce Everyday Kitchen | Chef-Crafted Meal Prep in North Vancouver" },
      {
        name: "description",
        content:
          "Nutritionist-approved, chef-crafted meal prep delivered fresh in North Vancouver. Flat $13 per meal, $6 delivery, 15% off for subscribers.",
      },
      { property: "og:title", content: "Lettuce Everyday Kitchen | North Vancouver Meal Prep" },
      {
        property: "og:description",
        content: "Flat $13 meals, cooked from scratch and delivered every Monday. Subscribers save 15%.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  const { addItem, removeItem, qtyOf, count, subtotal } = useCart();
  const [showSubBubble, setShowSubBubble] = useState(true);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="absolute left-0 right-0 top-0 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-2 text-background">
            <Leaf className="h-6 w-6" />
            <span className="font-serif text-xl font-semibold tracking-tight">Lettuce Everyday</span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-background/90 md:flex">
            <a href="#how" className="hover:text-background">How it works</a>
            <a href="#quote" className="hover:text-background">Get a Quote</a>
            <a href="#menu" className="hover:text-background">Menu</a>
            <a href="#chef" className="hover:text-background">Our Chef</a>
            <a href="#nutritionist" className="hover:text-background">Nutrition</a>
            <a href="#footer" className="hover:text-background">Contact</a>
          </nav>
          <a href="#menu" className="rounded-full bg-background/95 px-4 py-2 text-sm font-semibold text-foreground shadow-sm transition hover:bg-background">
            Cart {count > 0 && <span className="ml-1 text-primary">({count} · {formatMoney(subtotal)})</span>}
          </a>
        </div>
      </header>

      <Hero />

      {/* 1. Flat honest price banner */}
      <section id="pricing" className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-4 md:items-center">
          <Reveal className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">One flat, honest price</p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl">${PRICING.MEAL_PRICE} per meal. Every meal. Every week.</h2>
          </Reveal>
          <Reveal index={1} className="flex items-center gap-3 text-sm">
            <Check className="h-5 w-5 shrink-0 text-accent" />
            <span>No surge pricing on premium proteins — salmon costs the same as tofu.</span>
          </Reveal>
          <Reveal index={2} className="flex items-center gap-3 text-sm">
            <Check className="h-5 w-5 shrink-0 text-accent" />
            <span>Subscribers save 15%. Delivery flat ${PRICING.DELIVERY_FEE}. Cancel anytime.</span>
          </Reveal>
        </div>
      </section>

      {/* 2. How it works */}
      <HowItWorks />

      {/* 3. Meal prep quote */}
      <QuoteCalculator />

      {/* 4. This week's menu carousel + Chef's Choice */}
      <WeeklyMenu qtyOf={qtyOf} onAdd={addItem} onRemove={removeItem} />

      {/* 5. Add-ons */}
      <AddOnsStrip qtyOf={qtyOf} onAdd={addItem} />

      {/* 6. Chef bio */}
      <ChefBio />

      {/* 7. Nutritionist personalized plan */}
      <NutritionPlanner />

      {/* 8. Compact reviews + footer */}
      <SiteFooter />

      {/* Floating subscription bubble */}
      {showSubBubble && (
        <div className="fixed bottom-6 right-6 z-50 max-w-xs animate-in fade-in slide-in-from-bottom-4">
          <div className="relative rounded-2xl border border-border bg-card p-5 pr-10 shadow-2xl ring-1 ring-primary/10">
            <button
              onClick={() => setShowSubBubble(false)}
              aria-label="Dismiss"
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-primary">
              <Sparkles className="h-3 w-3" /> Save 15%
            </div>
            <p className="font-serif text-lg leading-snug">Prefer a weekly subscription?</p>
            <p className="mt-1 text-xs text-muted-foreground">Never miss a Monday. Pause or skip anytime.</p>
            <a
              href="#quote"
              className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition hover:brightness-110"
            >
              Start subscription
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

type Meal = {
  title: string;
  desc: string;
  img: string;
  tags: string[];
  price: number;
};

const meals: Meal[] = [
  { title: "Al Pastor Tacos", desc: "Marinated pork, charred pineapple, cilantro, house salsa verde.", img: tacosImg, tags: ["GF", "High Protein"], price: 13 },
  { title: "Teriyaki Chicken Bowl", desc: "Glazed chicken over jasmine rice with broccoli and edamame.", img: teriyakiImg, tags: ["GF", "High Protein"], price: 13 },
  { title: "Mediterranean Salmon", desc: "Wild salmon, herbed quinoa, roasted veg, lemon tzatziki.", img: salmonImg, tags: ["GF", "Omega-3"], price: 13 },
  { title: "Thai Green Curry", desc: "Coconut curry with tofu, seasonal vegetables, jasmine rice.", img: curryImg, tags: ["Vegetarian", "GF"], price: 13 },
  { title: "Sunday Roast Chicken", desc: "Herb-roasted chicken, buttery mash, caramelized sprouts.", img: chickenImg, tags: ["GF", "Comfort"], price: 13 },
  { title: "Harvest Buddha Bowl", desc: "Roasted chickpeas, kale, sweet potato, avocado, tahini.", img: buddhaImg, tags: ["Vegan", "GF"], price: 13 },
];

type AddOn = { title: string; desc: string; price: number; icon: React.ReactNode };
const addOns: AddOn[] = [
  { title: "Bone Broth (32oz)", desc: "Slow-simmered 24hr, grass-fed beef bones + roasted veg.", price: 9, icon: <Soup className="h-6 w-6" /> },
  { title: "Cold-Pressed Juice", desc: "Green apple, cucumber, kale, ginger, lemon. Made daily.", price: 7, icon: <CupSoda className="h-6 w-6" /> },
  { title: "Almond Butter Cookies", desc: "Flourless, naturally sweetened, pack of 4.", price: 8, icon: <Cookie className="h-6 w-6" /> },
  { title: "House Vinaigrette", desc: "Meyer lemon, dijon, extra virgin olive oil. 8oz jar.", price: 6, icon: <Droplet className="h-6 w-6" /> },
];

const reviews = [
  { name: "Priya S.", role: "Subscriber · 8 months", stars: 5, quote: "Genuinely the only meal prep I've stuck with. Tastes like a restaurant, priced like a grocery run." },
  { name: "Marcus L.", role: "Subscriber · 1 year", stars: 5, quote: "As a personal trainer I recommend Lettuce to every client. Macros are honest, ingredients are clean." },
  { name: "Elena R.", role: "Subscriber · 4 months", stars: 5, quote: "I stopped ordering takeout entirely. The Monday drop-off is the highlight of my week." },
];

function Index() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const add = (t: string) => setCart((c) => ({ ...c, [t]: (c[t] ?? 0) + 1 }));

  const [menuMode, setMenuMode] = useState<"build" | "chef">("build");
  const [showSubBubble, setShowSubBubble] = useState(true);

  // Meal-prep quote calculator
  const [mealsPerWeek, setMealsPerWeek] = useState(10);
  const [people, setPeople] = useState(1);
  const [plan, setPlan] = useState<"one-time" | "subscription">("subscription");
  const [diet, setDiet] = useState<"omnivore" | "vegetarian" | "high-protein">("omnivore");

  const quote = useMemo(() => {
    const base = 13;
    const dietMult = diet === "high-protein" ? 1.1 : diet === "vegetarian" ? 0.92 : 1;
    const subMult = plan === "subscription" ? 0.85 : 1;
    const perMeal = +(base * dietMult * subMult).toFixed(2);
    const weekly = +(perMeal * mealsPerWeek * people).toFixed(2);
    return { perMeal, weekly };
  }, [mealsPerWeek, people, plan, diet]);

  const filteredMeals = menuMode === "chef" ? meals.slice(0, 4) : meals;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="absolute top-0 left-0 right-0 z-30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="#" className="flex items-center gap-2 text-background">
            <Leaf className="h-6 w-6" />
            <span className="font-serif text-xl font-semibold tracking-tight">Lettuce Everyday</span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-background/90 md:flex">
            <a href="#menu" className="hover:text-background">Menu</a>
            <a href="#addons" className="hover:text-background">Add-ons</a>
            <a href="#quote" className="hover:text-background">Get a Quote</a>
            <a href="#reviews" className="hover:text-background">Reviews</a>
            <a href="#credibility" className="hover:text-background">Our Chefs</a>
            <a href="#footer" className="hover:text-background">Contact</a>
          </nav>
          <a href="#menu" className="rounded-full bg-background/95 px-4 py-2 text-sm font-semibold text-foreground shadow-sm transition hover:bg-background">
            Cart {cartCount > 0 && <span className="ml-1 text-primary">({cartCount})</span>}
          </a>
        </div>
      </header>
      {/* Hero */}
      <section className="relative min-h-[92vh] w-full overflow-hidden">
        <img src={heroImg} alt="Chef searing meat over an open flame" width={1920} height={1280} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/35 to-black/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,theme(colors.accent/25),transparent_60%)]" />
        <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-5xl flex-col items-center justify-center px-6 pt-24 text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-white backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" /> Every meal · flat $13
          </span>
          <h1 className="font-serif text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">
            Chef-Crafted &<br />
            <em className="italic text-white/95">Nutritionist-Approved</em> Meals.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            One honest price. Weekly menus cooked from scratch and delivered fresh every Monday.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <a href="#menu" className="rounded-full bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-lg transition hover:brightness-110">
              View This Week's Menu
            </a>
            <a href="#quote" className="rounded-full border border-white/40 bg-white/10 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur transition hover:bg-white/20">
              Build my quote →
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs uppercase tracking-widest text-white/80">
            <span className="flex items-center gap-2"><Award className="h-4 w-4 text-accent" /> Presidential chef alumni</span>
            <span className="flex items-center gap-2"><HeartPulse className="h-4 w-4 text-accent" /> RD-approved menus</span>
            <span className="flex items-center gap-2"><Leaf className="h-4 w-4 text-accent" /> 100-mile sourcing</span>
          </div>
        </div>
      </section>
      {/* Transparent, regulated pricing band */}
      <section id="pricing" className="border-b border-border bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-10 md:grid-cols-4 md:items-center">
          <div className="md:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">One flat, honest price</p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl">$13 per meal. Every meal. Every week.</h2>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Check className="h-5 w-5 shrink-0 text-accent" />
            <span>No surge pricing on premium proteins — salmon costs the same as tofu.</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Check className="h-5 w-5 shrink-0 text-accent" />
            <span>Subscribers save 15%. Delivery flat $6. Cancel anytime.</span>
          </div>
        </div>
      </section>
      {/* How it works */}
      <section id="how" className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">How it works</p>
          <h2 className="font-serif text-4xl md:text-5xl">Real food. Zero fuss.</h2>
        </div>
        <div className="grid gap-10 md:grid-cols-3">
          {[
            { n: "01", icon: <Wheat className="h-7 w-7" />, title: "Choose your meals", body: "Browse this week's menu and pick your favorites — or set a subscription and let us surprise you." },
            { n: "02", icon: <Flame className="h-7 w-7" />, title: "We cook from scratch", body: "Our chefs prep every meal on Sunday using local, seasonal ingredients — never frozen, never processed." },
            { n: "03", icon: <Truck className="h-7 w-7" />, title: "Delivered Monday", body: "Insulated, refrigerated delivery to your door. Heat, eat, and get on with your week." },
          ].map((s) => (
            <div key={s.n} className="group relative rounded-2xl border border-border bg-card p-8 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">{s.icon}</div>
                <span className="font-serif text-4xl text-muted-foreground/40">{s.n}</span>
              </div>
              <h3 className="mb-2 font-serif text-2xl">{s.title}</h3>
              <p className="text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>
      {/* Quote calculator */}
      <section id="quote" className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Meal prep quote</p>
            <h2 className="font-serif text-4xl md:text-5xl">Build a plan around your week.</h2>
            <p className="mt-4 text-lg text-muted-foreground">Tell us how you eat. We'll estimate your weekly cost — no signup, no email required.</p>
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              {["Flat $13 per meal, before dietary adjustments", "Subscribers save 15% automatically", "Skip, pause or cancel any week"].map((b) => (
                <li key={b} className="flex items-start gap-3"><Check className="mt-0.5 h-4 w-4 text-primary" /> {b}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-border bg-card p-8 shadow-xl">
            <div className="space-y-6">
              <div>
                <label className="flex items-baseline justify-between text-sm font-semibold">
                  Meals per week <span className="font-serif text-lg text-primary">{mealsPerWeek}</span>
                </label>
                <input
                  type="range" min={4} max={21} step={1} value={mealsPerWeek}
                  onChange={(e) => setMealsPerWeek(+e.target.value)}
                  className="mt-3 w-full accent-[var(--color-primary)]"
                />
                <div className="mt-1 flex justify-between text-xs text-muted-foreground"><span>4</span><span>21</span></div>
              </div>

              <div>
                <label className="flex items-baseline justify-between text-sm font-semibold">
                  People eating <span className="font-serif text-lg text-primary">{people}</span>
                </label>
                <input
                  type="range" min={1} max={6} step={1} value={people}
                  onChange={(e) => setPeople(+e.target.value)}
                  className="mt-3 w-full accent-[var(--color-primary)]"
                />
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold">Dietary style</p>
                <div className="grid grid-cols-3 gap-2">
                  {(["omnivore", "vegetarian", "high-protein"] as const).map((d) => (
                    <button
                      key={d} onClick={() => setDiet(d)}
                      className={`rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-wider transition ${diet === d ? "bg-primary text-primary-foreground" : "border border-border bg-background text-muted-foreground hover:text-foreground"}`}
                    >{d.replace("-", " ")}</button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-sm font-semibold">Plan</p>
                <div className="grid grid-cols-2 gap-2">
                  {(["subscription", "one-time"] as const).map((p) => (
                    <button
                      key={p} onClick={() => setPlan(p)}
                      className={`rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-wider transition ${plan === p ? "bg-primary text-primary-foreground" : "border border-border bg-background text-muted-foreground hover:text-foreground"}`}
                    >{p === "subscription" ? "Subscription –15%" : "One-time"}</button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-primary p-6 text-primary-foreground">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">Your weekly estimate</p>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="font-serif text-5xl">${quote.weekly}</span>
                  <span className="text-sm opacity-80">/ week</span>
                </div>
                <p className="mt-2 text-sm opacity-80">${quote.perMeal} per meal · {mealsPerWeek * people} meals · delivered Monday</p>
                <button className="mt-5 w-full rounded-full bg-background px-6 py-3 text-sm font-semibold uppercase tracking-wider text-foreground transition hover:brightness-105">
                  Lock in this plan
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Weekly Menu */}
      <section id="menu" className="bg-secondary/50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">This week's menu</p>
              <h2 className="font-serif text-4xl md:text-5xl">Week of March 18</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">Seasonal dishes, cooked fresh Sunday and delivered Monday morning. Every meal $13.</p>
            </div>
            <div className="inline-flex rounded-full border border-border bg-card p-1 text-sm shadow-sm">
              <button onClick={() => setMenuMode("build")} className={`rounded-full px-5 py-2 font-semibold uppercase tracking-wider text-xs transition ${menuMode === "build" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                Build your box
              </button>
              <button onClick={() => setMenuMode("chef")} className={`rounded-full px-5 py-2 font-semibold uppercase tracking-wider text-xs transition ${menuMode === "chef" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                Chef's Choice
              </button>
            </div>
          </div>

          {menuMode === "chef" && (
            <div className="mb-8 flex items-start gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-5 text-sm">
              <ChefHat className="h-5 w-5 shrink-0 text-primary" />
              <p className="text-muted-foreground"><span className="font-semibold text-foreground">Chef's Choice:</span> we curate 4 seasonal favorites for you each week — no decisions, no waste. Perfect for busy weeks.</p>
            </div>
          )}

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMeals.map((m) => (
              <article key={m.title} className="group overflow-hidden rounded-2xl bg-card shadow-sm ring-1 ring-border transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={m.img} alt={m.title} width={900} height={900} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
                    {m.tags.map((t) => (
                      <span key={t} className="rounded-full bg-background/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-foreground backdrop-blur">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-2 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl">{m.title}</h3>
                    <span className="font-serif text-xl text-primary">${m.price}</span>
                  </div>
                  <p className="mb-5 text-sm text-muted-foreground">{m.desc}</p>
                  {menuMode === "build" ? (
                    cart[m.title] ? (
                      <div className="flex items-center justify-between rounded-full border border-primary bg-primary/5 px-2 py-2">
                        <button
                          onClick={() => setCart((c) => { const n = { ...c }; if ((n[m.title] ?? 0) <= 1) delete n[m.title]; else n[m.title]--; return n; })}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground"
                          aria-label="Remove one"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="text-sm font-semibold uppercase tracking-wider text-primary">In box · {cart[m.title]}</span>
                        <button
                          onClick={() => add(m.title)}
                          className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground"
                          aria-label="Add one"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => add(m.title)}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary bg-transparent px-4 py-3 text-sm font-semibold uppercase tracking-wider text-primary transition hover:bg-primary hover:text-primary-foreground"
                      >
                        <Plus className="h-4 w-4" /> Add to Box
                      </button>
                    )
                  ) : (
                    <div className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-secondary px-4 py-3 text-sm font-semibold uppercase tracking-wider text-secondary-foreground">
                      <ChefHat className="h-4 w-4" /> Included this week
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>
      {/* Add-ons — compact banner */}
      <section id="addons" className="border-y border-border bg-secondary/40">
        <div className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-6 flex flex-col gap-1 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Add to your box</p>
              <h2 className="font-serif text-2xl md:text-3xl">Small extras, big upgrades.</h2>
            </div>
            <p className="text-sm text-muted-foreground">House-made pantry staples & daily-fresh sides.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {addOns.map((a) => (
              <div key={a.title} className="flex items-center gap-3 rounded-full border border-border bg-card px-3 py-2 pr-2 transition hover:shadow-md">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">{a.icon}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{a.title}</p>
                  <p className="text-xs text-muted-foreground">${a.price}</p>
                </div>
                <button
                  onClick={() => add(a.title)}
                  aria-label={`Add ${a.title}`}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary text-primary transition hover:bg-primary hover:text-primary-foreground"
                >
                  {cart[a.title] ? <span className="text-xs font-semibold">{cart[a.title]}</span> : <Plus className="h-4 w-4" />}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Credibility: nutritionist + presidential chef */}
      <section id="credibility" className="border-t border-border bg-secondary/40 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Who signs off on your food</p>
            <h2 className="font-serif text-4xl md:text-5xl">Nutritionist-approved. Presidential-chef trained.</h2>
            <p className="mt-4 text-lg text-muted-foreground">Every dish clears two desks before it leaves the kitchen — one that guards your macros, one that guards your palate.</p>
          </div>

          <div className="grid items-stretch gap-8 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl bg-card shadow-xl ring-1 ring-border">
              <div className="aspect-[5/4] overflow-hidden">
                <img src={chefImg} alt="Executive chef plating a dish" width={1400} height={1200} loading="lazy" className="h-full w-full object-cover" />
              </div>
              <div className="p-8">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-accent">
                  <Award className="h-4 w-4" /> Presidential chef alumni
                </div>
                <h3 className="font-serif text-3xl">Chef Antoine Marchetti</h3>
                <p className="mt-1 text-sm text-muted-foreground">Executive Chef · Formerly White House State Dining, Le Bernardin</p>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  "We cook the way we'd cook for a head of state — clean fires, real reductions, respect for the ingredient. That standard doesn't change because it's a Tuesday lunch."
                </p>
                <div className="mt-6 flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                  <span className="rounded-full border border-border px-3 py-1">18 yrs fine dining</span>
                  <span className="rounded-full border border-border px-3 py-1">2 Michelin kitchens</span>
                  <span className="rounded-full border border-border px-3 py-1">State dinners</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl bg-card p-10 shadow-xl ring-1 ring-border">
              <div>
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
                  <HeartPulse className="h-4 w-4" /> Registered Dietitian
                </div>
                <h3 className="font-serif text-3xl">Dr. Amaya Okonkwo, RD</h3>
                <p className="mt-1 text-sm text-muted-foreground">Head of Nutrition · PhD Clinical Nutrition, Cornell</p>
                <p className="mt-6 leading-relaxed text-muted-foreground">
                  "Every menu is scored for protein density, micronutrient variety, and blood-sugar impact. If a dish doesn't hit our thresholds, it doesn't go out — no matter how well it plates."
                </p>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
                {[
                  { n: "30g+", l: "Avg protein / meal" },
                  { n: "<650", l: "Calories median" },
                  { n: "0g", l: "Added seed oils" },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="font-serif text-3xl text-primary">{s.n}</p>
                    <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.l}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                <span className="rounded-full border border-border px-3 py-1">Diabetes-friendly options</span>
                <span className="rounded-full border border-border px-3 py-1">Allergen labeled</span>
                <span className="rounded-full border border-border px-3 py-1">Whole-food first</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Reviews */}
      <section id="reviews" className="bg-secondary/50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-14 flex flex-col items-end justify-between gap-6 md:flex-row">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Loved by our neighbors</p>
              <h2 className="font-serif text-4xl md:text-5xl">4.9 average from 1,200+ subscribers.</h2>
            </div>
            <div className="flex items-center gap-2 text-primary">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="flex flex-col rounded-2xl bg-card p-8 shadow-sm ring-1 ring-border">
                <div className="mb-4 flex gap-1 text-accent">
                  {Array.from({ length: r.stars }).map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                </div>
                <blockquote className="flex-1 font-serif text-lg leading-snug text-foreground">"{r.quote}"</blockquote>
                <figcaption className="mt-6 border-t border-border pt-4">
                  <p className="font-semibold">{r.name}</p>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">{r.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer id="footer" className="bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2">
                <Leaf className="h-6 w-6" />
                <span className="font-serif text-2xl">Lettuce Everyday Kitchen</span>
              </div>
              <p className="mt-4 max-w-sm text-sm text-background/70">
                Chef-crafted weekly meal prep, delivered fresh across the metro every Monday morning.
              </p>
              <form className="mt-8 flex max-w-md flex-col gap-2 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="flex-1 rounded-full border border-background/20 bg-background/5 px-5 py-3 text-sm text-background placeholder:text-background/50 focus:border-background/60 focus:outline-none"
                />
                <button className="rounded-full bg-primary px-5 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition hover:brightness-110">
                  Get menu
                </button>
              </form>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-background/60">Delivery zones</h4>
              <ul className="space-y-2 text-sm text-background/85">
                <li>Downtown & Midtown</li>
                <li>East Side</li>
                <li>North Suburbs</li>
                <li>West Hills</li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-background/60">Contact</h4>
              <ul className="space-y-2 text-sm text-background/85">
                <li>hello@lettuceeveryday.com</li>
                <li>(555) 123-4567</li>
                <li>Mon–Sat, 9am–6pm</li>
              </ul>
              <div className="mt-5 flex gap-3">
                <a href="#" aria-label="Instagram" className="rounded-full border border-background/20 p-2 transition hover:bg-background/10"><Instagram className="h-4 w-4" /></a>
                <a href="#" aria-label="Facebook" className="rounded-full border border-background/20 p-2 transition hover:bg-background/10"><Facebook className="h-4 w-4" /></a>
                <a href="#" aria-label="Twitter" className="rounded-full border border-background/20 p-2 transition hover:bg-background/10"><Twitter className="h-4 w-4" /></a>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-background/15 pt-6 text-xs text-background/60 sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Lettuce Everyday Kitchen. Cooked with care.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-background">Privacy</a>
              <a href="#" className="hover:text-background">Terms</a>
              <a href="#" className="hover:text-background">FAQ</a>
            </div>
          </div>
        </div>
      </footer>
      {/* Floating subscription bubble */}
      {showSubBubble && (
        <div className="fixed bottom-6 right-6 z-50 max-w-xs animate-in fade-in slide-in-from-bottom-4">
          <div className="relative rounded-2xl border border-border bg-card p-5 pr-10 shadow-2xl ring-1 ring-primary/10">
            <button
              onClick={() => setShowSubBubble(false)}
              aria-label="Dismiss"
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-primary">
              <Sparkles className="h-3 w-3" /> Save 15%
            </div>
            <p className="font-serif text-lg leading-snug">Prefer a weekly subscription?</p>
            <p className="mt-1 text-xs text-muted-foreground">Never miss a Monday. Pause or skip anytime.</p>
            <a
              href="#quote"
              className="mt-3 inline-flex w-full items-center justify-center rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition hover:brightness-110"
            >
              Start subscription
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
