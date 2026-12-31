"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function smoothScrollToTop(): void {
  if (typeof window === "undefined") {
    return;
  }
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: prefersReducedMotion() ? "auto" : "smooth",
  });
}

/**
 * Keeps route navigation returning the viewport to y = 0 with smooth motion,
 * including repeated clicks on the current route (e.g. brand logo on home).
 */
export function ScrollToTopOnRoute() {
  const pathname = usePathname();

  useEffect(() => {
    // Hash targets (e.g. /en#sandbox) are handled by the browser's anchor scroll.
    if (window.location.hash) {
      return;
    }
    smoothScrollToTop();
  }, [pathname]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) {
        return;
      }

      if (anchor.target && anchor.target !== "_self") {
        return;
      }

      if (anchor.hasAttribute("download")) {
        return;
      }

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#")) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin || url.hash) {
        return;
      }

      // Same-route clicks and cross-route clicks both start a smooth return
      // to the top; the pathname effect above acts as the safety net.
      smoothScrollToTop();
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
