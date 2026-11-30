import React from 'react';
import { Link } from 'react-router-dom';
import { BASKET_CTA_LABEL, BASKET_CTA_PATH } from '../../data/baskets';

/**
 * Regular-plan distribution note — shown on basket pages only.
 * No unlock / per-basket pricing: baskets are illustrations.
 */
export default function PlanPricingBanner() {
  return (
    <div className="an-plan-pricing an-plan-pricing--baskets">
      <article className="an-plan-card an-plan-card--regular">
        <div className="an-plan-card__head">
          <h3>Regular plan</h3>
          <p className="an-plan-card__price">₹0 platform fee</p>
        </div>
        <p className="an-plan-card__note">
          Invest in regular mutual fund plans through Anupaat Nivesh as your Mutual Fund Distributor. We earn commission
          from AMCs on regular-plan investments — <strong>no separate charge</strong> from you for research on this
          site.
        </p>
        <ul className="an-plan-card__features">
          <li>Free fund discovery &amp; comparison</li>
          <li>Execution via ARN / existing RM process</li>
        </ul>
        <div className="an-plan-card__footer">
          <Link to={BASKET_CTA_PATH} className="btn an-plan-card__btn">
            {BASKET_CTA_LABEL}
          </Link>
          <p className="an-plan-card__cta-hint">Free call, no charges</p>
        </div>
      </article>
    </div>
  );
}
