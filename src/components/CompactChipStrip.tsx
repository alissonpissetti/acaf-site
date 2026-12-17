import { useState } from 'react';

type Props = {
  ariaLabel: string;
  lead: string;
  items: readonly string[];
  initialCount?: number;
  moreLabel: (remaining: number) => string;
  accentLabel: string;
};

export function CompactChipStrip({
  ariaLabel,
  lead,
  items,
  initialCount = 8,
  moreLabel,
  accentLabel,
}: Props) {
  const [expanded, setExpanded] = useState(false);
  const remaining = items.length - initialCount;
  const visible = expanded || remaining <= 0 ? items : items.slice(0, initialCount);

  return (
    <section className="site-container site-modalities" aria-label={ariaLabel}>
      <strong>{lead}</strong>
      {visible.map((item) => (
        <span key={item} className="site-chip">
          {item}
        </span>
      ))}
      {remaining > 0 ? (
        <button
          type="button"
          className="site-chip site-chip--toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? 'ver menos' : moreLabel(remaining)}
        </button>
      ) : null}
      <span className="site-chip site-chip--lime">{accentLabel}</span>
    </section>
  );
}
