import React, { useEffect } from 'react';
import BookingWidget from '../../components/BookingWidget/BookingWidget';
import { calendlyConfig } from '../../utils/calendlyConfig';
import './TalkToUs.css';

const WHATSAPP_URL =
  'https://wa.me/919501195200?text=' +
  encodeURIComponent('Hi Anupaat Nivesh, I have a question about mutual funds / SIP.');

/**
 * Free call landing — replaces paid consulting / booking / payment funnel.
 */
const TalkToUs = () => {
  useEffect(() => {
    if (window.gtag) {
      window.gtag('event', 'page_view', {
        page_title: 'Talk to Anupaat Nivesh',
        page_location: window.location.href,
      });
    }
  }, []);

  return (
    <div className="talk-to-us-page">
      <section className="talk-to-us-hero section__padding">
        <div className="talk-to-us-container">
          <p className="talk-to-us-eyebrow">Free · No charges · No obligation</p>
          <h1>Talk to Anupaat Nivesh — free call</h1>
          <p className="talk-to-us-sub">
            A free 20-minute call about mutual funds, SIP and SWP. No charges, no obligation.
          </p>

          <div className="talk-to-us-actions">
            <a
              className="btn btn-primary talk-to-us-btn"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a className="btn talk-to-us-btn talk-to-us-btn--ghost" href="tel:+919501195200">
              Call · 95011 95200
            </a>
          </div>

          <p className="talk-to-us-note">
            Anupaat Nivesh is an AMFI-registered Mutual Fund Distributor (ARN-347085). This call
            explains mutual fund options; it is not investment advice.
          </p>
        </div>
      </section>

      <section className="talk-to-us-calendly section__padding">
        <div className="talk-to-us-container">
          <h2>
            Book a slot on <span className="section-heading-focus">Calendly</span>
          </h2>
          <p className="talk-to-us-calendly-lead">
            Pick a time that works for you. The call is free.
          </p>
          <BookingWidget
            type="calendly"
            calendlyUrl={calendlyConfig.freeCallUrl}
            title="Talk to Anupaat Nivesh"
            subtitle="Free 20-minute call — mutual funds, SIP and SWP"
            showHeader={false}
          />
        </div>
      </section>
    </div>
  );
};

export default TalkToUs;
