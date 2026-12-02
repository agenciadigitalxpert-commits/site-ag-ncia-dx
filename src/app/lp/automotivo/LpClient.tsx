"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";

/** Número que conta até o valor quando entra na tela (sem animação para quem prefere menos movimento). */
export function CountUp({ value, prefix = "", suffix = "" }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1400;
        const step = (t: number) => {
          const p = Math.min(1, (t - start) / dur);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {n}
      {suffix}
    </span>
  );
}

/** CTA fixo e discreto no celular; some quando o formulário está na tela. */
export function StickyCta({ label, location }: { label: string; location: string }) {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const form = document.getElementById("diagnostico");
    const hero = document.getElementById("lp-topo");
    let formVisible = false;
    let heroVisible = true;
    const update = () => setHidden(formVisible || heroVisible);
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === form) formVisible = e.isIntersecting;
        if (e.target === hero) heroVisible = e.isIntersecting;
      }
      update();
    });
    if (form) io.observe(form);
    if (hero) io.observe(hero);
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden={hidden}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#090909]/90 p-3 backdrop-blur-md transition-transform duration-300 md:hidden ${hidden ? "translate-y-full" : "translate-y-0"}`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href="#diagnostico"
        tabIndex={hidden ? -1 : 0}
        onClick={() => track("cta_click", { cta_label: "sticky_mobile", cta_location: location, destination: "#diagnostico" })}
        className="flex min-h-12 w-full items-center justify-center rounded-[12px] bg-white text-[0.9375rem] font-semibold tracking-[0.02em] text-black"
      >
        {label}
      </a>
    </div>
  );
}
