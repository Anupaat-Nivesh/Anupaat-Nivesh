import React from 'react';
import { Link } from 'react-router-dom';
import { BASKET_CTA_LABEL, BASKET_CTA_PATH } from '../../data/baskets';
import BasketIllustrationTag from '../basket/BasketIllustrationTag';

export default function BasketInvestSidebar({ basket }) {
  return (
    <aside className="an-invest-sidebar an-basket-checkout-sidebar">
      <div className="an-unlock-panel">
        <BasketIllustrationTag />
        <h3 className="an-unlock-panel__title">Discuss {basket.name}</h3>
        <p className="an-sb-muted">
          This basket illustrates how a portfolio can be spread across fund categories. Speak with us to understand
          what may suit your goals and how regular-plan investing works.
        </p>
        <Link to={BASKET_CTA_PATH} className="an-unlock-pay-btn" style={{ textAlign: 'center', textDecoration: 'none' }}>
          {BASKET_CTA_LABEL}
        </Link>
        <p className="an-unlock-footnote">Free call, no charges.</p>
      </div>
    </aside>
  );
}
