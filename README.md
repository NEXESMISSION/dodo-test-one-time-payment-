# Dodo Payments One-Time Payment Demo

A Node.js/Express application demonstrating Dodo Payments integration for one-time payments with webhook support.

## Features

- ✅ One-time payment integration with Dodo Payments
- ✅ Webhook signature verification
- ✅ Payment status persistence (survives page reload)
- ✅ Modern, responsive UI with status indicator
- ✅ Cancel/Reset payment functionality
- ✅ USD currency support

## Local Development

### Prerequisites

- Node.js 14+ installed
- Dodo Payments account (Test mode)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/NEXESMISSION/dodo-test-one-time-payment-.git
cd dodo-test-one-time-payment-
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file with your credentials:
```env
DODO_API_KEY=your_test_api_key
DODO_WEBHOOK_SECRET=your_webhook_secret
DODO_API_BASE_URL=https://test.dodopayments.com
PRODUCT_ID=your_product_id
PORT=3000
BASE_URL=http://localhost:3000
DEFAULT_AMOUNT=1000
DODO_BILLING_CURRENCY=USD
```

4. Start the development server:
```bash
npm run dev
```

5. Visit `http://localhost:3000`

## Deployment to Vercel

### Environment Variables (IMPORTANT!)

You **MUST** set these environment variables in Vercel:

1. Go to your Vercel project → Settings → Environment Variables
2. Add the following variables:

| Variable | Value | Example |
|----------|-------|---------|
| `DODO_API_KEY` | Your Dodo Payments API Key | `rW5fgiNOVMXMUciK.r2ck2Sx...` |
| `DODO_WEBHOOK_SECRET` | Your webhook secret | `whsec_VLdeNzaytIcy...` |
| `DODO_API_BASE_URL` | API base URL | `https://test.dodopayments.com` |
| `PRODUCT_ID` | Your product ID | `pdt_5tLxG63fiMSOduc1HtGFw` |
| `BASE_URL` | Your Vercel deployment URL | `https://your-app.vercel.app` |
| `DEFAULT_AMOUNT` | Amount in cents | `1000` (= $10.00) |
| `DODO_BILLING_CURRENCY` | Currency code | `USD` |

### Webhook Configuration

After deploying to Vercel:

1. Go to your Dodo Payments Dashboard
2. Navigate to Webhooks settings
3. Add webhook endpoint: `https://your-app.vercel.app/webhooks/dodo`
4. Select events: `payment.succeeded`, `payment.failed`, `payment.processing`, `payment.cancelled`

## Going Live (Production)

To use in production:

1. Switch to **Live Mode** in Dodo Payments Dashboard
2. Get your **Live API Key** and **Live Webhook Secret**
3. Create a **Live Product**
4. Update environment variables in Vercel with live credentials
5. Update webhook URL to use production domain
6. Set `DODO_API_BASE_URL=https://live.dodopayments.com`

## Project Structure

```
app1/
├── server.js           # Express server with API routes & webhooks
├── public/
│   └── index.html     # Frontend UI
├── .env               # Environment variables (local only)
├── .gitignore         # Git ignore file
├── vercel.json        # Vercel configuration
├── package.json       # Dependencies
└── README.md          # This file
```

## API Endpoints

- `POST /api/create-payment` - Create a new payment link
- `GET /api/payment-status/:id` - Check payment status
- `POST /webhooks/dodo` - Webhook receiver (for Dodo Payments)

## Troubleshooting

### Payment Error: "Minimum amount required"
- Check that `DEFAULT_AMOUNT` is above minimum (e.g., 1000 for USD = $10.00)

### Webhook verification fails
- Ensure you're using the correct `DODO_WEBHOOK_SECRET`
- Verify webhook endpoint is accessible

### Circle doesn't turn green
- Check browser console for errors
- Verify webhook is configured correctly in Dodo Dashboard
- Check server logs in Vercel

## Support

For issues, check the [Dodo Payments Documentation](https://docs.dodopayments.com) or create an issue in this repository.

## License

MIT
