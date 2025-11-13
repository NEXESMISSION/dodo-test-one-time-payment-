# 🚀 Vercel Deployment Guide - Complete Step-by-Step

This guide will walk you through deploying your Dodo Payments app to Vercel.

---

## ✅ Prerequisites Checklist

- [x] Code pushed to GitHub: `https://github.com/NEXESMISSION/dodo-test-one-time-payment-.git`
- [ ] Vercel account (create at https://vercel.com)
- [ ] Dodo Payments Test credentials ready

---

## 📝 Step 1: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel Dashboard**
   - Visit: https://vercel.com/new
   - Sign in with GitHub

2. **Import Your GitHub Repository**
   - Click "Import Project"
   - Select: `NEXESMISSION/dodo-test-one-time-payment-`
   - Click "Import"

3. **Configure Project**
   - **Project Name**: `dodo-payment-demo` (or your choice)
   - **Framework Preset**: Other
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: Leave empty
   - **Output Directory**: Leave empty
   - Click "Deploy"

### Option B: Deploy via Vercel CLI

```bash
npm install -g vercel
cd "C:\Users\saif\Desktop\deep dive integration\app1"
vercel
```

---

## 🔐 Step 2: Configure Environment Variables (CRITICAL!)

After deployment, you **MUST** set these environment variables:

1. Go to your Vercel project dashboard
2. Click **Settings** → **Environment Variables**
3. Add each variable below:

### Required Environment Variables:

| Variable Name | Value | Where to Get It |
|---------------|-------|-----------------|
| `DODO_API_KEY` | `rW5fgiNOVMXMUciK.r2ck2SxjcKai9cfHn1oUraGCAvp60fPvnfav3Ds11yg8N0qJ` | Your current .env file |
| `DODO_WEBHOOK_SECRET` | `whsec_VLdeNzaytIcyC9dnFSqg3hFi54/hR9JY` | Your current .env file |
| `DODO_API_BASE_URL` | `https://test.dodopayments.com` | For test mode |
| `PRODUCT_ID` | `pdt_5tLxG63fiMSOduc1HtGFw` | Your current .env file |
| `BASE_URL` | `https://your-app.vercel.app` | ⚠️ Replace with your actual Vercel URL |
| `DEFAULT_AMOUNT` | `1000` | $10.00 USD |
| `DODO_BILLING_CURRENCY` | `USD` | Currency code |

### ⚠️ Important Notes:
- Set all variables for **Production**, **Preview**, and **Development** environments
- After adding variables, **Redeploy** your project (Deployments → ... → Redeploy)

---

## 🔗 Step 3: Configure Webhook in Dodo Payments Dashboard

1. **Get Your Vercel Deployment URL**
   - Example: `https://dodo-payment-demo.vercel.app`

2. **Go to Dodo Payments Dashboard**
   - Login at: https://test.dodopayments.com (for test mode)
   - Navigate to: **Settings** → **Webhooks** → **Add Endpoint**

3. **Configure Webhook**
   - **Endpoint URL**: `https://your-app.vercel.app/webhooks/dodo`
   - **Events to send**:
     - ✅ `payment.succeeded`
     - ✅ `payment.failed`
     - ✅ `payment.processing`
     - ✅ `payment.cancelled`
   - Click **Save**

4. **Verify Webhook Secret**
   - Copy the webhook secret from Dodo Dashboard
   - Ensure it matches `DODO_WEBHOOK_SECRET` in Vercel environment variables

---

## ✅ Step 4: Test Your Deployment

1. **Visit Your Live Site**
   ```
   https://your-app.vercel.app
   ```

2. **Test Payment Flow**
   - Click "Buy Now" button
   - Complete test payment (use test card details)
   - Verify circle turns green
   - Reload page → Circle should stay green ✅
   - Click "Cancel Payment" → Circle turns red ✅

3. **Check Logs**
   - Vercel Dashboard → Your Project → **Logs**
   - Look for webhook verification logs
   - Should see: `[webhook] payment.succeeded`

---

## 🔍 Troubleshooting

### Issue 1: "Payment creation failed"
**Solution:**
- Check Vercel logs for error details
- Verify all environment variables are set correctly
- Ensure `BASE_URL` matches your actual Vercel URL

### Issue 2: "Circle doesn't turn green after payment"
**Solution:**
- Verify webhook is configured in Dodo Dashboard
- Check webhook endpoint: `https://your-app.vercel.app/webhooks/dodo`
- Check Vercel logs for webhook errors
- Verify `DODO_WEBHOOK_SECRET` is correct

### Issue 3: "Minimum amount required" error
**Solution:**
- Ensure `DEFAULT_AMOUNT` is at least `1000` (for USD)
- Check `DODO_BILLING_CURRENCY` is set to `USD`

### Issue 4: "Webhook signature verification failed"
**Solution:**
- Copy webhook secret from Dodo Dashboard
- Update `DODO_WEBHOOK_SECRET` in Vercel
- Redeploy the project

---

## 🌐 Going Live (Production Mode)

When ready for production:

1. **Get Live Credentials**
   - Switch to Live mode in Dodo Dashboard
   - Get Live API Key
   - Get Live Webhook Secret
   - Create Live Product

2. **Update Environment Variables**
   ```
   DODO_API_KEY=<live_api_key>
   DODO_WEBHOOK_SECRET=<live_webhook_secret>
   DODO_API_BASE_URL=https://live.dodopayments.com
   PRODUCT_ID=<live_product_id>
   BASE_URL=https://your-production-domain.com
   ```

3. **Update Webhook**
   - In Live Dodo Dashboard, set webhook to production URL
   - Endpoint: `https://your-production-domain.com/webhooks/dodo`

4. **Test Thoroughly**
   - Test with real payment methods
   - Verify webhook events
   - Monitor logs

---

## 📊 Monitoring Your App

### Vercel Dashboard
- **Deployments**: View deployment history
- **Logs**: Real-time server logs
- **Analytics**: Traffic and performance metrics

### Dodo Payments Dashboard
- **Payments**: View all transactions
- **Webhooks**: Monitor webhook deliveries
- **Logs**: API request logs

---

## 🎯 Quick Reference: Important URLs

| Resource | URL |
|----------|-----|
| **Your GitHub Repo** | https://github.com/NEXESMISSION/dodo-test-one-time-payment-.git |
| **Vercel Dashboard** | https://vercel.com/dashboard |
| **Dodo Test Dashboard** | https://test.dodopayments.com |
| **Dodo Live Dashboard** | https://live.dodopayments.com |
| **Dodo Documentation** | https://docs.dodopayments.com |

---

## 💡 Pro Tips

1. **Always test in Test Mode first** before going live
2. **Never commit .env file** (it's in .gitignore)
3. **Use different webhook secrets** for test and live
4. **Monitor webhook deliveries** in Dodo Dashboard
5. **Set up Vercel notifications** for deployment failures
6. **Use environment-specific domains** (test vs production)

---

## ✅ Deployment Checklist

- [ ] Code pushed to GitHub
- [ ] Project deployed to Vercel
- [ ] All environment variables configured
- [ ] Project redeployed after setting variables
- [ ] Webhook configured in Dodo Dashboard
- [ ] Test payment completed successfully
- [ ] Circle turns green after payment
- [ ] Circle persists after page reload
- [ ] Cancel button works
- [ ] Webhook logs show in Vercel

---

## 🆘 Need Help?

- **Vercel Support**: https://vercel.com/support
- **Dodo Payments Docs**: https://docs.dodopayments.com
- **GitHub Issues**: Create an issue in your repository

---

🎉 **Congratulations!** Your Dodo Payments app is now live on Vercel!
