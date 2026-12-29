const ICONS = {
  linkedin: { label: "LinkedIn", d: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" /></> },
  instagram: { label: "Instagram", d: <><rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></> },
};

export type PersonLinks = Partial<Record<keyof typeof ICONS, string>>;

/** Icons that open a person's own social profiles (links: content/blog-authors.json). */
export default function PersonSocial({ name, links }: { name: string; links?: PersonLinks }) {
  const keys = (Object.keys(ICONS) as (keyof typeof ICONS)[]).filter((k) => links?.[k]);
  if (!keys.length) return null;
  return (
    <ul className="person-social">
      {keys.map((k) => (
        <li key={k}>
          <a href={links![k]} aria-label={`${name} on ${ICONS[k].label}`} title={ICONS[k].label} target="_blank" rel="noopener">
            <svg aria-hidden="true" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{ICONS[k].d}</svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
