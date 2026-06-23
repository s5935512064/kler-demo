"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { Icon, type IconName } from "./icons";

/**
 * KlerMascotStage — interactive 2.5D companion stage.
 *
 * A click-driven mode switcher (Guide / Learn / Explore / Care) that crossfades
 * the mascot, its floating gear and ambient FX, with always-on micro-interactions
 * (breathing, pointer parallax, cursor glow) so it reads as a living companion,
 * not a slideshow. Presentational + self-contained: it owns only the active-mode
 * state and the layer rendering, so the PNG stack can later be swapped for a
 * WebGL/<Canvas> scene with no change to the home page that renders it.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

export type MascotMode = {
  id: string;
  label: string;
  name: string;
  desc: string;
  icon: IconName;
  mascot: string;
};

export function KlerMascotStage({ modes }: { modes: MascotMode[] }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);

  // Pointer parallax — normalized −0.5..0.5, smoothed by a spring.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 120, damping: 20, mass: 0.4 };
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);
  // The per-mode mascot PNGs already include their gear (harness, cane, tablet…),
  // so the stage layers the mascot over ambient FX rather than a separate gear
  // image. Mascot gets a gentle parallax; FX drifts opposite for depth.
  const mascotX = useTransform(sx, (v) => v * 9);
  const mascotY = useTransform(sy, (v) => v * 9);
  const fxX = useTransform(sx, (v) => v * -14);
  const fxY = useTransform(sy, (v) => v * -14);
  const glowX = useTransform(sx, (v) => v * 220);
  const glowY = useTransform(sy, (v) => v * 320);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const last = modes.length - 1;
    let next = active;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    else return;
    e.preventDefault();
    setActive(next);
    tabsRef.current[next]?.focus();
  };

  const current = modes[active];

  return (
    <div className="mt-12 grid items-center gap-10 lg:mt-14 lg:grid-cols-2 lg:gap-16">
      {/* Controls + copy */}
      <div className="order-2 lg:order-1">
        <div
          role="tablist"
          aria-labelledby="companions-h"
          onKeyDown={onKey}
          className="flex flex-wrap gap-2.5"
        >
          {modes.map((m, i) => {
            const selected = i === active;
            return (
              <button
                key={m.id}
                ref={(el) => {
                  tabsRef.current[i] = el;
                }}
                role="tab"
                id={`mode-tab-${m.id}`}
                aria-selected={selected}
                aria-controls="mode-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(i)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  selected
                    ? "bg-galaxy text-white shadow-soft"
                    : "bg-white text-navy-soft ring-1 ring-border hover:text-galaxy-700 hover:ring-galaxy/40"
                }`}
              >
                <Icon name={m.icon} size={16} />
                {m.label}
              </button>
            );
          })}
        </div>

        <div
          id="mode-panel"
          role="tabpanel"
          aria-labelledby={`mode-tab-${current.id}`}
          aria-live="polite"
          className="mt-7"
        >
          <h3 className="font-display text-2xl font-bold tracking-tight text-navy">
            {current.name}
          </h3>
          <p className="mt-3 max-w-md text-base leading-7 text-muted">
            {current.desc}
          </p>
        </div>
      </div>

      {/* Stage (decorative — meaning lives in the tablist/panel above) */}
      <div className="order-1 lg:order-2">
        <div
          aria-hidden
          data-testid="kler-stage"
          onPointerMove={reduce ? undefined : onMove}
          onPointerLeave={reduce ? undefined : onLeave}
          className="relative mx-auto aspect-[2/3] w-full max-w-[340px] sm:max-w-[400px]"
        >
          {/* Ambient aurora + halo (parallax, opposite direction for depth) */}
          <motion.div
            style={reduce ? undefined : { x: fxX, y: fxY }}
            className="absolute inset-0"
          >
            <Image
              src="/assets/kler/fx/fx-aurora.png"
              alt=""
              fill
              sizes="(max-width: 640px) 80vw, 400px"
              className="object-contain opacity-70"
            />
          </motion.div>
          <motion.div
            style={reduce ? undefined : { x: fxX, y: fxY }}
            className="absolute inset-0"
          >
            <Image
              src="/assets/kler/fx/fx-glow-ring.png"
              alt=""
              fill
              sizes="(max-width: 640px) 80vw, 400px"
              className="object-contain opacity-80"
            />
          </motion.div>

          {/* Cursor-following galaxy glow */}
          {!reduce && (
            <motion.div
              style={{ x: glowX, y: glowY }}
              className="pointer-events-none absolute left-1/2 top-1/2 -ml-24 -mt-24 h-48 w-48 rounded-full bg-galaxy/25 blur-3xl"
            />
          )}

          {/* Mascot stack (crossfade + breathing + gentle parallax) */}
          <motion.div
            className="absolute inset-0"
            style={reduce ? undefined : { x: mascotX, y: mascotY }}
            animate={reduce ? undefined : { scale: [1, 1.012, 1] }}
            transition={
              reduce
                ? undefined
                : { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }
          >
            {modes.map((m, i) => (
              <motion.div
                key={m.id}
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: i === active ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
              >
                <Image
                  src={m.mascot}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 80vw, 400px"
                  className="object-contain object-bottom"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
