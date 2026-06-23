# Next.js App Router — Project Context

> Next.js 16 + App Router + TypeScript strict mode

---

<!-- ## Context Efficiency Policy (Claude + Gemini)

Use Gemini CLI as a read-only semantic search and summarization engine.

### Use Gemini when:
- Searching relevant files across large directories (>10 files)
- Identifying relationships between modules
- Summarizing large markdown/docs/logs
- Pre-filtering context before deeper analysis

### Workflow:
1. Use Gemini to retrieve candidate files (paths + relevance)
2. Validate and select only necessary files
3. Perform reasoning using selected context

### Do NOT use Gemini for:
- Writing or modifying code
- Executing logic or commands
- Making architectural decisions
- Final conclusions without validation

### Rules:
- Always verify Gemini output before acting
- Prefer minimal context over full directory reads
- Treat Gemini output as "hint", not truth -->

## Core Rules (ห้ามละเมิด)

- **Server-first**: ทุก component ใน `app/` เป็น RSC by default — ใช้ `'use client'` เฉพาะเมื่อจำเป็น
- **Push client down**: Client Components ต้องอยู่ล่างสุดของ tree เท่าที่ทำได้
- **No RSC import in Client**: ห้าม import Server Component เข้า Client Component — ส่งเป็น `children` แทน
- **No useEffect for data fetching**: ดึงข้อมูลใน Server Component เสมอ
- **Server Actions for mutations**: ใช้ Server Actions แทน Route Handlers สำหรับ form/mutation

---

## Server vs Client Components

### Server Component (default)

```tsx
// ✅ async/await ได้ตรงๆ
export default async function Page() {
  const data = await fetch("https://api.example.com/data", {
    cache: "no-store",
  }).then((res) => res.json());
  return <div>{data.title}</div>;
}
```

ใช้เมื่อ: fetch data, access DB, เก็บ sensitive keys, ไม่ต้องการ interactivity

### Client Component

```tsx
"use client";
// ✅ state, events, browser APIs
```

ใช้เมื่อ: onClick/onChange, useState/useEffect, browser APIs เท่านั้น

### Composition Pattern

```tsx
// ❌ BAD
"use client"
import ServerComp from "./ServerComp" // Error!

// ✅ GOOD — ส่งเป็น children
"use client"
export default function Wrapper({ children }: { children: React.ReactNode }) {
  return <div onClick={...}>{children}</div>
}
```

---

## File Structure

```
app/
├── layout.tsx          ← shared UI, state preserved on nav
├── page.tsx            ← route entry point
├── loading.tsx         ← Suspense boundary
├── error.tsx           ← Error boundary (must be 'use client')
├── not-found.tsx       ← 404 UI
├── (routes)/           ← Route group (ไม่กระทบ URL)
│   └── [slug]/         ← Dynamic route
│       └── page.tsx
└── api/                ← ใช้น้อย — prefer Server Actions

actions/[module]/       ← Server Actions ('use server')
components/             ← Shared components
hooks/                  ← Client hooks
types/                  ← TypeScript types
```

---

## Server Actions Pattern

```typescript
// actions/[module]/create-item.ts
"use server";

import { revalidatePath } from "next/cache";

export async function createItem(formData: FormData) {
  const title = formData.get("title");
  await db.items.insert({ title });
  revalidatePath("/items");
}
```

ดู full pattern ที่ `ai-dev-master/patterns/api-pattern.md`

---

## TypeScript Specifics

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Page",
};

// Next.js 15: params และ searchParams เป็น Promise
type Props = {
  params: Promise<{ id: string } | undefined>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Page({ params }: Props) {
  const { id } = (await params) ?? {};
  return <div>ID: {id}</div>;
}
```

---

## Performance Rules

- ใช้ `next/image` เสมอ — ห้ามใช้ `<img>` ตรงๆ
- ใช้ `next/link` เสมอ — ห้ามใช้ `<a>` สำหรับ internal links
- ใช้ `next/font` สำหรับ Google Fonts — ป้องกัน CLS

---

## Routing Quick Reference

| Pattern   | Folder        | ใช้เมื่อ                       |
| --------- | ------------- | ------------------------------ |
| Dynamic   | `[param]`     | single dynamic segment         |
| Catch-all | `[...slug]`   | multiple segments              |
| Optional  | `[[...slug]]` | optional segments              |
| Group     | `(group)`     | organize without URL change    |
| Parallel  | `@slot`       | conditional/parallel rendering |
| Intercept | `(..)folder`  | modal over full page           |

<!-- rtk-instructions v2 -->

# RTK (Rust Token Killer) - Token-Optimized Commands

## Golden Rule

**Always prefix commands with `rtk`**. If RTK has a dedicated filter, it uses it. If not, it passes through unchanged. This means RTK is always safe to use.

**Important**: Even in command chains with `&&`, use `rtk`:

```bash
# ❌ Wrong
git add . && git commit -m "msg" && git push

# ✅ Correct
rtk git add . && rtk git commit -m "msg" && rtk git push
```

## RTK Commands by Workflow

### Build & Compile (80-90% savings)

```bash
rtk cargo build         # Cargo build output
rtk cargo check         # Cargo check output
rtk cargo clippy        # Clippy warnings grouped by file (80%)
rtk tsc                 # TypeScript errors grouped by file/code (83%)
rtk lint                # ESLint/Biome violations grouped (84%)
rtk prettier --check    # Files needing format only (70%)
rtk next build          # Next.js build with route metrics (87%)
```

### Test (60-99% savings)

```bash
rtk cargo test          # Cargo test failures only (90%)
rtk go test             # Go test failures only (90%)
rtk jest                # Jest failures only (99.5%)
rtk vitest              # Vitest failures only (99.5%)
rtk playwright test     # Playwright failures only (94%)
rtk pytest              # Python test failures only (90%)
rtk rake test           # Ruby test failures only (90%)
rtk rspec               # RSpec test failures only (60%)
rtk test <cmd>          # Generic test wrapper - failures only
```

### Git (59-80% savings)

```bash
rtk git status          # Compact status
rtk git log             # Compact log (works with all git flags)
rtk git diff            # Compact diff (80%)
rtk git show            # Compact show (80%)
rtk git add             # Ultra-compact confirmations (59%)
rtk git commit          # Ultra-compact confirmations (59%)
rtk git push            # Ultra-compact confirmations
rtk git pull            # Ultra-compact confirmations
rtk git branch          # Compact branch list
rtk git fetch           # Compact fetch
rtk git stash           # Compact stash
rtk git worktree        # Compact worktree
```

Note: Git passthrough works for ALL subcommands, even those not explicitly listed.

### GitHub (26-87% savings)

```bash
rtk gh pr view <num>    # Compact PR view (87%)
rtk gh pr checks        # Compact PR checks (79%)
rtk gh run list         # Compact workflow runs (82%)
rtk gh issue list       # Compact issue list (80%)
rtk gh api              # Compact API responses (26%)
```

### JavaScript/TypeScript Tooling (70-90% savings)

```bash
rtk pnpm list           # Compact dependency tree (70%)
rtk pnpm outdated       # Compact outdated packages (80%)
rtk pnpm install        # Compact install output (90%)
rtk npm run <script>    # Compact npm script output
rtk npx <cmd>           # Compact npx command output
rtk prisma              # Prisma without ASCII art (88%)
```

### Files & Search (60-75% savings)

```bash
rtk ls <path>           # Tree format, compact (65%)
rtk read <file>         # Code reading with filtering (60%)
rtk grep <pattern>      # Search grouped by file (75%)
rtk find <pattern>      # Find grouped by directory (70%)
```

### Analysis & Debug (70-90% savings)

```bash
rtk err <cmd>           # Filter errors only from any command
rtk log <file>          # Deduplicated logs with counts
rtk json <file>         # JSON structure without values
rtk deps                # Dependency overview
rtk env                 # Environment variables compact
rtk summary <cmd>       # Smart summary of command output
rtk diff                # Ultra-compact diffs
```

### Infrastructure (85% savings)

```bash
rtk docker ps           # Compact container list
rtk docker images       # Compact image list
rtk docker logs <c>     # Deduplicated logs
rtk kubectl get         # Compact resource list
rtk kubectl logs        # Deduplicated pod logs
```

### Network (65-70% savings)

```bash
rtk curl <url>          # Compact HTTP responses (70%)
rtk wget <url>          # Compact download output (65%)
```

### Meta Commands

```bash
rtk gain                # View token savings statistics
rtk gain --history      # View command history with savings
rtk discover            # Analyze Claude Code sessions for missed RTK usage
rtk proxy <cmd>         # Run command without filtering (for debugging)
rtk init                # Add RTK instructions to CLAUDE.md
rtk init --global       # Add RTK to ~/.claude/CLAUDE.md
```

## Token Savings Overview

| Category         | Commands                       | Typical Savings |
| ---------------- | ------------------------------ | --------------- |
| Tests            | vitest, playwright, cargo test | 90-99%          |
| Build            | next, tsc, lint, prettier      | 70-87%          |
| Git              | status, log, diff, add, commit | 59-80%          |
| GitHub           | gh pr, gh run, gh issue        | 26-87%          |
| Package Managers | pnpm, npm, npx                 | 70-90%          |
| Files            | ls, read, grep, find           | 60-75%          |
| Infrastructure   | docker, kubectl                | 85%             |
| Network          | curl, wget                     | 65-70%          |

Overall average: **60-90% token reduction** on common development operations.

<!-- /rtk-instructions -->

## Modules (Domain Context)

โหลด 1 module ที่เกี่ยวข้องกับงาน — ห้ามโหลดพร้อมกันหลายตัว

| File                   | โดเมนที่ครอบคลุม                                          |
| ---------------------- | --------------------------------------------------------- |
| `modules/marketing.md` | Marketing pages (about, contact, features, pricing)       |
| `modules/platform.md`  | Platform features (billing, dashboard, devices, settings) |
