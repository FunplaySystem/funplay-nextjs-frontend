import SpaceCheck from "./SpaceCheck";

/** sizes in feet: the longer side first */
export type ProductSpaceProps = { name: string; area: [number, number]; safe: [number, number]; areaLabel: string; safeLabel: string; round?: boolean; leadText: string };

const ft = (n: number) => {
  const t = Math.round(n * 12);
  const i = t % 12;
  return `${Math.floor(t / 12) ? `${Math.floor(t / 12)}'` : ""}${i || t < 12 ? `${i}"` : ""}`;
};

/** Plan of the product and its safe play area, drawn to scale, with a check of the visitor's own site size. */
export default function ProductSpace(p: ProductSpaceProps) {
  const [L, W] = p.safe;
  const k = Math.min(560 / L, 400 / W);
  const w = L * k;
  const h = W * k;
  const x = (680 - 56 - w) / 2;
  const y = 48;
  const a = p.area[0] * k;
  const b = p.area[1] * k;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const inside = a > 190 && b > 44;
  const right = x + w + 24;
  return (
    <section className="pp-band pp-sky" id="space">
      <div className="pp-wrap">
        <h2 className="alt-font">Will it fit your space?</h2>
        <p className="pp-lead">{p.leadText}</p>
        <div className="pp-space">
          <figure className="pp-plan">
            <svg viewBox={`0 0 680 ${Math.round(h + y + 8)}`} role="img" aria-label={`Plan drawn to scale. ${p.name} covers ${p.areaLabel} inside a safe play area of ${p.safeLabel}.`}>
              {p.round ? (
                <>
                  <circle cx={cx} cy={cy} r={h / 2} fill="#fff" stroke="#d74951" strokeWidth="3" strokeDasharray="10 8" />
                  <circle cx={cx} cy={cy} r={b / 2} fill="#4c973a" />
                </>
              ) : (
                <>
                  <rect x={x} y={y} width={w} height={h} rx="10" fill="#fff" stroke="#d74951" strokeWidth="3" strokeDasharray="10 8" />
                  <rect x={cx - a / 2} y={cy - b / 2} width={a} height={Math.max(b, 4)} rx={Math.min(6, b / 2)} fill="#4c973a" />
                </>
              )}
              {inside ? <text x={cx} y={cy + 9} className="pp-on">{p.areaLabel}</text> : null}
              <path d={`M${x} 32H${x + w}M${x} 24V40M${x + w} 24V40${p.round ? "" : `M${right} ${y}V${y + h}M${right - 8} ${y}h16M${right - 8} ${y + h}h16`}`} stroke="#232323" strokeWidth="2" fill="none" />
              <text x={cx} y="20">{ft(L)}</text>
              {p.round ? null : <text transform={`translate(${right + 14} ${cy}) rotate(90)`}>{ft(W)}</text>}
            </svg>
            <figcaption>
              <span><i className="pp-key" />Product area: <b>{p.areaLabel}</b></span>
              <span><i className="pp-key pp-key-safe" />Safe play area: <b>{p.safeLabel}</b></span>
            </figcaption>
          </figure>
          <SpaceCheck name={p.name} safe={p.safe} />
        </div>
      </div>
    </section>
  );
}
