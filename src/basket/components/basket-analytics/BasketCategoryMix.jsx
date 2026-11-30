import React from 'react';

/**
 * Fund-category level view only (e.g. Flexi Cap 25%).
 * Scheme names, AMC names and scheme codes are intentionally never shown publicly.
 */
export default function BasketCategoryMix({ slices }) {
  if (!slices?.length) return null;
  return (
    <section id="basket-holdings" className="an-basket-holdings an-basket-holdings--unlocked">
      <h2 className="an-card-heading">Illustrative fund-category mix</h2>
      <p className="an-sb-muted">
        How this illustration is spread across mutual fund categories. Specific schemes are not shown.
      </p>
      <ul className="an-basket-holdings__list">
        {slices.map((s) => (
          <li key={s.label}>
            <span>{s.label}</span>
            <strong>{s.pct}%</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
