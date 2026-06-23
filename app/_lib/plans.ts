/** Subscription plans — shared by marketing pricing and platform billing. */

export type Plan = {
  id: "free" | "plus" | "family";
  name: string;
  price: number; // USD / month
  tagline: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Companion",
    price: 0,
    tagline: "Meet KLER and get started",
    features: [
      "General KLER companion",
      "Daily reminders",
      "1 family member",
      "Community support",
    ],
    cta: "Start free",
  },
  {
    id: "plus",
    name: "Plus",
    price: 12,
    tagline: "Everyday guidance & care",
    features: [
      "Guide, Learn & Explore modes",
      "Medication support",
      "Up to 4 family members",
      "Priority support",
      "Vision recognition",
    ],
    cta: "Choose Plus",
    featured: true,
  },
  {
    id: "family",
    name: "Family",
    price: 29,
    tagline: "Full ecosystem for the whole family",
    features: [
      "Everything in Plus",
      "KLER Smart Glasses ready",
      "Emergency detection",
      "Unlimited family members",
      "Healthcare provider connect",
      "24/7 care line",
    ],
    cta: "Choose Family",
  },
];

export function planById(id: string): Plan | undefined {
  return plans.find((p) => p.id === id);
}
