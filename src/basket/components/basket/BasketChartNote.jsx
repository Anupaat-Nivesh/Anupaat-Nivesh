import React from 'react';
import { BASKET_CHART_NOTE } from '../../data/baskets';

/** Note placed directly under any NAV / chart / return figure. */
export default function BasketChartNote({ className = '' }) {
  return <p className={`an-basket-chart-note ${className}`.trim()}>{BASKET_CHART_NOTE}</p>;
}
