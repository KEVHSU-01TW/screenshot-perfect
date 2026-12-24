import { useEffect } from "react";

type MetaEntry = { name?: string; property?: string; content: string };

/**
 * Sets the document title and upserts <meta> tags for the lifetime of the
 * calling route. Mirrors the per-route `head()` meta arrays the app used
 * under TanStack Start's SSR head API, now applied client-side since pages
 * render only in the browser.
 *
 * Tags this hook adds are removed on unmount so navigating away restores the
 * tags the next page sets (or none, if the next page sets none for that key).
 */
export function useDocumentHead(options: { title?: string; meta?: MetaEntry[] }) {
  const { title, meta = [] } = options;

  useEffect(() => {
    const previousTitle = document.title;
    if (title) document.title = title;

    const addedElements: HTMLMetaElement[] = [];
    for (const entry of meta) {
      const selector = entry.name
        ? `meta[name="${entry.name}"]`
        : `meta[property="${entry.property}"]`;
      let el = document.head.querySelector<HTMLMetaElement>(selector);
      const existed = el !== null;
      if (!el) {
        el = document.createElement("meta");
        if (entry.name) el.setAttribute("name", entry.name);
        if (entry.property) el.setAttribute("property", entry.property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", entry.content);
      if (!existed) addedElements.push(el);
    }

    return () => {
      document.title = previousTitle;
      for (const el of addedElements) el.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, JSON.stringify(meta)]);
}
