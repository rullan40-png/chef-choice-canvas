import { Reveal } from "./Reveal";

/** Pure-CSS animated illustrations for the 3 steps. */
function StoveAnimation() {
  return (
    <div className="relative flex h-32 w-full items-end justify-center">
      <div className="relative">
        {/* steam */}
        <span className="lek-steam absolute -top-8 left-6 h-6 w-1.5 rounded-full bg-muted-foreground/30" />
        <span className="lek-steam absolute -top-10 left-12 h-8 w-1.5 rounded-full bg-muted-foreground/25 [animation-delay:.6s]" />
        <span className="lek-steam absolute -top-7 left-18 h-5 w-1.5 rounded-full bg-muted-foreground/20 [animation-delay:1.1s]" />
        {/* food tossing */}
        <span className="lek-toss absolute -top-4 left-9 h-2.5 w-2.5 rounded-full bg-accent" />
        <span className="lek-toss absolute -top-4 left-14 h-2 w-2 rounded-full bg-primary [animation-delay:.35s]" />
        {/* pan */}
        <div className="lek-pan h-3 w-24 origin-right rounded-b-full bg-foreground/80" />
        <div className="lek-pan absolute right-[-40px] top-0 h-1.5 w-10 rounded-full bg-foreground/60" />
        {/* flame + stove */}
        <div className="mt-1 flex justify-center gap-1">
          <span className="lek-flame h-4 w-2 rounded-full bg-accent" />
          <span className="lek-flame h-5 w-2 rounded-full bg-accent/80 [animation-delay:.25s]" />
          <span className="lek-flame h-4 w-2 rounded-full bg-accent [animation-delay:.5s]" />
        </div>
        <div className="mx-auto mt-1 h-2 w-28 rounded-full bg-muted-foreground/30" />
      </div>
    </div>
  );
}

function SignupAnimation() {
  return (
    <div className="relative flex h-32 w-full items-center justify-center">
      <div className="relative w-40 rounded-xl border border-border bg-background p-3 shadow-sm">
        <div className="mb-2 h-2 w-16 rounded-full bg-muted-foreground/25" />
        <div className="lek-type mb-2 h-6 rounded-md bg-secondary" />
        <div className="lek-type mb-3 h-6 rounded-md bg-secondary [animation-delay:.8s]" />
        <div className="lek-btn h-6 rounded-full bg-primary" />
        {/* success toast */}
        <div className="lek-toast absolute -right-6 -top-6 flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[10px] font-semibold text-primary-foreground shadow-lg">
          ✓ Subscribed
        </div>
      </div>
    </div>
  );
}

function DeliveryAnimation() {
  return (
    <div className="relative flex h-32 w-full items-end justify-center overflow-hidden">
      {/* house */}
      <div className="absolute right-4 bottom-4">
        <div className="mx-auto h-0 w-0 border-x-[22px] border-b-[16px] border-x-transparent border-b-accent/70" />
        <div className="h-10 w-11 rounded-b-md bg-secondary ring-1 ring-border" />
      </div>
      {/* courier */}
      <div className="lek-drive absolute bottom-4 left-0 flex items-end gap-1">
        <div className="relative h-8 w-14 rounded-md bg-primary">
          <span className="lek-steam absolute -top-5 left-4 h-4 w-1 rounded-full bg-muted-foreground/40" />
          <span className="absolute right-1 top-1.5 h-4 w-4 rounded-sm bg-background/80" />
        </div>
        <span className="lek-wheel absolute -bottom-2 left-2 h-4 w-4 rounded-full bg-foreground/80" />
        <span className="lek-wheel absolute -bottom-2 right-2 h-4 w-4 rounded-full bg-foreground/80" />
      </div>
      <div className="absolute bottom-2 h-1 w-full rounded-full bg-muted-foreground/20" />
    </div>
  );
}

const steps = [
  {
    n: "01",
    title: "Choose your meals",
    body: "Browse this week's rotating menu and pick your favourites — or hand the spatula to our chef.",
    art: <StoveAnimation />,
  },
  {
    n: "02",
    title: "Sign up in 60 seconds",
    body: "Create your account, confirm the box, and lock in the automatic 15% subscriber discount.",
    art: <SignupAnimation />,
  },
  {
    n: "03",
    title: "Delivered hot to your door",
    body: "Insulated Monday delivery across North Vancouver. Flat $6. Heat, eat, get on with your week.",
    art: <DeliveryAnimation />,
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal className="mb-16 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">How it works</p>
        <h2 className="font-serif text-4xl md:text-5xl">Real food. Zero fuss.</h2>
      </Reveal>
      <div className="grid gap-8 md:grid-cols-3">
        {steps.map((s, i) => (
          <Reveal key={s.n} index={i}>
            <div className="group h-full rounded-3xl border border-border bg-card p-8 transition hover:-translate-y-1.5 hover:shadow-xl">
              <div className="mb-4 flex items-start justify-between">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
                  Step {s.n}
                </span>
              </div>
              {s.art}
              <h3 className="mt-6 font-serif text-2xl">{s.title}</h3>
              <p className="mt-2 text-muted-foreground">{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}