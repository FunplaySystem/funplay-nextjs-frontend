"use client";

import { useState } from "react";

const M = 0.3048;
/** half an inch, so that a site measured in metres is not refused for a rounding difference */
const SLACK = 0.042;

/** "Check your site": compares the visitor's site size with the safe play area (feet, longer side first). */
export default function SpaceCheck({ name, safe }: { name: string; safe: [number, number] }) {
  const [unit, setUnit] = useState<"ft" | "m">("ft");
  const [size, setSize] = useState({ a: "", b: "" });

  const change = (u: "ft" | "m") => {
    if (u === unit) return;
    const conv = (v: string) => (v && Number.isFinite(+v) ? String(+(u === "m" ? +v * M : +v / M).toFixed(2)) : v);
    setSize({ a: conv(size.a), b: conv(size.b) });
    setUnit(u);
  };
  const len = (n: number) => {
    if (unit === "m") return `${(Math.ceil(n * M * 100 - 1e-6) / 100).toFixed(2)} m`;
    const t = Math.ceil(n * 12 - 1e-6);
    const f = Math.floor(t / 12);
    const i = t % 12;
    return `${f ? `${f}'` : ""}${i ? `${i}"` : ""}`;
  };
  const k = unit === "m" ? M : 1;
  const site = [+size.a / k, +size.b / k].sort((x, y) => y - x);
  let head = "Enter both sizes";
  let text = `${name} needs at least ${len(safe[0])} x ${len(safe[1])}.`;
  if (site[1] > 0) {
    const gap = safe.map((n, i) => (n - site[i] > SLACK ? n - site[i] : 0));
    if (!gap[0] && !gap[1]) {
      head = `Yes, ${name} fits`;
      text = "The full safe play area fits inside this space.";
    } else {
      head = "Not quite enough room";
      text = `You need ${[gap[0] ? `${len(gap[0])} more on the longer side` : "", gap[1] ? `${len(gap[1])} more on the shorter side` : ""].filter(Boolean).join(" and ")}. Tell us your site size and we can suggest something smaller.`;
    }
  }
  return (
    <form className="pp-check" onSubmit={(e) => e.preventDefault()}>
      <h3 className="alt-font">Check your site</h3>
      <p>Enter the clear, level area you have.</p>
      <fieldset aria-label="Units">
        <label><input type="radio" name="unit" checked={unit === "ft"} onChange={() => change("ft")} />Feet</label>
        <label><input type="radio" name="unit" checked={unit === "m"} onChange={() => change("m")} />Metres</label>
      </fieldset>
      <div className="pp-two">
        <label className="pp-field">Length<input type="number" min="0" step="any" inputMode="decimal" value={size.a} onChange={(e) => setSize({ ...size, a: e.target.value })} /></label>
        <label className="pp-field">Width<input type="number" min="0" step="any" inputMode="decimal" value={size.b} onChange={(e) => setSize({ ...size, b: e.target.value })} /></label>
      </div>
      <p className="pp-answer" aria-live="polite"><b className="alt-font">{head}</b>{text}</p>
    </form>
  );
}
