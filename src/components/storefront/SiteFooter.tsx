import { Facebook, Instagram, Leaf, Mail, MapPin, Phone, Star, Twitter } from "lucide-react";
import { reviews } from "@/lib/menu-data";

export function SiteFooter() {
  return (
    <footer id="footer" className="bg-foreground text-background">
      {/* Compact reviews strip */}
      <div id="reviews" className="border-b border-background/15">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
            </div>
            <p className="text-sm font-semibold">4.9 average</p>
            <p className="text-xs text-background/60">from 1,200+ North Vancouver subscribers</p>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="rounded-xl bg-background/5 p-3">
                <blockquote className="text-xs leading-snug text-background/85">"{r.quote}"</blockquote>
                <figcaption className="mt-2 text-[10px] uppercase tracking-wider text-background/50">
                  {r.name} · {r.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <Leaf className="h-5 w-5" />
              <span className="font-serif text-xl">Lettuce Everyday Kitchen</span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-background/70">
              Chef-crafted weekly meal prep from North Vancouver. $13 per meal · $6 flat delivery · 15% off for subscribers.
            </p>
            <form className="mt-6 flex max-w-md flex-col gap-2 sm:flex-row" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="you@example.com"
                aria-label="Email address"
                className="flex-1 rounded-full border border-background/20 bg-background/5 px-5 py-2.5 text-sm text-background placeholder:text-background/50 focus:border-background/60 focus:outline-none"
              />
              <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition hover:brightness-110">
                Get menu
              </button>
            </form>
          </div>

          {/* Grouped, condensed contact + zones */}
          <div className="rounded-2xl bg-background/5 p-5 text-xs">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-background/50">Contact</h4>
                <ul className="space-y-1.5 text-background/80">
                  <li className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> hello@lettuceeveryday.com</li>
                  <li className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> (604) 123-4567</li>
                  <li className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5" /> North Vancouver, BC</li>
                </ul>
              </div>
              <div>
                <h4 className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-background/50">Delivery zones</h4>
                <p className="leading-relaxed text-background/80">
                  Lower Lonsdale · Downtown · East Side · Lynn Valley · Deep Cove · West Vancouver
                </p>
              </div>
            </div>
            <div className="mt-4 flex gap-2 border-t border-background/10 pt-4">
              <a href="#" aria-label="Instagram" className="rounded-full border border-background/20 p-1.5 transition hover:bg-background/10"><Instagram className="h-3.5 w-3.5" /></a>
              <a href="#" aria-label="Facebook" className="rounded-full border border-background/20 p-1.5 transition hover:bg-background/10"><Facebook className="h-3.5 w-3.5" /></a>
              <a href="#" aria-label="Twitter" className="rounded-full border border-background/20 p-1.5 transition hover:bg-background/10"><Twitter className="h-3.5 w-3.5" /></a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-background/15 pt-5 text-[11px] text-background/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Lettuce Everyday Kitchen. Cooked with care in North Vancouver.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-background">Privacy</a>
            <a href="#" className="hover:text-background">Terms</a>
            <a href="#" className="hover:text-background">FAQ</a>
          </div>
        </div>
      </div>
    </footer>
  );
}