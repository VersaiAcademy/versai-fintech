const express = require('express');
const axios = require('axios');
const crypto = require('crypto');
const config = require('./config');

const app = express();
const port = config.server.port;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS middleware for frontend integration
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    if (req.method === 'OPTIONS') {
        res.sendStatus(200);
    } else {
        next();
    }
});

// Configuration from config.js
const CONFIG = {
    DECENTRO: config.decentro,
    MERCHANT: config.merchant,
    PAYMENT: config.payment
};

// Utility function to generate transaction reference
function generateTransactionRef() {
    const timestamp = Date.now();
    const random = Math.random().toString(36).substring(2, 15);
    return `TXN_${timestamp}_${random}`.toUpperCase();
}

// Utility function to generate proper UPI payment string
function generateUPIPaymentString(amount, transactionRef, merchantName, upiId, merchantCode, transactionNote) {
    const params = new URLSearchParams({
        pa: upiId, // Payee Address (UPI ID)
        pn: merchantName, // Payee Name
        tr: transactionRef, // Transaction Reference
        am: amount.toString(), // Amount
        cu: 'INR', // Currency
        mc: merchantCode, // Merchant Code
        tn: transactionNote || 'Payment', // Transaction Note
        mode: '00' // Payment mode (00 for UPI)
    });
    
    return `upi://pay?${params.toString()}`;
}

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        service: 'Payment Gateway Backend'
    });
});

// Generate UPI payment intent endpoint
app.post('/api/payment-intent', async (req, res) => {
    try {
        console.log('Payment intent request received:', req.body);
        
        const { amount, purpose } = req.body;
        
        // Validate input
        if (!amount || amount <= 0) {
            return res.status(400).json({
                success: false,
                error: 'Invalid amount. Amount must be greater than 0.'
            });
        }
        
        // Generate transaction reference
        const transactionRef = generateTransactionRef();
        
        // Generate UPI payment string
        const upiPaymentString = generateUPIPaymentString(
            amount,
            transactionRef,
            CONFIG.MERCHANT.name,
            CONFIG.MERCHANT.upi_id,
            CONFIG.MERCHANT.code,
            purpose || 'Payment'
        );
        
        console.log('Generated UPI payment string:', upiPaymentString);
        
        // Response data
        const responseData = {
            success: true,
            data: {
                transaction_id: transactionRef,
                upi_payment_string: upiPaymentString,
                qr_value: upiPaymentString, // Same as UPI payment string for QR code
                merchant_upi_id: CONFIG.MERCHANT.upi_id,
                merchant_name: CONFIG.MERCHANT.name,
                amount: amount,
                currency: CONFIG.PAYMENT.currency,
                status: 'pending',
                created_at: new Date().toISOString(),
                expiry_time: CONFIG.PAYMENT.expiry_time_minutes
            }
        };
        
        console.log('Payment intent created successfully:', responseData.data.transaction_id);
        res.json(responseData);
        
    } catch (error) {
        console.error('Error creating payment intent:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to create payment intent',
            details: error.message
        });
    }
});

// Generate UPI link using Decentro SDK (alternative method)
app.post('/api/generate-upi-link', async (req, res) => {
    try {
        console.log('Decentro UPI link generation request:', req.body);
        
        const { amount, purpose } = req.body;
        
        if (!amount || amount <= 0) {
            return res.status(400).json({
                success: false,
                error: 'Invalid amount'
            });
        }
        
        const sdk = require('api')('@decentro/v1.0#9ymfrh2tlspwop7j');
        
        const response = await sdk.payments_apiGenerateUpiPaymentLink({
            customized_qr_with_logo: '0',
            reference_id: generateTransactionRef(),
            purpose_message: purpose || 'Payment',
            generate_qr: 1,
            generate_uri: 1,
            expiry_time: 15,
            amount: amount
        }, {
            client_id: CONFIG.DECENTRO.client_id,
            client_secret: CONFIG.DECENTRO.client_secret,
            module_secret: CONFIG.DECENTRO.module_secret,
            provider_secret: CONFIG.DECENTRO.provider_secret
        });
        
        console.log('Decentro response:', response.data);
        res.json({
            success: true,
            data: response.data
        });
        
    } catch (error) {
        console.error('Decentro API error:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to generate UPI link via Decentro',
            details: error.message
        });
    }
});

// Payment status check endpoint
app.get('/api/payment-status/:transactionId', async (req, res) => {
    try {
        const { transactionId } = req.params;
        
        // In a real implementation, you would check with your payment provider
        // For now, return a mock response
        res.json({
            success: true,
            data: {
                transaction_id: transactionId,
                status: 'pending', // pending, completed, failed
                amount: 100, // This would come from your database
                created_at: new Date().toISOString()
            }
        });
        
    } catch (error) {
        console.error('Error checking payment status:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to check payment status'
        });
    }
});

// Payment callback endpoint (for webhooks)
app.post('/api/payment-callback', (req, res) => {
    try {
        console.log('Payment callback received:', req.body);
        
        // Process the callback from payment provider
        // Verify the signature, update database, etc.
        
        res.json({ success: true, message: 'Callback processed' });
        
    } catch (error) {
        console.error('Error processing payment callback:', error);
        res.status(500).json({
            success: false,
            error: 'Failed to process callback'
        });
    }
});

// Error handling middleware
app.use((error, req, res, next) => {
    console.error('Unhandled error:', error);
    res.status(500).json({
        success: false,
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint not found'
    });
});

app.listen(port, () => {
    console.log(`🚀 Payment Gateway Backend running on port ${port}`);
    console.log(`📋 Health check: http://localhost:${port}/health`);
    console.log(`💳 Payment intent: POST http://localhost:${port}/api/payment-intent`);
    console.log(`🔗 UPI link generation: POST http://localhost:${port}/api/generate-upi-link`);
});
