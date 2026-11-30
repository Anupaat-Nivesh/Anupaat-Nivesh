import React from 'react';
import { Link } from 'react-router-dom';
import './ComplianceDisclaimer.css';

/**
 * ComplianceDisclaimer Component
 * 
 * Displays compliance and risk disclosure information.
 * Includes AMFI/SEBI registration references, BSE STAR MF mention,
 * and privacy policy link.
 * 
 * Ensures:
 * - No return guarantees
 * - No stock tips
 * - Neutral, compliant language
 * - Clear risk disclosure
 */
const ComplianceDisclaimer = () => {
  return (
    <section className="compliance-disclaimer section__padding">
      <div className="compliance-disclaimer__container">
        <div className="compliance-disclaimer__content">
          <h3 className="compliance-disclaimer__title">Important Disclosures</h3>

          <div className="compliance-disclaimer__statements">
            <p className="compliance-disclaimer__statement">
              <strong>Investments are subject to market risks.</strong> Please read all scheme related documents carefully before investing.
            </p>

            <p className="compliance-disclaimer__statement">
              Past performance is not indicative of future results. We do not guarantee any returns or provide any assurance of profits.
            </p>

            <p className="compliance-disclaimer__statement">
              Anupaat Nivesh is an <strong>AMFI-registered Mutual Fund Distributor (ARN-347085)</strong>. We receive commission from Asset Management Companies on the schemes we distribute.
            </p>

            <p className="compliance-disclaimer__statement">
              Transactions are executed through the <strong>BSE StAR MF</strong> platform.
            </p>

            <p className="compliance-disclaimer__statement">
              We offer mutual fund distribution and investor education. We do not provide stock tips, trading calls, investment advice or guaranteed returns.
            </p>
          </div>

          <div className="compliance-disclaimer__links">
            <Link
              to="/privacy-policy"
              className="compliance-disclaimer__link"
            >
              Privacy Policy
            </Link>
            <span className="compliance-disclaimer__separator">|</span>
            <span className="compliance-disclaimer__text">
              AMFI Registration No: [ARN – 347085]
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ComplianceDisclaimer;

