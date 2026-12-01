"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect } from "react";
import { isHomePath } from "@/lib/utils/isHomePath";
import { normalizePathname } from "@/lib/utils/normalizePathname";

function hidePageHeroes() {
  document.querySelectorAll<HTMLElement>("[data-page-hero]").forEach((el) => {
    el.hidden = true;
    el.style.setProperty("display", "none", "important");
  });
}

/**
 * Marca `html[data-route=home|page]` e, in home, nasconde eventuali
 * `[data-page-hero]` residui dalla navigazione precedente.
 * In capture sui link verso home: nasconde la bandiera prima del paint successivo.
 */
export function RouteDocumentState() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const root = document.documentElement;
    const home = isHomePath(pathname);
    root.dataset.route = home ? "home" : "page";

    if (!home) return;

    hidePageHeroes();
  }, [pathname]);

  useEffect(() => {
    const onClickCapture = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const start = e.target instanceof Element ? e.target : (e.target as Node).parentElement;
      const anchor = start?.closest("a[href]");
      if (!anchor) return;

      const raw = anchor.getAttribute("href");
      if (!raw || raw.startsWith("mailto:") || raw.startsWith("tel:") || raw.startsWith("javascript:")) return;

      let url: URL;
      try {
        url = new URL(raw, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (!isHomePath(normalizePathname(url.pathname))) return;
      if (isHomePath(window.location.pathname) && !document.querySelector("[data-page-hero]")) return;

      hidePageHeroes();
      window.scrollTo(0, 0);
    };

    document.addEventListener("click", onClickCapture, true);
    return () => document.removeEventListener("click", onClickCapture, true);
  }, []);

  return null;
}
