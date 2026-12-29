"use client";

import { useState } from "react";

const M = 0.3048;
/** half an inch, so that a site measured in metres is not refused for a rounding difference */
const SLACK = 0.042;
const FIRST = 10;

type Row = { href: string; name: string; age?: string; people?: string; safe?: [number, number]; safeLabel?: string };

/** The visitor types the size of the site; models that fit move to the top, largest first. */
export default function RangeFit({ rows }: { rows: Row[] }) {
  const [unit, setUnit] = useState<"ft" | "m">("ft");
  const [size, setSize] = useState({ a: "", b: "" });
  const [all, setAll] = useState(false);

  const change = (u: "ft" | "m") => {
    if (u === unit) return;
    const conv = (v: string) => (v && Number.isFinite(+v) ? String(+(u === "m" ? +v * M : +v / M).toFixed(2)) : v);
    setSize({ a: conv(size.a), b: conv(size.b) });
    setUnit(u);
  };
  const k = unit === "m" ? M : 1;
  const site = [+size.a / k, +size.b / k].sort((x, y) => y - x);
  const asked = site[1] > 0;
  const fits = (r: Row) => !!r.safe && r.safe[0] - site[0] <= SLACK && r.safe[1] - site[1] <= SLACK;
  const yes = asked ? rows.filter(fits).reverse() : [];
  const list = asked ? [...yes, ...rows.filter((r) => !fits(r))] : rows;
  const shown = all || list.length <= FIRST + 2 ? list : list.slice(0, FIRST);
  const label = (r: Row) => (!r.safeLabel ? "" : unit === "ft" || !r.safe ? r.safeLabel : r.safe.map((n) => (Math.ceil(n * M * 100 - 1e-6) / 100).toFixed(2)).join(" x ") + " m");
  const people = rows.some((r) => r.people);
  const sized = rows.filter((r) => r.safe).length;

  return (
    <>
      <form className="pr-site" onSubmit={(e) => e.preventDefault()}>
        <h3 className="alt-font">Your site</h3>
        <label className="pp-field">Length<input type="number" min="0" step="any" inputMode="decimal" value={size.a} onChange={(e) => setSize({ ...size, a: e.target.value })} /></label>
        <label className="pp-field">Width<input type="number" min="0" step="any" inputMode="decimal" value={size.b} onChange={(e) => setSize({ ...size, b: e.target.value })} /></label>
        <fieldset aria-label="Units">
          <label><input type="radio" name="unit" checked={unit === "ft"} onChange={() => change("ft")} />Feet</label>
          <label><input type="radio" name="unit" checked={unit === "m"} onChange={() => change("m")} />Metres</label>
        </fieldset>
        <p aria-live="polite">{!asked ? "Enter the clear, level area you have." : yes.length ? `${yes.length} of ${sized} fit${yes.length === 1 && sized !== 1 ? "s" : ""} your site.` : "None of these fit. Send us your site size and we will suggest something smaller."}</p>
      </form>
      <table className="pr-table">
        <thead><tr><th scope="col">Model</th>{people ? <th scope="col" className="pr-wide">Children at a time</th> : null}<th scope="col">Safe play area</th>{asked ? <th scope="col">Your site</th> : null}</tr></thead>
        <tbody>
          {shown.map((r) => {
            const ok = asked && fits(r);
            return (
              <tr key={r.href} className={asked && r.safe ? (ok ? "pr-yes" : "pr-no") : undefined}>
                <th scope="row"><a href={r.href}>{r.name}</a>{r.age ? <small>{r.age}</small> : null}</th>
                {people ? <td className="pr-wide">{r.people ?? "-"}</td> : null}
                <td>{label(r) || "Confirmed with your layout drawing"}</td>
                {asked ? <td>{!r.safe ? "Ask us" : ok ? "Fits" : "Too large"}</td> : null}
              </tr>
            );
          })}
        </tbody>
      </table>
      {shown.length < list.length ? <p className="pr-all"><button type="button" className="pp-btn pp-line" onClick={() => setAll(true)}>Show all {list.length} models</button></p> : null}
    </>
  );
}
