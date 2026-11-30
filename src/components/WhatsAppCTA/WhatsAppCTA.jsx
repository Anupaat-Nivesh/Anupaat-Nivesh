import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './WhatsAppCTA.css';

/**
 * WhatsAppCTA Component
 * 
 * Sticky floating WhatsApp button for mutual fund / SIP inquiries.
 * Opens WhatsApp with a pre-filled message about mutual funds / SIP.
 * 
 * Configuration:
 * - REACT_APP_WHATSAPP_NUMBER: WhatsApp number in international format (e.g., 919876543210)
 * - Message: Pre-filled message for user convenience
 * 
 * Features:
 * - Fixed bottom-right position
 * - Mobile-first design
 * - Minimum 48px x 48px tap target
 * - Smooth hover/tap animations
 * - Accessible with ARIA labels
 * - Hidden on very small screens if overlapping
 */
const WhatsAppCTA = () => {
  // Get WhatsApp number from environment variable
  // Clean the number: remove spaces, +, -, and other non-digit characters
  // Fallback to default number if env var not loaded (for development/testing)
  const rawNumber = process.env.REACT_APP_WHATSAPP_NUMBER || '919501195200';
  const whatsappNumber = rawNumber ? rawNumber.replace(/[\s\+\-\(\)]/g, '') : '919501195200';
  
  // Default pre-filled message
  const defaultMessage = 'Hi Anupaat Nivesh, I have a question about mutual funds / SIP.';
  
  // Encode message for URL
  const encodedMessage = encodeURIComponent(defaultMessage);
  
  // Construct WhatsApp URL
  // Format: https://wa.me/{number}?text={message}
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
  
  return (
    <a
      href={whatsappUrl}
      className="whatsapp-cta"
      aria-label="Chat with Anupaat Nivesh on WhatsApp about mutual funds and SIP"
      target="_blank"
      rel="noopener noreferrer"
    >
      <FaWhatsapp className="whatsapp-cta__icon" />
      <span className="whatsapp-cta__tooltip">Chat with us</span>
    </a>
  );
};

export default WhatsAppCTA;

