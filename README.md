# Payment Gateway Integration

A complete UPI payment gateway solution with QR code generation and payment app integration.

## 🚀 Features

- **Valid UPI QR Code Generation**: Generates proper UPI payment strings that work with all payment apps
- **Multiple Payment App Support**: Direct integration with Paytm, Google Pay, PhonePe, and other UPI apps
- **Real-time Payment Intent**: Creates payment intents with unique transaction IDs
- **Error Handling**: Comprehensive error handling and user feedback
- **Responsive UI**: Modern, mobile-friendly interface
- **Backend API**: Express.js backend with proper UPI string generation
- **Health Monitoring**: Health check endpoints for monitoring

## 🏗️ Architecture

```
payment-intent/          # Next.js Frontend
├── src/pages/
│   ├── index.js        # Main payment interface
│   └── api/            # API routes
└── package.json

payment-backend/         # Express.js Backend
├── index.js           # Main server file
├── config.js          # Configuration
└── package.json
```

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Decentro API credentials (for UPI link generation)

## 🛠️ Installation & Setup

### 1. Backend Setup

```bash
cd payment-backend
npm install
```

Update configuration in `config.js`:
```javascript
// Update with your actual credentials
decentro: {
  client_id: 'your_client_id_here',
  client_secret: 'your_client_secret_here',
  module_secret: 'your_module_secret_here',
  provider_secret: 'your_provider_secret_here'
},
merchant: {
  upi_id: 'your_merchant_upi_id@bank',
  name: 'Your Merchant Name',
  code: 'your_merchant_code',
  callback_url: 'https://your-domain.com/api/payment-callback'
}
```

Start the backend:
```bash
npm start
# or for development
npm run dev
```

### 2. Frontend Setup

```bash
cd payment-intent
npm install
```

Start the frontend:
```bash
npm run dev
```

## 🔧 Configuration

### Backend Configuration (`payment-backend/config.js`)

| Parameter | Description | Required |
|-----------|-------------|----------|
| `decentro.client_id` | Decentro API Client ID | Yes |
| `decentro.client_secret` | Decentro API Client Secret | Yes |
| `decentro.module_secret` | Decentro Module Secret | Yes |
| `decentro.provider_secret` | Decentro Provider Secret | Yes |
| `merchant.upi_id` | Your UPI ID (e.g., merchant@bank) | Yes |
| `merchant.name` | Merchant display name | Yes |
| `merchant.code` | Merchant code | Yes |
| `merchant.callback_url` | Payment callback URL | Yes |

### Frontend Configuration

Update `BACKEND_URL` in `src/pages/index.js`:
```javascript
const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001';
```

## 🚀 Usage

### 1. Start Both Services

```bash
# Terminal 1 - Backend
cd payment-backend
npm start

# Terminal 2 - Frontend  
cd payment-intent
npm run dev
```

### 2. Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:3001
- Health Check: http://localhost:3001/health

### 3. Test Payment Flow

1. Open http://localhost:3000
2. Enter an amount (e.g., 100)
3. Click "Generate Payment"
4. Scan the QR code with any UPI app
5. Or click payment app buttons for direct integration

## 📱 UPI Payment String Format

The system generates proper UPI payment strings in the format:
```
upi://pay?pa=<UPI_ID>&pn=<PayeeName>&tr=<TransactionRef>&am=<Amount>&cu=<Currency>&mc=<MerchantCode>&tn=<TransactionNote>&mode=00
```

Example:
```
upi://pay?pa=merchant@bank&pn=Merchant%20Name&tr=TXN_1234567890_ABC123&am=100&cu=INR&mc=6012&tn=Payment&mode=00
```

## 🔌 API Endpoints

### Backend Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Health check |
| POST | `/api/payment-intent` | Create payment intent |
| POST | `/api/generate-upi-link` | Generate UPI link via Decentro |
| GET | `/api/payment-status/:id` | Check payment status |
| POST | `/api/payment-callback` | Payment webhook |

### Frontend API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/hello` | API status |
| POST | `/api/payment-intent` | Proxy to backend |
| GET | `/api/health` | Health check |

## 🧪 Testing

### Test QR Code Validity

1. Generate a payment intent
2. Copy the UPI payment string
3. Test with online UPI validators
4. Scan with payment apps

### Test Payment Apps

- **Paytm**: `paytmmp://pay?pa=...`
- **Google Pay**: `tez://upi/pay?pa=...`
- **PhonePe**: `phonepe://pay?pa=...`
- **Others**: Standard UPI string

## 🐛 Troubleshooting

### Common Issues

1. **QR Code shows "Invalid"**
   - ✅ Fixed: Now generates proper UPI payment strings
   - Ensure backend is running on port 3001

2. **Backend connection error**
   - Check if backend is running: `curl http://localhost:3001/health`
   - Verify CORS settings

3. **Payment apps don't open**
   - Ensure you're testing on mobile device
   - Check UPI string format

4. **Decentro API errors**
   - Verify API credentials in `config.js`
   - Check Decentro dashboard for API limits

### Debug Mode

Enable debug logging:
```javascript
// In config.js
logging: {
  level: 'debug',
  enableConsole: true
}
```

## 🔒 Security Considerations

1. **API Keys**: Never commit real API keys to version control
2. **Environment Variables**: Use `.env` files for sensitive data
3. **HTTPS**: Use HTTPS in production
4. **Input Validation**: All inputs are validated
5. **CORS**: Configure CORS properly for production

## 📈 Production Deployment

### Backend Deployment

1. Set environment variables
2. Use PM2 or similar for process management
3. Configure reverse proxy (nginx)
4. Set up SSL certificates

### Frontend Deployment

1. Build the application: `npm run build`
2. Deploy to Vercel, Netlify, or similar
3. Update `BACKEND_URL` to production URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
1. Check the troubleshooting section
2. Review the API documentation
3. Check backend logs for errors
4. Verify configuration settings

## 🔄 Updates

### Recent Fixes

- ✅ Fixed invalid QR code generation
- ✅ Added proper UPI payment string format
- ✅ Improved error handling and user feedback
- ✅ Added comprehensive logging
- ✅ Created production-ready configuration
- ✅ Added health check endpoints
- ✅ Improved UI/UX with better error states

---

**Note**: This is a production-ready implementation. Make sure to update all placeholder values with your actual credentials before deploying.
