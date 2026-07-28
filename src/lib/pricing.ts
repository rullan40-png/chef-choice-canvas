/**
 * Central pricing rules for Lettuce Everyday Kitchen.
 * Single source of truth — ready to be mirrored server-side
 * when recurring subscriptions / payments are wired up.
 */
export const PRICING = {
  /** Flat price per meal, in USD. Never varies by protein. */
  MEAL_PRICE: 13,
  /** Flat delivery fee per weekly drop-off. */
  DELIVERY_FEE: 6,
  /** Automatic discount applied to subscribers only. */
  SUBSCRIPTION_DISCOUNT: 0.15,
} as const;

export type PlanType = "one-time" | "subscription";

export type QuoteInput = {
  mealsPerWeek: number;
  people: number;
  plan: PlanType;
};

export type Quote = {
  totalMeals: number;
  perMeal: number;
  mealsSubtotal: number;
  discount: number;
  delivery: number;
  weeklyTotal: number;
  monthlyTotal: number;
  savingsPerWeek: number;
};

const round = (n: number) => Math.round(n * 100) / 100;

/**
 * Every meal is $13. Subscribers get a flat 15% off the meals subtotal.
 * Delivery is always $6 and is never discounted.
 */
export function calculateQuote({ mealsPerWeek, people, plan }: QuoteInput): Quote {
  const totalMeals = mealsPerWeek * people;
  const mealsSubtotal = round(totalMeals * PRICING.MEAL_PRICE);
  const isSub = plan === "subscription";
  const discount = isSub ? round(mealsSubtotal * PRICING.SUBSCRIPTION_DISCOUNT) : 0;
  const perMeal = round(PRICING.MEAL_PRICE * (isSub ? 1 - PRICING.SUBSCRIPTION_DISCOUNT : 1));
  const delivery = PRICING.DELIVERY_FEE;
  const weeklyTotal = round(mealsSubtotal - discount + delivery);

  return {
    totalMeals,
    perMeal,
    mealsSubtotal,
    discount,
    delivery,
    weeklyTotal,
    monthlyTotal: round(weeklyTotal * 4),
    savingsPerWeek: discount,
  };
}

export const formatMoney = (n: number) =>
  n.toLocaleString("en-CA", { style: "currency", currency: "USD", minimumFractionDigits: 2 });