/**
 * Elemental basket catalog — sourced from config/fire|water|earth.js
 * Admin overrides merge at runtime (localStorage).
 */

import { elementalBaskets, ELEMENTAL_BASKET_IDS } from './config/index.js';

export const BASKET_IDS = ELEMENTAL_BASKET_IDS;

/** Public product name for FIRE · WATER · EARTH baskets. */
export const BASKET_PRODUCT_NAME = 'Mutual fund baskets';

/** Tag shown on every basket card and detail page. */
export const BASKET_ILLUSTRATION_TAG = 'Illustration only — not a recommendation';

/** Shown under any NAV / chart / return figure on basket pages. */
export const BASKET_CHART_NOTE =
  'Illustrative model portfolio built from category averages. Past performance is not indicative of future returns.';

/** Mandatory basket disclaimer (exact wording). */
export const BASKET_DISCLAIMER =
  'Mutual Fund investments are subject to market risks, read all scheme related documents carefully. The baskets on this page are illustrations of how a portfolio can be spread across fund categories; they are not recommendations or investment advice. Anupaat Nivesh is an AMFI-registered Mutual Fund Distributor (ARN-347085) and earns commission from Asset Management Companies on regular-plan investments made through it. Past performance is not indicative of future returns.';

/** Public CTA for baskets. */
export const BASKET_CTA_LABEL = 'Talk to Anupaat Nivesh';
export const BASKET_CTA_PATH = '/talk-to-us';

export const defaultBaskets = elementalBaskets;

export const futureBaskets = [
  { id: 'air', element: 'air', name: 'AIR', tagline: 'Tactical Opportunities', status: 'coming' },
  { id: 'metal', element: 'metal', name: 'METAL', tagline: 'Gold / Silver Tactical', status: 'coming' },
  { id: 'sky', element: 'sky', name: 'SKY', tagline: 'Global Diversification', status: 'coming' },
];

export function getBasketById(catalog, id) {
  return catalog.find((b) => b.id === id) || null;
}

export function mergeBasketCatalog(defaults, overrides) {
  if (!overrides || !overrides.length) return defaults.map((b) => ({ ...b }));
  const map = new Map(defaults.map((b) => [b.id, { ...b }]));
  overrides.forEach((o) => {
    if (!o.id) return;
    const cur = map.get(o.id);
    if (cur) map.set(o.id, { ...cur, ...o, metrics: { ...cur.metrics, ...o.metrics } });
  });
  return Array.from(map.values());
}
