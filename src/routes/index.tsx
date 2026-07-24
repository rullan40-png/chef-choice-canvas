import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-cooking.jpg";
import chefImg from "@/assets/about-chef.jpg";
import tacosImg from "@/assets/meal-tacos.jpg";
import teriyakiImg from "@/assets/meal-teriyaki.jpg";
import salmonImg from "@/assets/meal-salmon.jpg";
import curryImg from "@/assets/meal-curry.jpg";
import chickenImg from "@/assets/meal-chicken.jpg";
import buddhaImg from "@/assets/meal-buddha.jpg";
import { Leaf, ChefHat, Truck, Instagram, Facebook, Twitter, Plus, Wheat, Flame } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/")({
  component: Index,
});

type Meal = {
  title: string;
  desc: string;
  img: string;
  tags: string[];
  price: string;
};

const meals: Meal[] = [
  { title: "Al Pastor Tacos", desc: "Marinated pork, charred pineapple, cilantro, house salsa verde.", img: tacosImg, tags: ["GF", "High Protein"], price: "$14" },
  { title: "Teriyaki Chicken Bowl", desc: "Glazed chicken over jasmine rice with broccoli and edamame.", img: teriyakiImg, tags: ["GF", "High Protein"], price: "$13" },
  { title: "Mediterranean Salmon", desc: "Wild salmon, herbed quinoa, roasted veg, lemon tzatziki.", img: salmonImg, tags: ["GF", "Omega-3"], price: "$16" },
  { title: "Thai Green Curry", desc: "Coconut curry with tofu, seasonal vegetables, jasmine rice.", img: curryImg, tags: ["Vegetarian", "GF"], price: "$13" },
  { title: "Sunday Roast Chicken", desc: "Herb-roasted chicken, buttery mash, caramelized sprouts.", img: chickenImg, tags: ["GF", "Comfort"], price: "$15" },
  { title: "Harvest Buddha Bowl", desc: "Roasted chickpeas, kale, sweet potato, avocado, tahini.", img: buddhaImg, tags: ["Vegan", "GF"], price: "$12" },
];

function Index() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const add = (t: string) => setCart((c) => ({ ...c, [t]: (c[t] ?? 0) + 1 }));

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
            <a href="#how" className="hover:text-background">How it works</a>
            <a href="#about" className="hover:text-background">Our Kitchen</a>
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
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
        <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-5xl flex-col items-center justify-center px-6 pt-24 text-center">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-white/90 backdrop-blur">
            <Leaf className="h-3.5 w-3.5" /> Fresh this week
          </span>
          <h1 className="font-serif text-5xl leading-[1.05] text-white sm:text-6xl md:text-7xl">
            Chef-Crafted &<br />
            <em className="italic text-white/95">Nutritionist-Approved</em> Meals.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/85">
            Weekly menus, made from scratch in our local kitchen and delivered fresh to your door every Monday.
          </p>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <a href="#menu" className="rounded-full bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-lg transition hover:brightness-110">
              View This Week's Menu
            </a>
            <a href="#how" className="text-sm font-medium text-white/90 underline-offset-4 hover:underline">
              How it works →
            </a>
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

      {/* Weekly Menu */}
      <section id="menu" className="bg-secondary/50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">This week's menu</p>
              <h2 className="font-serif text-4xl md:text-5xl">Week of March 18</h2>
              <p className="mt-3 max-w-xl text-muted-foreground">Six seasonal dishes, cooked fresh Sunday and delivered Monday morning.</p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">Orders close Sat 8pm</span>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {meals.map((m) => (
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
                    <span className="font-serif text-xl text-primary">{m.price}</span>
                  </div>
                  <p className="mb-5 text-sm text-muted-foreground">{m.desc}</p>
                  <button
                    onClick={() => add(m.title)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-primary bg-transparent px-4 py-3 text-sm font-semibold uppercase tracking-wider text-primary transition hover:bg-primary hover:text-primary-foreground"
                  >
                    <Plus className="h-4 w-4" />
                    {cart[m.title] ? `Added (${cart[m.title]})` : "Add to Box"}
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-8 text-center md:flex-row md:justify-between md:text-left">
            <div>
              <h3 className="font-serif text-2xl">Prefer a weekly subscription?</h3>
              <p className="text-muted-foreground">Save 15% and never miss a Monday. Pause or skip anytime.</p>
            </div>
            <a href="#footer" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition hover:brightness-110">
              Start Subscription
            </a>
          </div>
        </div>
      </section>

      {/* About the kitchen */}
      <section id="about" className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="relative">
            <img src={chefImg} alt="Chef chopping fresh herbs in a warm sunlit kitchen" width={1400} height={1600} loading="lazy" className="aspect-[4/5] w-full rounded-3xl object-cover shadow-xl" />
            <div className="absolute -bottom-6 -right-6 hidden max-w-[220px] rounded-2xl bg-card p-5 shadow-xl ring-1 ring-border md:block">
              <div className="flex items-center gap-3">
                <ChefHat className="h-8 w-8 text-primary" />
                <div>
                  <p className="font-serif text-2xl leading-none">12+</p>
                  <p className="text-xs text-muted-foreground">years cooking locally</p>
                </div>
              </div>
            </div>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Behind the scenes</p>
            <h2 className="font-serif text-4xl md:text-5xl">From our kitchen, to yours.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We're a small team of chefs and nutritionists who believe healthy food should taste like something you'd order out. Every dish is built around whole ingredients, sourced from farms within a hundred miles.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              No shortcuts, no mystery additives, no reheated shortcuts. Just real cooking, portioned for the week ahead.
            </p>
            <div className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                { n: "100%", l: "Whole ingredients" },
                { n: "48hr", l: "Farm to fridge" },
                { n: "0", l: "Preservatives" },
              ].map((s) => (
                <div key={s.l}>
                  <p className="font-serif text-3xl text-primary">{s.n}</p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.l}</p>
                </div>
              ))}
            </div>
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
    </div>
  );
}
