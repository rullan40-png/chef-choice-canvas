import tacosImg from "@/assets/meal-tacos.jpg";
import teriyakiImg from "@/assets/meal-teriyaki.jpg";
import salmonImg from "@/assets/meal-salmon.jpg";
import curryImg from "@/assets/meal-curry.jpg";
import chickenImg from "@/assets/meal-chicken.jpg";
import buddhaImg from "@/assets/meal-buddha.jpg";
import { PRICING } from "@/lib/pricing";

export type DietCategory = "vegetarian" | "carnivore" | "omnivore";

export type Ingredient = {
  name: string;
  note: string;
  kcal: number;
  protein: number;
};

export type Nutrition = {
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodium: number;
};

export type Meal = {
  id: string;
  title: string;
  desc: string;
  img: string;
  tags: string[];
  diets: DietCategory[];
  price: number;
  chefsChoice?: boolean;
  nutrition: Nutrition;
  ingredients: Ingredient[];
};

const P = PRICING.MEAL_PRICE;

export const meals: Meal[] = [
  {
    id: "al-pastor-tacos",
    title: "Al Pastor Tacos",
    desc: "Marinated pork, charred pineapple, cilantro, house salsa verde.",
    img: tacosImg,
    tags: ["GF", "High Protein"],
    diets: ["carnivore", "omnivore"],
    price: P,
    chefsChoice: true,
    nutrition: { kcal: 610, protein: 38, carbs: 52, fat: 24, fiber: 7, sodium: 640 },
    ingredients: [
      { name: "Achiote pork shoulder", note: "Local, pasture-raised", kcal: 250, protein: 30 },
      { name: "Charred pineapple", note: "Natural sweetness, no added sugar", kcal: 60, protein: 1 },
      { name: "Corn tortillas", note: "Nixtamalized, gluten-free", kcal: 210, protein: 5 },
      { name: "Salsa verde", note: "Tomatillo, serrano, lime", kcal: 40, protein: 1 },
      { name: "Cilantro & onion", note: "Fresh, chopped daily", kcal: 15, protein: 1 },
    ],
  },
  {
    id: "teriyaki-chicken",
    title: "Teriyaki Chicken Bowl",
    desc: "Glazed chicken over jasmine rice with broccoli and edamame.",
    img: teriyakiImg,
    tags: ["GF", "High Protein"],
    diets: ["carnivore", "omnivore"],
    price: P,
    nutrition: { kcal: 640, protein: 44, carbs: 61, fat: 18, fiber: 8, sodium: 720 },
    ingredients: [
      { name: "Chicken thigh", note: "Air-chilled, hormone-free", kcal: 260, protein: 34 },
      { name: "Jasmine rice", note: "Steamed, no oil", kcal: 205, protein: 4 },
      { name: "Broccoli florets", note: "Blanched, vitamin C dense", kcal: 45, protein: 3 },
      { name: "Edamame", note: "Plant protein boost", kcal: 90, protein: 8 },
      { name: "Teriyaki glaze", note: "Tamari, ginger, mirin", kcal: 40, protein: 1 },
    ],
  },
  {
    id: "mediterranean-salmon",
    title: "Mediterranean Salmon",
    desc: "Wild salmon, herbed quinoa, roasted veg, lemon tzatziki.",
    img: salmonImg,
    tags: ["GF", "Omega-3"],
    diets: ["carnivore", "omnivore"],
    price: P,
    chefsChoice: true,
    nutrition: { kcal: 590, protein: 41, carbs: 42, fat: 26, fiber: 9, sodium: 480 },
    ingredients: [
      { name: "Wild sockeye salmon", note: "BC caught, omega-3 rich", kcal: 280, protein: 34 },
      { name: "Herbed quinoa", note: "Complete plant protein", kcal: 180, protein: 6 },
      { name: "Roasted vegetables", note: "Zucchini, peppers, red onion", kcal: 70, protein: 2 },
      { name: "Lemon tzatziki", note: "Greek yogurt, dill, cucumber", kcal: 60, protein: 3 },
    ],
  },
  {
    id: "thai-green-curry",
    title: "Thai Green Curry",
    desc: "Coconut curry with tofu, seasonal vegetables, jasmine rice.",
    img: curryImg,
    tags: ["Vegetarian", "GF"],
    diets: ["vegetarian", "omnivore"],
    price: P,
    nutrition: { kcal: 560, protein: 24, carbs: 63, fat: 22, fiber: 11, sodium: 610 },
    ingredients: [
      { name: "Organic tofu", note: "Pressed, seared, non-GMO", kcal: 160, protein: 18 },
      { name: "Green curry paste", note: "House-pounded, no MSG", kcal: 45, protein: 1 },
      { name: "Coconut milk", note: "Full fat, no stabilizers", kcal: 140, protein: 2 },
      { name: "Seasonal vegetables", note: "Farm box, 100-mile sourced", kcal: 60, protein: 3 },
      { name: "Jasmine rice", note: "Steamed, no oil", kcal: 155, protein: 3 },
    ],
  },
  {
    id: "sunday-roast-chicken",
    title: "Sunday Roast Chicken",
    desc: "Herb-roasted chicken, buttery mash, caramelized sprouts.",
    img: chickenImg,
    tags: ["GF", "Comfort"],
    diets: ["carnivore", "omnivore"],
    price: P,
    nutrition: { kcal: 670, protein: 46, carbs: 48, fat: 30, fiber: 8, sodium: 690 },
    ingredients: [
      { name: "Roast chicken", note: "Free-run, herb brined", kcal: 320, protein: 40 },
      { name: "Yukon mash", note: "Cultured butter, no fillers", kcal: 220, protein: 4 },
      { name: "Brussels sprouts", note: "Caramelized, high fiber", kcal: 80, protein: 4 },
      { name: "Pan jus", note: "Real reduction, no bouillon", kcal: 50, protein: 2 },
    ],
  },
  {
    id: "harvest-buddha-bowl",
    title: "Harvest Buddha Bowl",
    desc: "Roasted chickpeas, kale, sweet potato, avocado, tahini.",
    img: buddhaImg,
    tags: ["Vegan", "GF"],
    diets: ["vegetarian", "omnivore"],
    price: P,
    chefsChoice: true,
    nutrition: { kcal: 540, protein: 21, carbs: 66, fat: 21, fiber: 15, sodium: 420 },
    ingredients: [
      { name: "Roasted chickpeas", note: "Crisped, plant protein", kcal: 180, protein: 10 },
      { name: "Massaged kale", note: "Iron + vitamin K", kcal: 50, protein: 3 },
      { name: "Sweet potato", note: "Beta-carotene, slow carbs", kcal: 140, protein: 3 },
      { name: "Avocado", note: "Monounsaturated fats", kcal: 110, protein: 2 },
      { name: "Tahini drizzle", note: "Stone-ground sesame", kcal: 60, protein: 3 },
    ],
  },
];

export const chefsChoiceMeals = meals.filter((m) => m.chefsChoice);

export type AddOn = {
  id: string;
  title: string;
  price: number;
  emoji: string;
};

export const addOns: AddOn[] = [
  { id: "bone-broth", title: "Bone Broth 32oz", price: 9, emoji: "🍲" },
  { id: "cold-pressed-juice", title: "Cold-Pressed Juice", price: 7, emoji: "🥤" },
  { id: "almond-cookies", title: "Almond Cookies", price: 8, emoji: "🍪" },
  { id: "house-vinaigrette", title: "House Vinaigrette", price: 6, emoji: "🫙" },
  { id: "overnight-oats", title: "Overnight Oats", price: 6, emoji: "🥣" },
  { id: "protein-bites", title: "Protein Bites", price: 7, emoji: "🍫" },
];

export const reviews = [
  { name: "Priya S.", role: "Subscriber · 8 months", stars: 5, quote: "The only meal prep I've stuck with. Restaurant taste, grocery price." },
  { name: "Marcus L.", role: "Subscriber · 1 year", stars: 5, quote: "Macros are honest, ingredients are clean. I recommend it to every client." },
  { name: "Elena R.", role: "Subscriber · 4 months", stars: 5, quote: "I stopped ordering takeout entirely. Monday drop-off is my favourite moment." },
];