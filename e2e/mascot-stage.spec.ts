import { test, expect } from "@playwright/test";
import fs from "node:fs";

/**
 * Visual + CSS debug harness for the home-page KLER mascot stage.
 * Drives the real component in Chromium, asserts the layer CSS behaves
 * (aspect ratio, crossfade opacity, sized image boxes, a11y/keyboard),
 * and drops per-mode screenshots into e2e/screenshots for inspection.
 */

const MODES = ["guide", "learn", "explore", "care"] as const;
const SHOT_DIR = "e2e/screenshots";

const section = (page: import("@playwright/test").Page) =>
  page.locator("section", { has: page.locator("#companions-h") });

test.beforeAll(() => fs.mkdirSync(SHOT_DIR, { recursive: true }));

test.beforeEach(async ({ page }) => {
  await page.goto("/en");
  await page.locator("#companions-h").scrollIntoViewIfNeeded();
  // Push the section clear of the sticky header so screenshots aren't clipped.
  await page.evaluate(() => window.scrollBy(0, -110));
  await expect(page.getByRole("tablist")).toBeVisible();
  // Let the below-the-fold (lazy) layer images decode before we screenshot.
  await expect
    .poll(
      () =>
        page.evaluate(() =>
          Array.from(document.querySelectorAll('img[src*="mascot"]')).every(
            (i) => (i as HTMLImageElement).complete,
          ),
        ),
      { timeout: 15_000 },
    )
    .toBe(true);
});

test("renders four mode tabs with exactly one selected", async ({ page }) => {
  await expect(page.getByRole("tab")).toHaveCount(4);
  await expect(page.getByRole("tab", { selected: true })).toHaveCount(1);
  await expect(page.locator("#mode-tab-guide")).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("stage box keeps a ~2:3 aspect ratio and is visible", async ({ page }) => {
  const stage = page.getByTestId("kler-stage");
  await expect(stage).toBeVisible();
  const box = await stage.boundingBox();
  expect(box).toBeTruthy();
  const ratio = box!.width / box!.height;
  // 2:3 ≈ 0.667 — guard against a collapsed/distorted stage.
  expect(ratio).toBeGreaterThan(0.62);
  expect(ratio).toBeLessThan(0.72);
});

test("each layer image fills the stage (object-fit sane, no collapse)", async ({
  page,
}) => {
  const sizes = await page.evaluate(() => {
    const pick = (sel: string) =>
      Array.from(document.querySelectorAll(sel)).map((el) => {
        const r = el.getBoundingClientRect();
        return { w: Math.round(r.width), h: Math.round(r.height) };
      });
    return {
      mascots: pick('img[src*="mascot"]'),
      fx: pick('img[src*="fx-"]'),
    };
  });
  for (const group of [sizes.mascots, sizes.fx]) {
    expect(group.length).toBeGreaterThan(0);
    for (const { w, h } of group) {
      expect(w).toBeGreaterThan(0);
      expect(h).toBeGreaterThan(0);
    }
  }
});

test("clicking a mode crossfades: active layer opaque, others transparent", async ({
  page,
}) => {
  await page.locator("#mode-tab-explore").click();
  await expect(page.locator("#mode-tab-explore")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.waitForTimeout(800); // settle the 0.5s crossfade

  const layers = await page.evaluate(() => {
    const imgs = Array.from(
      document.querySelectorAll('img[src*="mascot"]'),
    ) as HTMLImageElement[];
    return imgs.map((img) => {
      const wrap = img.closest("div") as HTMLElement;
      const m = (img.getAttribute("src") || "").match(/kler-(\w+)\.png/);
      return {
        mode: m ? m[1] : "?",
        opacity: parseFloat(getComputedStyle(wrap).opacity),
      };
    });
  });
  const activeLayer = layers.find((l) => l.mode === "explore");
  expect(activeLayer?.opacity).toBeGreaterThan(0.9);
  for (const l of layers.filter((l) => l.mode !== "explore")) {
    expect(l.opacity).toBeLessThan(0.1);
  }
});

test("keyboard Arrow/Home/End drive the tablist", async ({ page }) => {
  await page.locator("#mode-tab-guide").focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#mode-tab-learn")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.keyboard.press("End");
  await expect(page.locator("#mode-tab-care")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await page.keyboard.press("Home");
  await expect(page.locator("#mode-tab-guide")).toHaveAttribute(
    "aria-selected",
    "true",
  );
});

test("capture a screenshot of every mode", async ({ page }, testInfo) => {
  const suffix = testInfo.project.name.includes("mobile") ? "mobile" : "desktop";
  for (const mode of MODES) {
    await page.locator(`#mode-tab-${mode}`).click();
    await expect(page.locator(`#mode-tab-${mode}`)).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await page.waitForTimeout(800);
    await section(page).screenshot({ path: `${SHOT_DIR}/${mode}-${suffix}.png` });
  }
});

test.describe("prefers-reduced-motion", () => {
  test.use({ reducedMotion: "reduce" });
  test("still switches instantly and renders", async ({ page }) => {
    await page.locator("#mode-tab-care").click();
    await expect(page.locator("#mode-tab-care")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await page.waitForTimeout(200);
    await section(page).screenshot({
      path: `${SHOT_DIR}/care-reduced-motion.png`,
    });
  });
});
