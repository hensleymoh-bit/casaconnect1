/**
 * CasaConnect Payment Integration
 * Supports: MTN Mobile Money, Orange Money Cameroun, Card (via CinetPay)
 *
 * MTN MoMo API: https://momodeveloper.mtn.com
 * Orange Money: https://developer.orange.com/apis/om-cameroon
 * CinetPay (card fallback): https://cinetpay.com
 */

import { paymentsApi } from './supabase.js'

// ─── PLAN PRICES (FCFA) ───────────────────────────────────
export const PLANS = {
  basic:  { name: 'Basique',  price: 0,     listings: 1,   label: 'Gratuit',           featured: false },
  pro:    { name: 'Pro',      price: 5000,  listings: 5,   label: '5 000 FCFA/mois',   featured: true  },
  agency: { name: 'Agence',   price: 15000, listings: 999, label: '15 000 FCFA/mois',  featured: true  },
}

export const LISTING_BOOST = {
  featured_7d:  { price: 2500,  label: '2 500 FCFA – Mis en avant 7 jours'  },
  featured_30d: { price: 7500,  label: '7 500 FCFA – Mis en avant 30 jours' },
}

// ─── MTN MOBILE MONEY ─────────────────────────────────────
export const mtnMomo = {
  /**
   * Initiate MTN MoMo payment (Collections API)
   * Docs: https://momodeveloper.mtn.com/api-documentation/collection
   *
   * In production, this call goes through YOUR backend to keep API keys safe.
   * Here we simulate the flow and show the correct structure.
   */
  requestPayment: async ({ userId, amount, phone, planOrItem, description }) => {
    // 1. Create pending payment record in DB
    const { data: payment, error: dbErr } = await paymentsApi.create({
      user_id: userId,
      amount,
      currency: 'XAF',
      plan: planOrItem,
      payment_method: 'mtn_momo',
      phone_number: phone,
      status: 'pending',
      metadata: { description },
    })
    if (dbErr) return { success: false, error: dbErr.message }

    // 2. Call your backend endpoint which calls MTN MoMo Collections API
    //    Your backend handles: Authorization, X-Target-Environment, X-Reference-Id headers
    try {
      const res = await fetch('/api/payments/mtn/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId: payment.id,
          amount: amount.toString(),
          currency: 'XAF',
          externalId: payment.id,
          payer: { partyIdType: 'MSISDN', partyId: phone.replace('+', '') },
          payerMessage: description,
          payeeNote: `CasaConnect – ${planOrItem}`,
        }),
      })
      const result = await res.json()

      if (result.referenceId) {
        await paymentsApi.update(payment.id, { provider_ref: result.referenceId })
        return {
          success: true,
          paymentId: payment.id,
          referenceId: result.referenceId,
          message: `✅ Demande envoyée au ${phone}. Approuvez le paiement MTN MoMo sur votre téléphone.`,
        }
      }
      return { success: false, error: result.message || 'Erreur MTN MoMo' }
    } catch {
      // DEMO MODE – simulate success when backend not yet connected
      console.warn('MTN MoMo: backend not connected, running in demo mode')
      return {
        success: true,
        paymentId: payment.id,
        demo: true,
        message: `📱 [DEMO] Demande MTN MoMo envoyée au ${phone} pour ${amount.toLocaleString('fr-CM')} FCFA`,
      }
    }
  },

  /**
   * Check payment status (poll after user approves on phone)
   * Call this every 3s for up to 60s after requestPayment
   */
  checkStatus: async (paymentId, referenceId) => {
    try {
      const res = await fetch(`/api/payments/mtn/status/${referenceId}`)
      const result = await res.json()
      if (result.status === 'SUCCESSFUL') {
        await paymentsApi.update(paymentId, { status: 'success' })
        return { status: 'success' }
      }
      if (result.status === 'FAILED') {
        await paymentsApi.update(paymentId, { status: 'failed' })
        return { status: 'failed' }
      }
      return { status: 'pending' }
    } catch {
      return { status: 'pending', demo: true }
    }
  },
}

// ─── ORANGE MONEY ─────────────────────────────────────────
export const orangeMoney = {
  /**
   * Orange Money Cameroun payment
   * Docs: https://developer.orange.com/apis/om-cameroon/getting-started
   */
  requestPayment: async ({ userId, amount, phone, planOrItem, description }) => {
    const { data: payment, error: dbErr } = await paymentsApi.create({
      user_id: userId,
      amount,
      currency: 'XAF',
      plan: planOrItem,
      payment_method: 'orange_money',
      phone_number: phone,
      status: 'pending',
      metadata: { description },
    })
    if (dbErr) return { success: false, error: dbErr.message }

    try {
      const res = await fetch('/api/payments/orange/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentId: payment.id,
          amount,
          subscriberNumber: phone.replace('+237', '').replace(/\s/g, ''),
          description,
          orderId: payment.id,
          returnUrl: `${window.location.origin}/payment/callback?id=${payment.id}`,
          cancelUrl: `${window.location.origin}/payment/cancel?id=${payment.id}`,
        }),
      })
      const result = await res.json()

      if (result.payment_url) {
        await paymentsApi.update(payment.id, { provider_ref: result.pay_token })
        return {
          success: true,
          paymentId: payment.id,
          paymentUrl: result.payment_url,
          message: 'Redirection vers Orange Money...',
        }
      }
      return { success: false, error: result.message || 'Erreur Orange Money' }
    } catch {
      console.warn('Orange Money: backend not connected, demo mode')
      return {
        success: true,
        paymentId: payment.id,
        demo: true,
        message: `🟠 [DEMO] Paiement Orange Money de ${amount.toLocaleString('fr-CM')} FCFA initié pour ${phone}`,
      }
    }
  },
}

// ─── CINETPAY (CARD FALLBACK) ─────────────────────────────
export const cinetpay = {
  /**
   * CinetPay – accepts Visa/Mastercard in Cameroon
   * Docs: https://docs.cinetpay.com
   * Sign up: https://cinetpay.com (free test account)
   */
  requestPayment: async ({ userId, amount, planOrItem, description, customerName, customerEmail }) => {
    const { data: payment, error: dbErr } = await paymentsApi.create({
      user_id: userId,
      amount,
      currency: 'XAF',
      plan: planOrItem,
      payment_method: 'card',
      status: 'pending',
      metadata: { description },
    })
    if (dbErr) return { success: false, error: dbErr.message }

    // CinetPay uses a JS SDK initialized with your API key
    // In production: load https://cdn.cinetpay.com/seamless/main.js
    // then call CinetPay.setConfig({ apikey, site_id, ... })
    const transactionId = payment.id.replace(/-/g, '').slice(0, 24)

    try {
      const res = await fetch('/api/payments/cinetpay/initiate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          apikey: import.meta.env.VITE_CINETPAY_KEY,
          site_id: import.meta.env.VITE_CINETPAY_SITE_ID,
          transaction_id: transactionId,
          amount,
          currency: 'XAF',
          description,
          customer_name: customerName,
          customer_email: customerEmail,
          return_url: `${window.location.origin}/payment/callback?id=${payment.id}`,
          notify_url: `${window.location.origin}/api/payments/cinetpay/webhook`,
        }),
      })
      const result = await res.json()
      if (result.data?.payment_url) {
        window.location.href = result.data.payment_url
        return { success: true, paymentId: payment.id }
      }
      return { success: false, error: result.message }
    } catch {
      console.warn('CinetPay: backend not connected, demo mode')
      return {
        success: true,
        paymentId: payment.id,
        demo: true,
        message: `💳 [DEMO] Paiement carte de ${amount.toLocaleString('fr-CM')} FCFA initié`,
      }
    }
  },
}

// ─── UNIFIED PAYMENT HANDLER ──────────────────────────────
export async function processPayment({ method, userId, amount, phone, plan, description, customerName, customerEmail }) {
  switch (method) {
    case 'mtn_momo':
      return mtnMomo.requestPayment({ userId, amount, phone, planOrItem: plan, description })
    case 'orange_money':
      return orangeMoney.requestPayment({ userId, amount, phone, planOrItem: plan, description })
    case 'card':
      return cinetpay.requestPayment({ userId, amount, planOrItem: plan, description, customerName, customerEmail })
    default:
      return { success: false, error: 'Méthode de paiement inconnue' }
  }
}

// ─── POLL FOR MTN STATUS ──────────────────────────────────
export function pollMtnStatus(paymentId, referenceId, onSuccess, onFail, maxAttempts = 20) {
  let attempts = 0
  const interval = setInterval(async () => {
    attempts++
    const result = await mtnMomo.checkStatus(paymentId, referenceId)
    if (result.status === 'success') { clearInterval(interval); onSuccess() }
    if (result.status === 'failed')  { clearInterval(interval); onFail() }
    if (attempts >= maxAttempts)     { clearInterval(interval); onFail('timeout') }
  }, 3000)
  return () => clearInterval(interval)
}
