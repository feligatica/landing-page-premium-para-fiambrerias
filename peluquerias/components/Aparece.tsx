"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Muestra su contenido con una entrada suave la primera vez que se ve. */
export function Aparece({ children, demora = 0, className = "" }: { children: ReactNode; demora?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.visto = "";
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`aparece ${className}`} style={{ "--demora": `${demora}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}
