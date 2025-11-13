require('dotenv').config();

const express = require('express');
const path = require('path');
const { Webhook } = require('standardwebhooks');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;
const BASE_URL = process.env.BASE_URL || `http://localhost:${PORT}`;
const DODO_BASE = process.env.DODO_API_BASE_URL || 'https://test.dodopayments.com';

if (!process.env.DODO_API_KEY) {
  console.warn('[warn] DODO_API_KEY is not set. Set it in .env');
}
if (!process.env.DODO_WEBHOOK_SECRET) {
  console.warn('[warn] DODO_WEBHOOK_SECRET is not set. Webhook verification will fail.');
}
if (!process.env.PRODUCT_ID) {
  console.warn('[warn] PRODUCT_ID is not set. Payment creation will fail.');
}

const authHeader = () => ({
  Authorization: `Bearer ${process.env.DODO_API_KEY}`
});

// In-memory cache for webhook-confirmed successful payments
const paidCache = new Set();

// Webhook must use raw body to verify signature
app.post('/webhooks/dodo', express.raw({ type: 'application/json' }), async (req, res) => {
  try {
    const wh = new Webhook(process.env.DODO_WEBHOOK_SECRET);

    const headers = {
      'webhook-id': req.headers['webhook-id'] || '',
      'webhook-timestamp': req.headers['webhook-timestamp'] || '',
      'webhook-signature': req.headers['webhook-signature'] || ''
    };

    // Build raw payload string regardless of incoming type
    const raw =
      req.body instanceof Buffer
        ? req.body.toString('utf8')
        : typeof req.body === 'string'
          ? req.body
          : JSON.stringify(req.body || {});

    // Verify signature (throws if invalid)
    await wh.verify(raw, headers);

    const payload = JSON.parse(raw);
    const type = payload.type || payload.event || payload.event_type;

    if (type === 'payment.succeeded') {
      const paymentId =
        payload.data?.payment_id ||
        payload.payment_id ||
        payload.data?.id ||
        null;

      if (paymentId) {
        paidCache.add(paymentId);
        console.log(`[webhook] payment.succeeded ${paymentId}`);
      } else {
        console.log('[webhook] payment.succeeded with no payment id found in payload');
      }
    } else {
      console.log(`[webhook] received type=${type}`);
    }

    res.status(200).json({ received: true });
  } catch (err) {
    console.error('[webhook] verification failed:', err.message);
    res.status(400).json({ error: 'Invalid signature' });
  }
});

// Apply JSON middleware AFTER webhook raw route
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static site
app.use(express.static(path.join(__dirname, 'public')));

// Create one-time payment and return a hosted payment link
app.post('/api/create-payment', async (req, res) => {
  try {
    const { email, name, quantity, amount } = req.body || {};
    const q = Number(quantity) > 0 ? Number(quantity) : 1;

    // For PWYW products, amount is required (smallest denomination)
    const bodyAmount = Number.parseInt(amount, 10);
    const envDefaultAmount = Number.parseInt(process.env.DEFAULT_AMOUNT, 10);
    const amountMinor = Number.isFinite(bodyAmount) && bodyAmount > 0
      ? bodyAmount
      : (Number.isFinite(envDefaultAmount) && envDefaultAmount > 0 ? envDefaultAmount : 5000);

    // Optional: override billing currency via env (e.g., USD, NGN). Leave unset to use product default.
    const billingCurrency = process.env.DODO_BILLING_CURRENCY;

    console.log('[create-payment] Using amount:', amountMinor, 'for currency:', billingCurrency || 'product default');

    const payload = {
      product_cart: [
        {
          product_id: process.env.PRODUCT_ID,
          quantity: q,
          amount: amountMinor
        }
      ],
      customer: {
        email: email || 'customer@example.com',
        name: (name && String(name).trim()) || 'Demo User'
      },
      billing: {
        street: '123 Demo Street',
        city: 'Lagos',
        state: 'LA',
        country: 'NG', // ISO alpha-2
        zipcode: '100001'
      },
      allowed_payment_method_types: ['credit', 'debit'], // recommended fallback methods
      billing_currency: billingCurrency || undefined,
      payment_link: true,
      return_url: `${BASE_URL}/`,
      metadata: {
        app: 'app1',
        env: process.env.NODE_ENV || 'dev'
      }
    };

    console.log('[create-payment] Payload:', JSON.stringify(payload, null, 2));

    const resp = await axios.post(
      `${DODO_BASE}/payments`,
      payload,
      {
        headers: {
          ...authHeader(),
          'Content-Type': 'application/json'
        }
      }
    );
    const payment = resp.data;

    res.json({
      url: payment.payment_link,
      payment_id: payment.payment_id
    });
  } catch (err) {
    const status = err?.response?.status;
    const data = err?.response?.data;
    console.error('[create-payment] error:', status, data || err.message);
    res.status(status || 500).json({ error: 'Failed to create payment', details: data || err.message });
  }
});

// Query payment status by ID (used by the frontend after redirect)
app.get('/api/payment-status/:id', async (req, res) => {
  const id = req.params.id;
  try {
    // Fast path: if webhook already marked paid
    if (paidCache.has(id)) {
      return res.json({ status: 'succeeded', source: 'webhook_cache' });
    }

    const resp = await axios.get(`${DODO_BASE}/payments/${encodeURIComponent(id)}`, {
      headers: authHeader()
    });
    const payment = resp.data;
    res.json({ status: payment.status || 'unknown', source: 'api' });
  } catch (err) {
    console.error('[payment-status] error:', err.message);
    res.status(404).json({ error: 'Payment not found' });
  }
});

// Health check
app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.listen(PORT, () => {
  console.log(`App running at ${BASE_URL}`);
});