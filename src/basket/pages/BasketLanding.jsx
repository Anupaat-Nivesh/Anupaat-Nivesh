import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useBasketUser } from '../context/BasketUserContext';
import InvestSubNav from '../components/InvestSubNav';
import PlanPricingBanner from '../components/invest/PlanPricingBanner';
import ElementalIcon, { elementFromBasketId } from '../components/ElementalIcon';
import BasketIllustrationTag from '../components/basket/BasketIllustrationTag';
import BasketChartNote from '../components/basket/BasketChartNote';
import ComingSoonBaskets from '../components/basket/ComingSoonBaskets';
import InvestComplianceNote from '../components/basket/InvestComplianceNote';
import BasketPersonalitySection from '../components/basket-analytics/BasketPersonalitySection';
import BasketRecommendationWidget from '../components/basket-analytics/BasketRecommendationWidget';
import BasketTriCompareSection from '../components/basket-analytics/BasketTriCompareSection';
import { BASKET_CTA_LABEL, BASKET_CTA_PATH, BASKET_PRODUCT_NAME } from '../data/baskets';
import '../styles/basket-screener.css';
import '../styles/basket-cards.css';
import '../styles/basket-analytics.css';

function MiniBars() {
  const h = [40, 65, 45, 80, 55, 90, 70, 95, 75, 100, 85, 110];
  return (
    <div className="an-mini-bars">
      {h.map((height, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          animate={{ height: `${height}%` }}
          transition={{ delay: i * 0.04, duration: 0.5, ease: 'easeOut' }}
          className="an-mini-bars__bar"
          data-accent={i % 3 === 0}
        />
      ))}
    </div>
  );
}

export default function BasketLanding() {
  const { catalog } = useBasketUser();

  return (
    <div className="an-invest-sharp an-basket-landing">
      <InvestSubNav />

      <header className="an-basket-landing-hero">
        <div>
          <p className="an-basket-landing-eyebrow">{BASKET_PRODUCT_NAME} · Illustrations</p>
          <h1 className="an-sb-page-title">
            Model baskets.
            <br />
            <span className="section-heading-focus">See how a portfolio can be spread.</span>
          </h1>
          <p className="an-sb-muted">
            Explore illustrations of how a portfolio can be spread across mutual fund categories. No login required.
            These are illustrations, not recommendations.
          </p>
          <div className="an-hero-ctas">
            <a className="an-btn-primary" href="#baskets">
              Choose a basket
            </a>
            <Link to="/invest/risk-profile" className="an-btn-ghost">
              Take risk quiz
            </Link>
            <Link to="/screeners" className="an-btn-ghost">
              Market screeners
            </Link>
          </div>
          <div className="an-trust-row">
            <span className="an-trust-pill">Illustration only</span>
            <span className="an-trust-pill">Category-level view</span>
            <span className="an-trust-pill">
              Research AUM lens <CountUp end={128} duration={2.2} suffix=" Cr+" />
            </span>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="an-glass-card an-basket-preview-card"
        >
          <div className="an-basket-preview-card__head">
            <span>Portfolio preview</span>
            <span className="an-basket-preview-card__tag">Analytics-first</span>
          </div>
          <MiniBars />
          <p className="an-basket-preview-card__foot">Category allocation & risk — illustration only</p>
        </motion.div>
      </header>

      <section id="baskets" className="an-basket-landing-catalog">
        <h2 className="an-section-title">{BASKET_PRODUCT_NAME}</h2>
        <p className="an-sb-muted an-basket-landing-catalog__lead">
          Three illustrative portfolios shown at fund-category level — not recommendations.
        </p>
        <div className="an-basket-grid an-basket-grid--catalog">
          {catalog.map((b, idx) => {
            const element = b.element || elementFromBasketId(b.id);
            return (
              <motion.div
                key={b.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="an-basket-grid__cell"
              >
                <article className={`an-basket-card an-basket-card--${element}`}>
                  <div className="an-basket-card__glow" aria-hidden="true" />
                  <div className="an-basket-card__body">
                    <Link to={`/invest/basket/${b.id}`} className="an-basket-card__main-link">
                      <div className="an-basket-card__icon-wrap">
                        <ElementalIcon element={element} size={44} />
                      </div>
                      <h3 className="an-basket-card__title">{b.name}</h3>
                      <BasketIllustrationTag />
                      <p className="an-basket-card__tagline">{b.tagline}</p>
                      <div className="an-basket-card__tags">
                        <span className="an-basket-card__tag">{b.riskLevel}</span>
                        <span className="an-basket-card__tag">{b.horizonYears}</span>
                      </div>
                      <div className="an-basket-card__vol">
                        <div className="an-basket-card__vol-head">
                          <span>Volatility</span>
                          <span className="an-basket-card__vol-pct">{b.volatilityPct}%</span>
                        </div>
                        <div className="an-basket-card__vol-track">
                          <div
                            className="an-basket-card__vol-fill"
                            style={{ width: `${b.volatilityPct}%` }}
                          />
                        </div>
                      </div>
                      <p className="an-basket-card__price-row">
                        Illustrative minimum ₹{b.minInvestment.toLocaleString('en-IN')}
                      </p>
                      <span className="an-basket-card__cta">View illustration →</span>
                    </Link>
                    <Link to={BASKET_CTA_PATH} className="an-basket-card__talk-btn">
                      {BASKET_CTA_LABEL}
                    </Link>
                  </div>
                </article>
              </motion.div>
            );
          })}
        </div>
        <BasketChartNote />
      </section>

      <BasketTriCompareSection />

      <div className="an-basket-landing-discovery">
        <BasketPersonalitySection ctaHref="#baskets" />
        <div className="an-basket-landing-rec">
          <BasketRecommendationWidget />
          <p className="an-basket-landing-quiz-link">
            Want a guided answer?{' '}
            <Link to="/invest/risk-profile">Take the 2-minute risk profile quiz →</Link>
          </p>
        </div>
      </div>

      <PlanPricingBanner />

      <ComingSoonBaskets />

      <InvestComplianceNote />
    </div>
  );
}
