"use client";

import { useEffect } from "react";

/**
 * Capa de ambiente para todo el sitio:
 *  - luces suaves de fondo (fijas, sin costo de animación)
 *  - "spotlight": las tarjetas con la clase .spotlight se iluminan siguiendo el mouse.
 * Un solo listener para toda la página en vez de uno por tarjeta.
 */
export default function AmbientEffects() {
  useEffect(() => {
    // En pantallas táctiles no hay hover: no hace falta seguir el puntero.
    if (!window.matchMedia("(hover: hover)").matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const update = () => {
      frame = 0;
      if (!last) return;
      const target = (last.target as Element | null)?.closest?.(".spotlight") as HTMLElement | null;
      if (!target) return;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--mx", `${last.clientX - rect.left}px`);
      target.style.setProperty("--my", `${last.clientY - rect.top}px`);
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(update);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      {/* Luz superior, como un reflector sobre el hero */}
      <div className="absolute left-1/2 top-[-30vh] h-[80vh] w-[120vw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,255,255,0.07),transparent)]" />
      {/* Luces laterales muy tenues que le dan profundidad al negro */}
      <div className="absolute -left-[20vw] top-[35vh] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(148,163,184,0.05),transparent)]" />
      <div className="absolute -right-[20vw] bottom-[-10vh] h-[70vh] w-[60vw] rounded-full bg-[radial-gradient(closest-side,rgba(203,213,225,0.04),transparent)]" />
      {/* Viñeta en los bordes */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55))]" />
    </div>
  );
}
