/** Slide viewport copies of the page, keeping the real navigation fixed. */
export function slideSection(navigate: () => void, down: boolean): () => void {
  const main = document.querySelector<HTMLElement>("main");
  if (!main) {
    navigate();
    return () => {};
  }

  const header = document.querySelector<HTMLElement>(".section-navigation-header");
  const top = Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
  const overlay = document.createElement("div");
  overlay.setAttribute("aria-hidden", "true");
  overlay.setAttribute("data-section-slide", "");
  overlay.inert = true;
  Object.assign(overlay.style, {
    position: "fixed", top: top + "px", left: "0", right: "0", bottom: "0",
    overflow: "hidden", pointerEvents: "none", zIndex: "45", background: "#fff"
  });

  function snapshot() {
    const rect = main!.getBoundingClientRect();
    const frame = document.createElement("div");
    Object.assign(frame.style, {
      position: "absolute", inset: "0", overflow: "hidden", background: "#fff",
      willChange: "transform"
    });
    const copy = main!.cloneNode(true) as HTMLElement;
    copy.removeAttribute("id");
    copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
    Object.assign(copy.style, {
      position: "absolute", top: (rect.top - top) + "px", left: rect.left + "px",
      width: rect.width + "px", margin: "0", zIndex: "0"
    });
    frame.appendChild(copy);
    return frame;
  }

  const outgoing = snapshot();
  overlay.appendChild(outgoing);
  document.body.appendChild(overlay);
  navigate();
  const incoming = snapshot();
  overlay.appendChild(incoming);

  const direction = down ? 1 : -1;
  incoming.style.transform = "translateY(" + direction * 100 + "%)";
  let frame = 0;
  let start: number | undefined;
  const cleanup = () => {
    cancelAnimationFrame(frame);
    overlay.remove();
  };
  const tick = (time: number) => {
    if (start === undefined) start = time;
    const t = Math.min(1, (time - start) / 720);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    outgoing.style.transform = "translateY(" + (-direction * eased * 100) + "%)";
    incoming.style.transform = "translateY(" + (direction * (1 - eased) * 100) + "%)";
    if (t < 1) frame = requestAnimationFrame(tick);
    else cleanup();
  };
  frame = requestAnimationFrame(tick);
  return cleanup;
}
