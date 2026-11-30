import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useBasketUser } from '../context/BasketUserContext';
import { BASKET_CTA_LABEL, BASKET_CTA_PATH, BASKET_PRODUCT_NAME, getBasketById } from '../data/baskets';
import { enrichBasketFunds } from '../utils/enrichBasket';
import { mergeBasketAnalytics } from '../utils/mergeBasketAnalytics';
import useBasketAnalytics from '../hooks/useBasketAnalytics';
import InvestSubNav from '../components/InvestSubNav';
import BasketInvestSidebar from '../components/basket-detail/BasketInvestSidebar';
import DistributionCard from '../components/basket-detail/DistributionCard';
import EquityAnalysisCard from '../components/basket-detail/EquityAnalysisCard';
import ParametersCard from '../components/basket-detail/ParametersCard';
import ElementalIcon, { elementFromBasketId } from '../components/ElementalIcon';
import BasketKpiStrip from '../components/basket-analytics/BasketKpiStrip';
import BasketGrowthChart from '../components/basket-analytics/BasketGrowthChart';
import BasketAnScore from '../components/basket-analytics/BasketAnScore';
import BasketCategoryMix from '../components/basket-analytics/BasketCategoryMix';
import BasketIllustrationTag from '../components/basket/BasketIllustrationTag';
import BasketChartNote from '../components/basket/BasketChartNote';
import InvestComplianceNote from '../components/basket/InvestComplianceNote';
import BasketAllocationDonut from '../components/basket-analytics/BasketAllocationDonut';
import BasketGrowthCalculator from '../components/basket-analytics/BasketGrowthCalculator';
import '../styles/basket-screener.css';
import '../styles/basket-cards.css';
import '../styles/basket-detail.css';
import '../styles/basket-analytics.css';

export default function BasketDetail() {
  const { id } = useParams();
  const { catalog } = useBasketUser();
  const raw = useMemo(() => getBasketById(catalog, id), [catalog, id]);
  const { analytics, loading: analyticsLoading, error: analyticsError } = useBasketAnalytics(id);
  const basket = useMemo(() => {
    if (!raw) return null;
    const enriched = enrichBasketFunds(raw);
    return mergeBasketAnalytics(enriched, analytics);
  }, [raw, analytics]);

  if (!basket) {
    return (
      <div className="an-invest-sharp" style={{ padding: '3rem 0', textAlign: 'center' }}>
        <InvestSubNav />
        <p>Basket not found.</p>
        <Link to="/invest/baskets" className="an-btn-primary" style={{ marginTop: '1rem', display: 'inline-flex' }}>
          Back to baskets
        </Link>
      </div>
    );
  }

  return (
    <div className="an-invest-sharp an-basket-detail-page">
      <InvestSubNav />
      <Link to="/invest/baskets" className="an-fund-breadcrumb" style={{ display: 'inline-flex', marginBottom: '1rem' }}>
        ← {BASKET_PRODUCT_NAME}
      </Link>

      <header className="an-basket-page-header">
        <div className="an-basket-page-header__main">
          <div className="an-basket-page-header__icon">
            <ElementalIcon element={basket.element || elementFromBasketId(basket.id)} size={40} />
          </div>
          <div>
            <h1 className="an-sb-page-title" style={{ marginBottom: 0 }}>
              {basket.name}
            </h1>
            <p className="an-sb-muted">{basket.fullName || basket.tagline}</p>
            <p className="an-basket-page-header__summary">{basket.summary}</p>
          </div>
        </div>
        <div className="an-basket-page-header__price">
          <BasketIllustrationTag />
          <Link to={BASKET_CTA_PATH} className="an-btn-primary" style={{ marginTop: '0.5rem' }}>
            {BASKET_CTA_LABEL}
          </Link>
        </div>
      </header>

      <div className="an-basket-detail-profile-strip" role="list" aria-label="Basket profile">
        <div className="an-basket-detail-profile-stat" role="listitem">
          <span>Risk level</span>
          <strong>{basket.riskLevel}</strong>
        </div>
        <div className="an-basket-detail-profile-stat" role="listitem">
          <span>Horizon</span>
          <strong>{basket.horizonYears}</strong>
        </div>
        <div className="an-basket-detail-profile-stat" role="listitem">
          <span>Assumed return (illustrative)</span>
          <strong>{basket.expectedReturn ?? '—'}%</strong>
        </div>
        <div className="an-basket-detail-profile-stat" role="listitem">
          <span>Min investment</span>
          <strong>₹{basket.minInvestment.toLocaleString('en-IN')}</strong>
        </div>
        <div className="an-basket-detail-profile-stat" role="listitem">
          <span>Volatility</span>
          <strong>{analyticsLoading ? '…' : `${basket.volatilityPct ?? '—'}%`}</strong>
        </div>
      </div>

      <BasketChartNote className="an-basket-chart-note--strip" />

      {analyticsError && (
        <p className="an-basket-analytics-error" role="alert">
          Live analytics unavailable ({analyticsError}). Showing configured targets and cached data where available.
        </p>
      )}

      <div className="an-basket-detail-grid">
        <div className="an-basket-detail-main">
          <BasketKpiStrip returns={analytics?.returns} loading={analyticsLoading} />
          <BasketChartNote />
          <BasketGrowthChart analytics={analytics} loading={analyticsLoading} />
          <BasketChartNote />

          <div className="an-basket-allocation-row">
            <BasketAllocationDonut
              slices={basket.portfolioConstruction || basket.distributionSlices}
              title="Illustrative fund-category mix"
            />
            <DistributionCard assetSlices={basket.assetSlices} />
          </div>

          {basket.sectors?.length > 0 && (
            <EquityAnalysisCard marketCap={basket.marketCap} sectors={basket.sectors} />
          )}

          <div className="an-basket-risk-row">
            <BasketAnScore anScore={basket.anScore} risk={analytics?.risk} />
            <ParametersCard
              sharpe={basket.metrics?.sharpe}
              expenseRatio={basket.expenseRatio}
              maxDrawdown={basket.metrics?.maxDrawdown}
              volatility={basket.metrics?.volatility}
            />
          </div>

          <BasketCategoryMix slices={basket.portfolioConstruction || basket.distributionSlices} />

          <BasketGrowthCalculator expectedReturn={basket.expectedReturn} basketName={basket.name} />
          <BasketChartNote />

          {basket.idealForLabels?.length > 0 && (
            <div className="an-sb-card an-basket-ideal-card">
              <h3 className="an-card-heading">Ideal for</h3>
              <ul className="an-why-basket-bullets">
                {basket.idealForLabels.map((label) => (
                  <li key={label}>{label}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="an-sb-card an-basket-why-card">
            <h3 className="an-card-heading">Why {basket.name}</h3>
            <div className="an-card-body">
              <p>{basket.philosophy}</p>
              {basket.whyBasket?.bullets && (
                <ul className="an-why-basket-bullets">
                  {basket.whyBasket.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              <p className="an-text-risk an-basket-avoid-line">
                <strong>Avoid if:</strong> {basket.whyBasket.avoid}
              </p>
            </div>
          </div>
        </div>

        <BasketInvestSidebar basket={basket} />
      </div>

      <InvestComplianceNote />
    </div>
  );
}
