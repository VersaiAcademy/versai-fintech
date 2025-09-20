// Configuration file for Payment Gateway Backend
// Update these values with your actual credentials

const config = {
  // Server Configuration
  server: {
    port: process.env.PORT || 3001,
    nodeEnv: process.env.NODE_ENV || 'development'
  },

  // Decentro API Configuration
  // Get these from your Decentro dashboard: https://dashboard.decentro.in/
  decentro: {
    client_id: process.env.DECENTRO_CLIENT_ID || 'PaylioPaymentsSolutions_2_sop',
    client_secret: process.env.DECENTRO_CLIENT_SECRET || '5685b122d9124fce844effa02e7ce15b',
    module_secret: process.env.DECENTRO_MODULE_SECRET || 'e578b9f358204abfba32c3513169523e',
    provider_secret: process.env.DECENTRO_PROVIDER_SECRET || '32a1c449cf2e4d9981c67c1c5beb7fcb'
  },

  // Merchant Configuration
  merchant: {
    upi_id: process.env.MERCHANT_UPI_ID || 'sseomni2q1n2q141124pos@mairtel',
    name: process.env.MERCHANT_NAME || 'Versai Technology',
    code: process.env.MERCHANT_CODE || '6012',
    callback_url: process.env.CALLBACK_URL || 'https://your-domain.com/api/payment-callback'
  },

  // Payment Configuration
  payment: {
    currency: 'INR',
    expiry_time_minutes: 15,
    supported_apps: ['paytm', 'googlePay', 'phonePe', 'others']
  },

  // Logging Configuration
  logging: {
    level: process.env.LOG_LEVEL || 'info',
    enableConsole: true
  }
};

module.exports = config;
