import { useLayoutEffect, useRef } from "react";

const useIsomorphicLayoutEffect = typeof window === "undefined" ? () => {} : useLayoutEffect;

/**
 * Keeps a short line of text on a single line by shrinking it slightly when it
 * would otherwise wrap (e.g. a heading that drops its last word onto a second line).
 *
 * The element's CSS sets the full size. If the text only overflows by a little
 * (it would need to shrink to no less than `minScale` of that size), the font size is
 * reduced just enough to fit. Longer text that would have to shrink further keeps
 * wrapping normally, so pair it with `text-balance` to avoid
 * a single word on the last line.
 */
export function useFitOneLine<T extends HTMLElement>(minScale = 0.75, content?: unknown) {
  const ref = useRef<T>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    let lastWidth = -1;

    const fit = () => {
      el.style.fontSize = "";
      const available = el.clientWidth;
      lastWidth = available;

      // Measure the single-line width out of flow, so grid and flex parents don't grow to fit it.
      const probe = document.createElement("span");
      probe.setAttribute("aria-hidden", "true");
      probe.style.cssText =
        "position:absolute;visibility:hidden;pointer-events:none;white-space:nowrap;width:max-content;left:0;top:0";
      probe.textContent = el.textContent;
      el.appendChild(probe);
      const natural = probe.getBoundingClientRect().width;
      probe.remove();

      if (natural <= available) return;

      const scale = available / natural;
      if (scale >= minScale) {
        const base = parseFloat(getComputedStyle(el).fontSize);
        el.style.fontSize = `${Math.floor(base * scale * 0.98 * 10) / 10}px`;
      }
    };

    fit();

    const observer = new ResizeObserver(() => {
      if (el.clientWidth !== lastWidth) fit();
    });
    observer.observe(el);
    void document.fonts?.ready.then(fit);

    return () => observer.disconnect();
  }, [minScale, content]);

  return ref;
}
