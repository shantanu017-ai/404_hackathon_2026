"use client";

import { useEffect, useRef, useState } from "react";
import { CounterScene } from "@/components/counter-scene";
import { playBell } from "@/lib/sound";

const PIVOT = { x: 538, y: 268 };
const HEAT_MS = 1500;
const COOL_MS = 900;
const OPEN_DELAY_MS = 460;

type Props = {
  onOpen: () => void;
  className?: string;
};

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

/**
 * The desk vignette and its one flourish: carry the lamp's light to the seal
 * and hold it until the wax gives. Driven imperatively — no re-renders while
 * the pointer moves — and fully optional, since the button beside it works.
 */
export function CounterDesk({ onOpen, className = "" }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lightRef = useRef<HTMLDivElement>(null);
  const dimRef = useRef<HTMLDivElement>(null);
  const [rang, setRang] = useState(false);
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;

  useEffect(() => {
    const wrap = wrapRef.current;
    const light = lightRef.current;
    const dim = dimRef.current;
    if (!wrap || !light || !dim) return;
    const desk: HTMLDivElement = wrap;
    const pool: HTMLDivElement = light;
    const veil: HTMLDivElement = dim;

    const svg = desk.querySelector("svg") as SVGSVGElement | null;
    const shade = desk.querySelector("#lamp-shade");
    const seal = desk.querySelector("#seal") as SVGGraphicsElement | null;
    const bell = desk.querySelector("#bell") as SVGGElement | null;
    const bellBody = desk.querySelector("#bell-body") as SVGGElement | null;

    let running = false;
    let active = false;
    let near = false;
    let heat = 0;
    let opened = false;
    let frame = 0;
    let timer = 0;
    let last = 0;

    function step(now: number) {
      const dt = Math.min(64, now - (last || now));
      last = now;

      heat =
        active && near
          ? Math.min(1, heat + dt / HEAT_MS)
          : Math.max(0, heat - dt / COOL_MS);
      desk.style.setProperty("--heat", heat.toFixed(3));

      if (heat >= 1 && !opened) {
        opened = true;
        active = false;
        pool.style.opacity = "0";
        veil.style.opacity = "0";
        desk.classList.add("is-open");
        timer = window.setTimeout(() => onOpenRef.current(), OPEN_DELAY_MS);
        running = false;
        return;
      }

      if (!active && heat <= 0) {
        running = false;
        return;
      }

      frame = requestAnimationFrame(step);
    }

    function start() {
      if (running || opened) return;
      running = true;
      last = 0;
      frame = requestAnimationFrame(step);
    }

    function aim(event: PointerEvent) {
      if (opened) return;
      active = true;
      near = false;

      const rect = desk.getBoundingClientRect();
      const half = pool.offsetWidth / 2;
      pool.style.transform = `translate3d(${event.clientX - rect.left - half}px, ${
        event.clientY - rect.top - half
      }px, 0)`;
      pool.style.opacity = "1";
      veil.style.opacity = "1";

      const ctm = svg?.getScreenCTM();
      if (svg && shade && ctm) {
        const point = svg.createSVGPoint();
        point.x = event.clientX;
        point.y = event.clientY;
        const local = point.matrixTransform(ctm.inverse());
        const tilt = Math.atan2(PIVOT.x - local.x, local.y - PIVOT.y) * (180 / Math.PI);
        shade.setAttribute(
          "transform",
          `rotate(${clamp(tilt, -14, 26)} ${PIVOT.x} ${PIVOT.y})`,
        );
      }

      if (seal) {
        const box = seal.getBoundingClientRect();
        const dx = event.clientX - (box.left + box.width / 2);
        const dy = event.clientY - (box.top + box.height / 2);
        near = Math.hypot(dx, dy) < Math.max(36, box.width * 0.8);
      }

      start();
    }

    function leave() {
      active = false;
      near = false;
      pool.style.opacity = "0";
      veil.style.opacity = "0";
      shade?.setAttribute("transform", `rotate(0 ${PIVOT.x} ${PIVOT.y})`);
      if (!opened) start();
    }

    function ringBell() {
      if (!bellBody) return;
      bellBody.classList.remove("is-ringing");
      void bellBody.getBoundingClientRect();
      bellBody.classList.add("is-ringing");
      playBell();
      setRang(true);
    }

    function onBellKey(event: KeyboardEvent) {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      ringBell();
    }

    wrap.addEventListener("pointermove", aim);
    wrap.addEventListener("pointerdown", aim);
    wrap.addEventListener("pointerleave", leave);
    wrap.addEventListener("pointercancel", leave);
    bell?.addEventListener("click", ringBell);
    bell?.addEventListener("keydown", onBellKey);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      wrap.removeEventListener("pointermove", aim);
      wrap.removeEventListener("pointerdown", aim);
      wrap.removeEventListener("pointerleave", leave);
      wrap.removeEventListener("pointercancel", leave);
      bell?.removeEventListener("click", ringBell);
      bell?.removeEventListener("keydown", onBellKey);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`desk relative select-none overflow-hidden border border-ink/10 bg-paper-deep/50 [touch-action:pan-y] ${className}`}
    >
      <CounterScene />
      <div ref={dimRef} aria-hidden="true" className="desk-dim" />
      <div ref={lightRef} aria-hidden="true" className="desk-light" />
      <p
        aria-live="polite"
        className="desk-hint mt-1 border-t border-dashed border-ink/10 pt-2 text-center text-[11px] tracking-[0.01em] text-ink-soft/80 sm:text-[12px]"
      >
        {rang
          ? "The bell rings. Nobody comes. The letter is still yours to open."
          : "Move the lamp\u2019s light onto the seal and hold it \u2014 or ring the bell. The button works too."}
      </p>
    </div>
  );
}