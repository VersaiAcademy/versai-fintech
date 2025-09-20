// Test script for Payment Gateway Integration
const axios = require('axios');

const BACKEND_URL = 'http://localhost:3001';

async function testPaymentGateway() {
    console.log('🧪 Testing Payment Gateway Integration...\n');

    try {
        // Test 1: Health Check
        console.log('1️⃣ Testing Health Check...');
        const healthResponse = await axios.get(`${BACKEND_URL}/health`);
        console.log('✅ Health Check:', healthResponse.data.status);
        console.log('   Services:', Object.keys(healthResponse.data.services).join(', '));
        console.log('');

        // Test 2: Payment Intent Creation
        console.log('2️⃣ Testing Payment Intent Creation...');
        const paymentResponse = await axios.post(`${BACKEND_URL}/api/payment-intent`, {
            amount: 100,
            purpose: 'Test Payment'
        });
        
        if (paymentResponse.data.success) {
            const { data } = paymentResponse.data;
            console.log('✅ Payment Intent Created Successfully!');
            console.log('   Transaction ID:', data.transaction_id);
            console.log('   Amount: ₹' + data.amount);
            console.log('   Merchant:', data.merchant_name);
            console.log('   UPI ID:', data.merchant_upi_id);
            console.log('   Currency:', data.currency);
            console.log('   Status:', data.status);
            console.log('');

            // Test 3: UPI Payment String Validation
            console.log('3️⃣ Testing UPI Payment String...');
            const upiString = data.upi_payment_string;
            console.log('   UPI String:', upiString);
            
            // Validate UPI string format
            if (upiString.startsWith('upi://pay?')) {
                console.log('✅ UPI String Format: Valid');
                
                // Parse parameters
                const url = new URL(upiString);
                const params = url.searchParams;
                console.log('   Parameters:');
                console.log('     pa (Payee Address):', params.get('pa'));
                console.log('     pn (Payee Name):', params.get('pn'));
                console.log('     tr (Transaction Ref):', params.get('tr'));
                console.log('     am (Amount):', params.get('am'));
                console.log('     cu (Currency):', params.get('cu'));
                console.log('     mc (Merchant Code):', params.get('mc'));
                console.log('     tn (Transaction Note):', params.get('tn'));
                console.log('     mode:', params.get('mode'));
                
                // Validate required parameters
                const requiredParams = ['pa', 'pn', 'tr', 'am', 'cu', 'mc'];
                const missingParams = requiredParams.filter(param => !params.get(param));
                
                if (missingParams.length === 0) {
                    console.log('✅ All Required Parameters Present');
                } else {
                    console.log('❌ Missing Parameters:', missingParams.join(', '));
                }
            } else {
                console.log('❌ UPI String Format: Invalid');
            }
            console.log('');

            // Test 4: QR Code Value
            console.log('4️⃣ Testing QR Code Value...');
            if (data.qr_value === upiString) {
                console.log('✅ QR Code Value Matches UPI String');
            } else {
                console.log('❌ QR Code Value Mismatch');
            }
            console.log('');

            // Test 5: Payment App Links
            console.log('5️⃣ Testing Payment App Links...');
            const testAmount = params.get('am');
            const testUpiId = params.get('pa');
            const testMerchantName = params.get('pn');
            const testTransactionRef = params.get('tr');
            const testMerchantCode = params.get('mc');
            
            const paymentApps = {
                'Paytm': `paytmmp://pay?pa=${testUpiId}&pn=${testMerchantName}&tr=${testTransactionRef}&cu=INR&mc=${testMerchantCode}&am=${testAmount}&tn=Payment`,
                'Google Pay': `tez://upi/pay?pa=${testUpiId}&pn=${testMerchantName}&tr=${testTransactionRef}&cu=INR&mc=${testMerchantCode}&am=${testAmount}&tn=Payment`,
                'PhonePe': `phonepe://pay?pa=${testUpiId}&pn=${testMerchantName}&tr=${testTransactionRef}&cu=INR&mc=${testMerchantCode}&am=${testAmount}&tn=Payment`
            };
            
            console.log('   Generated Payment App Links:');
            Object.entries(paymentApps).forEach(([app, link]) => {
                console.log(`     ${app}: ${link.substring(0, 50)}...`);
            });
            console.log('✅ Payment App Links Generated');
            console.log('');

        } else {
            console.log('❌ Payment Intent Creation Failed:', paymentResponse.data.error);
        }

        // Test 6: Error Handling
        console.log('6️⃣ Testing Error Handling...');
        try {
            await axios.post(`${BACKEND_URL}/api/payment-intent`, {
                amount: -10 // Invalid amount
            });
            console.log('❌ Should have failed with invalid amount');
        } catch (error) {
            if (error.response && error.response.status === 400) {
                console.log('✅ Error Handling: Correctly rejected invalid amount');
            } else {
                console.log('❌ Error Handling: Unexpected error');
            }
        }

        console.log('\n🎉 Payment Gateway Integration Test Complete!');
        console.log('\n📋 Next Steps:');
        console.log('1. Start the frontend: cd payment-intent && npm run dev');
        console.log('2. Open http://localhost:3000');
        console.log('3. Test the payment flow in the browser');
        console.log('4. Scan the QR code with a UPI payment app');
        console.log('5. Verify the payment string works correctly');

    } catch (error) {
        console.error('❌ Test Failed:', error.message);
        
        if (error.code === 'ECONNREFUSED') {
            console.log('\n🔧 Backend server is not running!');
            console.log('   Please start the backend server:');
            console.log('   cd payment-backend && npm start');
        }
    }
}

// Run the test
testPaymentGateway();
