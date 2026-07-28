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
