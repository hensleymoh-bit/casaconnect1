import { useState } from 'react'
import { processPayment, pollMtnStatus, PLANS } from '../lib/payments.js'
import { useAuth } from '../context/AuthContext.jsx'

const fmt = n => Number(n).toLocaleString('fr-CM')

export default function PaymentModal({ plan, amount, description, onSuccess, onClose }) {
  const { user, profile } = useAuth()
  const [method, setMethod]     = useState('mtn_momo')
  const [phone, setPhone]       = useState(profile?.phone || '')
  const [loading, setLoading]   = useState(false)
  const [status, setStatus]     = useState(null) // null | 'pending' | 'success' | 'failed'
  const [message, setMessage]   = useState('')

  const METHODS = [
    { id:'mtn_momo',     label:'MTN Mobile Money', icon:'🟡', color:'#FFC300', desc:'Approuvez sur votre téléphone MTN' },
    { id:'orange_money', label:'Orange Money',      icon:'🟠', color:'#FF6B35', desc:'Paiement via Orange Money CM' },
    { id:'card',         label:'Carte bancaire',    icon:'💳', color:'#4ECDC4', desc:'Visa / Mastercard via CinetPay' },
  ]

  const handlePay = async () => {
    if (!user) return
    if ((method === 'mtn_momo' || method === 'orange_money') && !phone) {
      setMessage('Veuillez entrer votre numéro de téléphone.')
      return
    }
    setLoading(true)
    setStatus('pending')
    setMessage('Traitement en cours...')

    const result = await processPayment({
      method,
      userId: user.id,
      amount,
      phone,
      plan,
      description,
      customerName: profile?.full_name || '',
      customerEmail: user.email || '',
    })

    if (result.success) {
      setMessage(result.message || 'Paiement initié ✅')
      if (method === 'mtn_momo' && result.referenceId && !result.demo) {
        // Poll for confirmation
        pollMtnStatus(
          result.paymentId,
          result.referenceId,
          () => { setStatus('success'); setMessage('✅ Paiement confirmé ! Votre plan est activé.'); onSuccess?.() },
          () => { setStatus('failed'); setMessage('❌ Paiement échoué ou expiré. Veuillez réessayer.') }
        )
      } else if (result.demo) {
        // Demo mode — auto-succeed after 2s
        setTimeout(() => { setStatus('success'); setMessage('✅ [DEMO] Plan activé avec succès !'); onSuccess?.() }, 2000)
      } else {
        setStatus('success')
        onSuccess?.()
      }
    } else {
      setStatus('failed')
      setMessage(result.error || 'Erreur de paiement. Veuillez réessayer.')
    }
    setLoading(false)
  }

  return (
    <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.6)', backdropFilter:'blur(6px)', zIndex:1000, display:'flex', alignItems:'center', justifyContent:'center', padding:16 }}>
      <div style={{ background:'#fff', borderRadius:24, maxWidth:480, width:'100%', padding:32, position:'relative', boxShadow:'0 40px 100px rgba(0,0,0,0.3)', fontFamily:"'Nunito',sans-serif" }}>

        {/* Close */}
        <button onClick={onClose} style={{ position:'absolute', top:16, right:16, background:'#f5f5f5', border:'none', borderRadius:10, width:36, height:36, cursor:'pointer', fontSize:18 }}>✕</button>

        {/* Header */}
        <div style={{ marginBottom:24 }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:24, fontWeight:800, color:'#1A1A2E' }}>💳 Paiement sécurisé</div>
          <div style={{ fontSize:14, color:'#888', marginTop:4 }}>{description}</div>
          <div style={{ marginTop:12, background:'linear-gradient(135deg,#FF6B6B,#FF8E53)', borderRadius:14, padding:'12px 20px', display:'inline-block' }}>
            <span style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800, color:'#fff' }}>{fmt(amount)} FCFA</span>
          </div>
        </div>

        {status === 'success' ? (
          <div style={{ textAlign:'center', padding:'20px 0' }}>
            <div style={{ fontSize:64, marginBottom:16 }}>🎉</div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:800, color:'#10B981', marginBottom:8 }}>Paiement réussi !</div>
            <div style={{ fontSize:14, color:'#666' }}>{message}</div>
            <button onClick={onClose} style={{ marginTop:20, padding:'12px 32px', background:'linear-gradient(135deg,#FF6B6B,#FF8E53)', color:'#fff', border:'none', borderRadius:14, fontWeight:800, fontSize:15, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>
              Continuer →
            </button>
          </div>
        ) : status === 'failed' ? (
          <div style={{ textAlign:'center', padding:'20px 0' }}>
            <div style={{ fontSize:56, marginBottom:12 }}>❌</div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800, color:'#EF4444' }}>Paiement échoué</div>
            <div style={{ fontSize:14, color:'#666', marginTop:6, marginBottom:20 }}>{message}</div>
            <button onClick={()=>setStatus(null)} style={{ padding:'12px 28px', background:'#1A1A2E', color:'#fff', border:'none', borderRadius:14, fontWeight:800, cursor:'pointer', fontFamily:"'Nunito',sans-serif" }}>
              Réessayer
            </button>
          </div>
        ) : (
          <>
            {/* Method selector */}
            <div style={{ marginBottom:20 }}>
              <div style={{ fontSize:13, fontWeight:800, color:'#1A1A2E', textTransform:'uppercase', letterSpacing:1, marginBottom:10 }}>Choisir le mode de paiement</div>
              <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                {METHODS.map(m => (
                  <div key={m.id} onClick={()=>setMethod(m.id)} style={{ display:'flex', gap:14, alignItems:'center', padding:'14px 16px', borderRadius:16, border:`2.5px solid ${method===m.id ? m.color : '#FFE0D0'}`, background: method===m.id ? `${m.color}11` : '#fff', cursor:'pointer', transition:'all .2s' }}>
                    <span style={{ fontSize:28 }}>{m.icon}</span>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:800, color:'#1A1A2E', fontSize:15 }}>{m.label}</div>
                      <div style={{ fontSize:12, color:'#888' }}>{m.desc}</div>
                    </div>
                    <div style={{ width:20, height:20, borderRadius:'50%', border:`2.5px solid ${method===m.id ? m.color : '#ddd'}`, background: method===m.id ? m.color : 'transparent', transition:'all .2s' }} />
                  </div>
                ))}
              </div>
            </div>

            {/* Phone number for mobile money */}
            {(method === 'mtn_momo' || method === 'orange_money') && (
              <div style={{ marginBottom:20 }}>
                <div style={{ fontSize:13, fontWeight:800, color:'#1A1A2E', marginBottom:8 }}>
                  Numéro {method === 'mtn_momo' ? 'MTN' : 'Orange'} (+237)
                </div>
                <input
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+237 6XX XXX XXX"
                  style={{ width:'100%', border:'2px solid #FFE0D0', borderRadius:14, padding:'12px 16px', fontSize:15, fontWeight:700, color:'#1A1A2E', fontFamily:"'Nunito',sans-serif", outline:'none' }}
                />
                <div style={{ fontSize:12, color:'#888', marginTop:6 }}>
                  {method === 'mtn_momo'
                    ? '⚡ Vous recevrez une demande d\'approbation sur votre téléphone MTN'
                    : '🟠 Vous serez redirigé vers la page Orange Money pour confirmer'}
                </div>
              </div>
            )}

            {/* Status message */}
            {message && (
              <div style={{ background:'#FFF3E0', borderRadius:12, padding:'10px 14px', marginBottom:16, fontSize:13, color:'#E65100', fontWeight:700 }}>
                {status === 'pending' ? '⏳ ' : ''}{message}
              </div>
            )}

            {/* Pay button */}
            <button
              onClick={handlePay}
              disabled={loading}
              style={{ width:'100%', padding:16, background: loading ? '#ccc' : 'linear-gradient(135deg,#FF6B6B,#FF8E53)', color:'#fff', border:'none', borderRadius:16, fontWeight:800, fontSize:16, cursor: loading ? 'not-allowed' : 'pointer', fontFamily:"'Nunito',sans-serif", transition:'all .2s' }}>
              {loading ? '⏳ Traitement...' : `Payer ${fmt(amount)} FCFA`}
            </button>

            <div style={{ textAlign:'center', marginTop:12, fontSize:11, color:'#aaa' }}>
              🔒 Paiement sécurisé · MTN MoMo · Orange Money · CinetPay
            </div>
          </>
        )}
      </div>
    </div>
  )
}
