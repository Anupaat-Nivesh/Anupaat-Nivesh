import React from 'react';
import { BASKET_ILLUSTRATION_TAG } from '../../data/baskets';

/** "Illustration only — not a recommendation" pill for every basket card / detail page. */
export default function BasketIllustrationTag({ className = '' }) {
  return <span className={`an-basket-illustration-tag ${className}`.trim()}>{BASKET_ILLUSTRATION_TAG}</span>;
}
