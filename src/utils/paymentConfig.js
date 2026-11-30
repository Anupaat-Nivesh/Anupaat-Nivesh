/**
 * Payment Configuration Utility
 * Centralized configuration for Razorpay payment integration
 * All sensitive data loaded from environment variables
 */

export const paymentConfig = {
  // Razorpay Key ID (public key - safe for frontend)
  razorpayKeyId: process.env.REACT_APP_RAZORPAY_KEY_ID || '',
  
  // Currency (basket unlock / other paid flows may still use Razorpay)
  currency: 'INR',

  // Payment methods enabled
  paymentMethods: {
    upi: true,
    card: true,
    netbanking: true,
    wallet: false,
    emi: false
  },

  // Razorpay checkout options (amount/description set per flow)
  checkoutOptions: {
    key: process.env.REACT_APP_RAZORPAY_KEY_ID || '',
    amount: 0,
    currency: 'INR',
    name: 'Anupaat Nivesh',
    description: 'Anupaat Nivesh',
    image: '/logo.webp',
    order_id: '',
    handler: null,
    prefill: {
      name: '',
      email: '',
      contact: ''
    },
    notes: {},
    theme: {
      color: '#FE0101'
    },
    modal: {
      ondismiss: function () {
        console.log('Payment modal closed');
      }
    }
  }
};

/**
 * Validate payment configuration
 * @returns {boolean} True if configuration is valid
 */
export const validatePaymentConfig = () => {
  if (!paymentConfig.razorpayKeyId) {
    console.warn('Razorpay Key ID not configured. Set REACT_APP_RAZORPAY_KEY_ID in .env');
    return false;
  }
  return true;
};

/**
 * Format amount for Razorpay (in paise)
 * @param {number} amount - Amount in rupees
 * @returns {number} Amount in paise
 */
export const formatAmountForRazorpay = (amount) => {
  return Math.round(amount * 100);
};

/**
 * Format amount for display
 * @param {number} amount - Amount in rupees
 * @returns {string} Formatted amount string
 */
export const formatAmountForDisplay = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
};

export default paymentConfig;

