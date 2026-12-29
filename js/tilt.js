/* Micro-interacción 3D ligera (sin dependencias, respeta prefers-reduced-motion) */
(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (reducedMotion || !finePointer) return;

  // 1. Inclinación sutil en tarjetas y lámina hero ([data-tilt])
  document.querySelectorAll("[data-tilt]").forEach((el) => {
    const maxDeg = Number(el.dataset.tiltMax) || 4.5;
    let raf = 0;

    el.addEventListener("pointermove", (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty("--rx", `${(-py * maxDeg * 2).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(px * maxDeg * 2).toFixed(2)}deg`);
      });
    }, { passive: true });

    el.addEventListener("pointerleave", () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
    });
  });

  // 2. Respuesta 3D suave en piezas LEGO flotantes del hero
  const stage = document.querySelector("[data-hero-stage]");
  if (!stage) return;

  let stageRaf = 0;
  window.addEventListener("pointermove", (e) => {
    if (stageRaf) return;
    stageRaf = requestAnimationFrame(() => {
      stageRaf = 0;
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      stage.style.setProperty("--mx", `${(nx * 14).toFixed(2)}deg`);
      stage.style.setProperty("--my", `${(-ny * 12).toFixed(2)}deg`);
    });
  }, { passive: true });
})();
