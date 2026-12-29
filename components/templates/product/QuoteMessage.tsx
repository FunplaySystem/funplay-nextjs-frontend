"use client";

import { useEffect, useRef } from "react";

/** Message box of the quote form. "Get a quote" on a product card adds that product, unless the visitor has changed the text. */
export default function QuoteMessage({ id, name, range }: { id: string; name: string; range?: boolean }) {
  const box = useRef<HTMLTextAreaElement>(null);
  const start = `I would like a quote for ${name}.`;
  useEffect(() => {
    let auto = start;
    const onClick = (e: MouseEvent) => {
      const q = (e.target as HTMLElement).closest<HTMLElement>("[data-q]")?.dataset.q;
      const t = box.current;
      if (q && t && t.value === auto) t.value = auto = range ? `I would like a quote for ${q}.` : `I would like a quote for ${name} and ${q}.`;
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [name, range, start]);
  return <textarea id={id} ref={box} name="comment" rows={4} maxLength={300} minLength={5} required defaultValue={start} />;
}
