import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MARKET_BREADTH_PATH, TRADING_REPORT_URL } from '../../data/insightTools';
import '../MarketDeploymentIntelligence/CompassLoginPage.css';

export default function TradingReportPage() {
  useEffect(() => {
    const prev = document.title;
    document.title = 'Trading Report Card · Anupaat Nivesh';
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <div className="compass-embed-page">
      <div className="compass-embed-bar" role="navigation" aria-label="Trading Report Card">
        <div className="compass-embed-bar__inner">
          <Link to="/screeners" className="compass-embed-bar__back">
            ← Screeners
          </Link>
          <p className="compass-embed-bar__title">
            Trading Report Card <span aria-hidden="true">·</span> Anupaat Nivesh
          </p>
          <Link to={MARKET_BREADTH_PATH} className="compass-embed-bar__next">
            Market Breadth →
          </Link>
        </div>
      </div>
      <iframe
        className="compass-embed-page__frame"
        src={TRADING_REPORT_URL}
        title="Trading Report Card"
        allow="clipboard-write"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
