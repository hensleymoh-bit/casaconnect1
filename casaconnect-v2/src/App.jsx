import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from './context/AuthContext.jsx'
import WebPlatform from './pages/WebPlatform.jsx'
import MobileApp from './pages/MobileApp.jsx'
import PaymentModal from './components/PaymentModal.jsx'
import { PLANS } from './lib/payments.js'

export default function App() {
  const location   = useLocation()
  const { isLoggedIn, profile, signOut } = useAuth()
  const [showPayment, setShowPayment]   = useState(false)
  const [payPlan, setPayPlan]           = useState('pro')

  const openPayment = (plan) => { setPayPlan(plan); setShowPayment(true) }

  return (
    <div>
      {/* ── Top switcher bar ── */}
      <div style={{
        position:'fixed', top:0, left:0, right:0, zIndex:999,
        background:'#1A1A2E', padding:'8px 20px',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        boxShadow:'0 2px 16px rgba(0,0,0,0.4)',
        fontFamily:"'Nunito',sans-serif"
      }}>
        <span style={{ color:'#FFC300', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:16 }}>
          🏠 CasaConnect
        </span>

        <div style={{ display:'flex', gap:8, alignItems:'center' }}>
          <Link to="/" style={{ padding:'6px 14px', borderRadius:10, fontSize:13, fontWeight:800, textDecoration:'none', background: location.pathname==='/' ? '#FF6B6B' : 'rgba(255,255,255,.1)', color:'#fff', transition:'all .2s' }}>
            🖥️ Site Web
          </Link>
          <Link to="/mobile" style={{ padding:'6px 14px', borderRadius:10, fontSize:13, fontWeight:800, textDecoration:'none', background: location.pathname==='/mobile' ? '#FF6B6B' : 'rgba(255,255,255,.1)', color:'#fff', transition:'all .2s' }}>
            📱 App Mobile
          </Link>

          {isLoggedIn ? (
            <div style={{ display:'flex', gap:8, alignItems:'center' }}>
              <span style={{ color:'rgba(255,255,255,.7)', fontSize:12 }}>👤 {profile?.full_name?.split(' ')[0]}</span>
              {profile?.plan === 'basic' && (
                <button onClick={()=>openPayment('pro')} style={{ padding:'6px 14px', borderRadius:10, fontSize:12, fontWeight:800, background:'linear-gradient(135deg,#FFC300,#FF8E53)', color:'#1A1A2E', border:'none', cursor:'pointer' }}>
                  ⭐ Passer Pro
                </button>
              )}
              <button onClick={signOut} style={{ padding:'6px 12px', borderRadius:10, fontSize:12, fontWeight:800, background:'rgba(255,255,255,.1)', color:'#fff', border:'none', cursor:'pointer' }}>
                Déconnexion
              </button>
            </div>
          ) : (
            <button style={{ padding:'6px 16px', borderRadius:10, fontSize:13, fontWeight:800, background:'linear-gradient(135deg,#FF6B6B,#FF8E53)', color:'#fff', border:'none', cursor:'pointer' }}>
              Connexion
            </button>
          )}
        </div>
      </div>

      {/* Page content */}
      <div style={{ paddingTop:44 }}>
        <Routes>
          <Route path="/"       element={<WebPlatform onUpgrade={openPayment} />} />
          <Route path="/mobile" element={<MobileApp   onUpgrade={openPayment} />} />
          <Route path="*"       element={<Navigate to="/" />} />
        </Routes>
      </div>

      {/* Payment modal */}
      {showPayment && (
        <PaymentModal
          plan={payPlan}
          amount={PLANS[payPlan]?.price || 5000}
          description={`Abonnement ${PLANS[payPlan]?.name} – CasaConnect`}
          onSuccess={() => { setShowPayment(false); window.location.reload() }}
          onClose={() => setShowPayment(false)}
        />
      )}
    </div>
  )
}
