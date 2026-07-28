import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { PRICING, calculateQuote, formatMoney, type PlanType } from "@/lib/pricing";
import { Reveal } from "./Reveal";

export function QuoteCalculator() {
  const [mealsPerWeek, setMealsPerWeek] = useState(10);
  const [people, setPeople] = useState(1);
  const [plan, setPlan] = useState<PlanType>("subscription");

  const quote = useMemo(
    () => calculateQuote({ mealsPerWeek, people, plan }),
    [mealsPerWeek, people, plan],
  );

  return (
    <section id="quote" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Meal prep quote</p>
          <h2 className="font-serif text-4xl md:text-5xl">Build a plan around your week.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Tell us how you eat. We'll estimate your weekly cost — no signup, no email required.
          </p>
          <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
            {[
              `Flat ${formatMoney(PRICING.MEAL_PRICE)} per meal — every protein, every week`,
              `Subscribers save ${PRICING.SUBSCRIPTION_DISCOUNT * 100}% automatically`,
              `Flat ${formatMoney(PRICING.DELIVERY_FEE)} delivery across North Vancouver`,
              "Skip, pause or cancel any week",
            ].map((b) => (
              <li key={b} className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {b}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal index={1}>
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
                <p className="mb-2 text-sm font-semibold">Plan</p>
                <div className="grid grid-cols-2 gap-2">
                  {(["subscription", "one-time"] as const).map((p) => (
                    <button
                      key={p} onClick={() => setPlan(p)}
                      className={`rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-wider transition ${plan === p ? "bg-primary text-primary-foreground" : "border border-border bg-background text-muted-foreground hover:text-foreground"}`}
                    >
                      {p === "subscription" ? "Subscription –15%" : "One-time"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5 rounded-2xl bg-secondary/60 p-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">{quote.totalMeals} meals × {formatMoney(PRICING.MEAL_PRICE)}</span>
                  <span className="tabular-nums">{formatMoney(quote.mealsSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subscriber discount (15%)</span>
                  <span className="tabular-nums text-primary">
                    {quote.discount > 0 ? `−${formatMoney(quote.discount)}` : "—"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Delivery (flat)</span>
                  <span className="tabular-nums">{formatMoney(quote.delivery)}</span>
                </div>
              </div>

              <div className="rounded-2xl bg-primary p-6 text-primary-foreground">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">Your weekly estimate</p>
                <div className="mt-2 flex items-baseline gap-3">
                  <span className="font-serif text-5xl">{formatMoney(quote.weeklyTotal)}</span>
                  <span className="text-sm opacity-80">/ week</span>
                </div>
                <p className="mt-2 text-sm opacity-80">
                  {formatMoney(quote.perMeal)} per meal · {quote.totalMeals} meals · ≈{formatMoney(quote.monthlyTotal)} / month
                </p>
                {quote.savingsPerWeek > 0 && (
                  <p className="mt-1 text-sm font-semibold">You save {formatMoney(quote.savingsPerWeek)} every week.</p>
                )}
                <button className="mt-5 w-full rounded-full bg-background px-6 py-3 text-sm font-semibold uppercase tracking-wider text-foreground transition hover:brightness-105">
                  Lock in this plan
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}