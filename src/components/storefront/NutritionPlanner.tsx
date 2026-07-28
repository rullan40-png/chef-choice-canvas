import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Check, HeartPulse, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const goals = [
  { id: "fat-loss", label: "Fat loss", hint: "Calorie-controlled, high satiety" },
  { id: "muscle", label: "Build muscle", hint: "40g+ protein per meal" },
  { id: "energy", label: "Steady energy", hint: "Low glycemic load" },
  { id: "balance", label: "Eat balanced", hint: "Whole-food variety" },
];

const tastes = ["Spicy", "Mediterranean", "Asian", "Comfort classics", "Plant-forward", "Seafood"];
const avoid = ["Gluten", "Dairy", "Pork", "Shellfish", "Nuts", "Nothing"];

const steps = ["Your goal", "Your tastes", "Avoid list", "Your plan"] as const;

function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition",
        active ? "bg-primary text-primary-foreground shadow-sm" : "border border-border bg-background text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

export function NutritionPlanner() {
  const [step, setStep] = useState(0);
  const [goal, setGoal] = useState<string | null>(null);
  const [likes, setLikes] = useState<string[]>([]);
  const [avoids, setAvoids] = useState<string[]>([]);

  const toggle = (arr: string[], set: (v: string[]) => void, v: string) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const canAdvance = step === 0 ? !!goal : step === 1 ? likes.length > 0 : true;

  const summary = useMemo(() => {
    const g = goals.find((x) => x.id === goal);
    return {
      protein: goal === "muscle" ? "40–48g" : goal === "fat-loss" ? "34–40g" : "30–38g",
      kcal: goal === "fat-loss" ? "480–560" : goal === "muscle" ? "650–740" : "550–650",
      focus: g?.hint ?? "Whole-food variety",
    };
  }, [goal]);

  return (
    <section id="nutritionist" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary">
              <HeartPulse className="h-3.5 w-3.5" /> Registered Dietitian
            </div>
            <h2 className="font-serif text-4xl md:text-5xl">Dr. Amaya Okonkwo, RD</h2>
            <p className="mt-1 text-sm text-muted-foreground">Head of Nutrition · PhD Clinical Nutrition, Cornell</p>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              "Every menu is scored for protein density, micronutrient variety and blood-sugar impact. Tell me how you
              like to eat and what you're working toward — I'll shape the week around it."
            </p>
            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-border pt-6">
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
          </Reveal>

          <Reveal index={1}>
            <div className="rounded-3xl border border-border bg-card p-8 shadow-xl">
              {/* progress */}
              <div className="mb-6 flex items-center gap-2">
                {steps.map((s, i) => (
                  <div key={s} className="flex-1">
                    <div className={cn("h-1.5 rounded-full transition-colors", i <= step ? "bg-primary" : "bg-secondary")} />
                    <p className={cn("mt-2 text-[10px] font-semibold uppercase tracking-wider", i === step ? "text-primary" : "text-muted-foreground")}>{s}</p>
                  </div>
                ))}
              </div>

              <div className="min-h-[220px]">
                {step === 0 && (
                  <div className="animate-in fade-in slide-in-from-bottom-2">
                    <h3 className="mb-4 font-serif text-2xl">What's your goal?</h3>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {goals.map((g) => (
                        <button
                          key={g.id}
                          onClick={() => setGoal(g.id)}
                          className={cn(
                            "rounded-2xl border p-4 text-left transition",
                            goal === g.id ? "border-primary bg-primary/5 ring-1 ring-primary/30" : "border-border hover:border-primary/40",
                          )}
                        >
                          <p className="font-semibold">{g.label}</p>
                          <p className="text-xs text-muted-foreground">{g.hint}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {step === 1 && (
                  <div className="animate-in fade-in slide-in-from-bottom-2">
                    <h3 className="mb-4 font-serif text-2xl">What do you love to eat?</h3>
                    <div className="flex flex-wrap gap-2">
                      {tastes.map((t) => (
                        <Chip key={t} active={likes.includes(t)} onClick={() => toggle(likes, setLikes, t)}>{t}</Chip>
                      ))}
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="animate-in fade-in slide-in-from-bottom-2">
                    <h3 className="mb-4 font-serif text-2xl">Anything to keep out?</h3>
                    <div className="flex flex-wrap gap-2">
                      {avoid.map((t) => (
                        <Chip key={t} active={avoids.includes(t)} onClick={() => toggle(avoids, setAvoids, t)}>{t}</Chip>
                      ))}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="animate-in fade-in slide-in-from-bottom-2">
                    <h3 className="mb-1 font-serif text-2xl">Your personalized plan</h3>
                    <p className="mb-4 text-xs uppercase tracking-wider text-muted-foreground">Reviewed by Dr. Okonkwo</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-2xl bg-secondary/60 p-4">
                        <p className="font-serif text-2xl text-primary">{summary.protein}</p>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">Protein / meal</p>
                      </div>
                      <div className="rounded-2xl bg-secondary/60 p-4">
                        <p className="font-serif text-2xl text-primary">{summary.kcal}</p>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground">Calories / meal</p>
                      </div>
                    </div>
                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                      <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Focus: {summary.focus}</li>
                      <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Flavours: {likes.length ? likes.join(", ") : "Chef's pick"}</li>
                      <li className="flex gap-2"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> Excluding: {avoids.filter((a) => a !== "Nothing").join(", ") || "No restrictions"}</li>
                    </ul>
                    <a
                      href="#quote"
                      className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition hover:brightness-110"
                    >
                      <Sparkles className="h-4 w-4" /> Price my personalized plan
                    </a>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                <button
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  disabled={step === 0}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground transition disabled:opacity-30 hover:text-foreground"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
                {step < 3 ? (
                  <button
                    onClick={() => setStep((s) => Math.min(3, s + 1))}
                    disabled={!canAdvance}
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition disabled:opacity-40 hover:brightness-110"
                  >
                    Continue <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => { setStep(0); setGoal(null); setLikes([]); setAvoids([]); }}
                    className="text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground"
                  >
                    Start over
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}