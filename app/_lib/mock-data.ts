/**
 * Demo data for the KLER platform. In production these come from the
 * companion services / billing / observability backends. Values are static
 * so the UI renders deterministically (no Date()/random — avoids hydration drift).
 */

import { planById, type Plan } from "./plans";

/* ---------- subscription user ---------- */

export const currentUser = {
  name: "Aria Chen",
  email: "aria@example.com",
  initials: "AC",
  role: "owner",
  joined: "Mar 2025",
  familyMembers: 3,
};

// Family members. `role` is a key the settings page maps to a localized label.
export const familyMembers = [
  { name: "Aria Chen", role: "owner" as const, initials: "AC" },
  { name: "David Chen", role: "member" as const, initials: "DC" },
  { name: "Grandpa Chen", role: "careRecipient" as const, initials: "GC" },
];

export const subscription = {
  plan: planById("plus") as Plan,
  status: "active" as "active" | "past_due" | "canceled",
  renewsOn: "12 Jul 2026",
  seatsUsed: 3,
  seatsTotal: 4,
  card: { brand: "Visa", last4: "4242", exp: "08/28" },
};

export const usageThisMonth = [
  { label: "Companion sessions", value: 482, cap: 1000, unit: "" },
  { label: "Vision recognitions", value: 1264, cap: 2000, unit: "" },
  { label: "Medication reminders", value: 96, cap: 200, unit: "" },
];

// 14-day companion activity (sessions/day) for the sparkline.
export const activitySeries = [
  12, 18, 15, 22, 19, 28, 24, 31, 27, 34, 29, 38, 33, 41,
];

export const companionModes = [
  { name: "Guide", share: 38, icon: "compass" as const },
  { name: "Care", share: 27, icon: "heart" as const },
  { name: "Learn", share: 21, icon: "book" as const },
  { name: "Explore", share: 14, icon: "spark" as const },
];

export const devices = [
  {
    name: "KLER Glasses — Aria",
    type: "Smart Glasses",
    status: "ok" as const,
    battery: 82,
    lastSync: "2 min ago",
    firmware: "2.4.1",
  },
  {
    name: "iPhone 16 — Aria",
    type: "Mobile app",
    status: "ok" as const,
    battery: 64,
    lastSync: "just now",
    firmware: "app 6.2",
  },
  {
    name: "KLER Glasses — Dad",
    type: "Smart Glasses",
    status: "warn" as const,
    battery: 12,
    lastSync: "3 h ago",
    firmware: "2.3.0",
  },
];

export const invoices = [
  { id: "INV-2026-006", date: "12 Jun 2026", amount: 12, status: "Paid" },
  { id: "INV-2026-005", date: "12 May 2026", amount: 12, status: "Paid" },
  { id: "INV-2026-004", date: "12 Apr 2026", amount: 12, status: "Paid" },
  { id: "INV-2026-003", date: "12 Mar 2026", amount: 0, status: "Trial" },
];

/* ---------- admin / monitoring ---------- */

export const adminKpis = [
  {
    label: "Active subscribers",
    value: "48,210",
    delta: "+3.4%",
    trend: "up" as const,
  },
  { label: "MRR", value: "$612k", delta: "+5.1%", trend: "up" as const },
  { label: "Churn (30d)", value: "1.8%", delta: "-0.3%", trend: "up" as const },
  { label: "Avg. NPS", value: "72", delta: "+4", trend: "up" as const },
];

// 12-month MRR ($k) for the bar chart.
export const mrrSeries = [
  { month: "Jul", value: 421 },
  { month: "Aug", value: 438 },
  { month: "Sep", value: 455 },
  { month: "Oct", value: 470 },
  { month: "Nov", value: 489 },
  { month: "Dec", value: 511 },
  { month: "Jan", value: 524 },
  { month: "Feb", value: 540 },
  { month: "Mar", value: 561 },
  { month: "Apr", value: 578 },
  { month: "May", value: 596 },
  { month: "Jun", value: 612 },
];

// Colors reference design tokens (SVG stroke can't take Tailwind classes).
export const planMix = [
  { name: "Companion (Free)", share: 41, color: "var(--color-lavender)" },
  { name: "Plus", share: 39, color: "var(--color-galaxy)" },
  { name: "Family", share: 20, color: "var(--color-mint)" },
];

/**
 * Plan economics for the revenue view. `revenueShare` is the slice of total
 * MRR each plan contributes — this is what BOTH the revenue donut and the
 * ARPU list are driven from, so the two visuals stay consistent (the admin
 * overview donut uses `planMix`, which is the subscriber-count mix instead).
 */
export const planEconomics = [
  {
    name: "Family",
    arpu: 29,
    revenueShare: 62,
    color: "var(--color-mint)",
  },
  {
    name: "Plus",
    arpu: 12,
    revenueShare: 31,
    color: "var(--color-galaxy)",
  },
  {
    name: "Companion (Free)",
    arpu: 0,
    revenueShare: 7,
    color: "var(--color-lavender)",
  },
];

export const systemServices = [
  {
    name: "Companion API",
    status: "ok" as const,
    uptime: "99.99%",
    latency: "112 ms",
  },
  {
    name: "Vision pipeline",
    status: "ok" as const,
    uptime: "99.97%",
    latency: "240 ms",
  },
  {
    name: "Smart Glasses sync",
    status: "warn" as const,
    uptime: "99.81%",
    latency: "388 ms",
  },
  {
    name: "Billing service",
    status: "ok" as const,
    uptime: "100.0%",
    latency: "88 ms",
  },
  {
    name: "Notification service",
    status: "ok" as const,
    uptime: "99.95%",
    latency: "64 ms",
  },
];

export const recentSubscribers = [
  {
    name: "Noah Park",
    email: "noah@example.com",
    plan: "Family",
    status: "active" as const,
    mrr: 29,
  },
  {
    name: "Mia Wong",
    email: "mia@example.com",
    plan: "Plus",
    status: "active" as const,
    mrr: 12,
  },
  {
    name: "Leo Tan",
    email: "leo@example.com",
    plan: "Plus",
    status: "past_due" as const,
    mrr: 12,
  },
  {
    name: "Eva Lim",
    email: "eva@example.com",
    plan: "Companion",
    status: "active" as const,
    mrr: 0,
  },
  {
    name: "Kai Suzuki",
    email: "kai@example.com",
    plan: "Family",
    status: "canceled" as const,
    mrr: 0,
  },
];

export const liveEvents = [
  {
    time: "12:04",
    text: "New Family subscription — Singapore",
    level: "ok" as const,
  },
  {
    time: "12:01",
    text: "Glasses firmware 2.4.1 rolled out to 1,204 devices",
    level: "ok" as const,
  },
  {
    time: "11:58",
    text: "Sync latency above 350ms on AP-Southeast",
    level: "warn" as const,
  },
  {
    time: "11:52",
    text: "Payment retry succeeded — INV-2026-118",
    level: "ok" as const,
  },
  {
    time: "11:47",
    text: "Emergency detection alert resolved by family",
    level: "ok" as const,
  },
];
