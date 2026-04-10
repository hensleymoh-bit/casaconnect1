import { useState } from "react";

/* ─── DATA ─── */
const LISTINGS = [
  { id:1, title:"Appart 3P Moderne", location:"Bastos, Yaoundé", city:"Yaoundé", price:180000, deposit:360000, type:"Appartement", beds:3, baths:2, sqm:130, furnished:true, verified:true, agent:true, agentName:"Immo Cameroun", agentRating:4.8, agentReviews:34, badge:"Vedette", amenities:["Eau","Électricité","Sécurité","Parking","Clim"], posted:"Il y a 2j", img:"🏙️", g1:"#FF6B6B", g2:"#FF8E53", mode:"rent" },
  { id:2, title:"Studio Meublé Akwa", location:"Akwa, Douala", city:"Douala", price:75000, deposit:150000, type:"Studio", beds:1, baths:1, sqm:40, furnished:true, verified:true, agent:false, agentName:"M. Jean-Paul Mbarga", agentRating:4.5, agentReviews:12, badge:"Nouveau", amenities:["Eau","Électricité","WiFi"], posted:"Aujourd'hui", img:"🌆", g1:"#4ECDC4", g2:"#44A08D", mode:"rent" },
  { id:3, title:"Villa 4CH + Jardin", location:"Omnisports, Yaoundé", city:"Yaoundé", price:450000, deposit:900000, type:"Villa", beds:4, baths:3, sqm:280, furnished:false, verified:true, agent:true, agentName:"Elite Realty CM", agentRating:4.9, agentReviews:67, badge:"Populaire", amenities:["Eau","Électricité","Sécurité","Parking","Jardin"], posted:"Il y a 3j", img:"🏡", g1:"#A18CD1", g2:"#FBC2EB", mode:"buy" },
  { id:4, title:"Chambre Self-Contain", location:"Ndokoti, Douala", city:"Douala", price:35000, deposit:70000, type:"Chambre", beds:1, baths:1, sqm:25, furnished:false, verified:false, agent:false, agentName:"Mme. Adjoua", agentRating:3.9, agentReviews:5, badge:null, amenities:["Eau","Électricité"], posted:"Il y a 1sem", img:"🏠", g1:"#F7971E", g2:"#FFD200", mode:"rent" },
  { id:5, title:"Duplex 5P Sécurisé", location:"Bonamoussadi, Douala", city:"Douala", price:350000, deposit:700000, type:"Duplex", beds:5, baths:3, sqm:220, furnished:true, verified:true, agent:true, agentName:"Douala Properties", agentRating:4.7, agentReviews:41, badge:"Vedette", amenities:["Eau","Électricité","Sécurité","Parking","Clim","Piscine"], posted:"Il y a 5j", img:"🏰", g1:"#56CCF2", g2:"#2F80ED", mode:"rent" },
  { id:6, title:"Appart 2P Calme Bali", location:"Bali, Bamenda", city:"Bamenda", price:60000, deposit:120000, type:"Appartement", beds:2, baths:1, sqm:80, furnished:false, verified:true, agent:false, agentName:"M. Peter Ngwa", agentRating:4.3, agentReviews:8, badge:null, amenities:["Eau","Électricité"], posted:"Il y a 2j", img:"🌿", g1:"#11998E", g2:"#38EF7D", mode:"rent" },
  { id:7, title:"Maison 3CH Nkwen", location:"Nkwen, Bamenda", city:"Bamenda", price:95000, deposit:190000, type:"Maison", beds:3, baths:2, sqm:110, furnished:false, verified:true, agent:true, agentName:"NW Properties", agentRating:4.6, agentReviews:19, badge:"Nouveau", amenities:["Eau","Électricité","Parking","Jardin"], posted:"Aujourd'hui", img:"🏘️", g1:"#F953C6", g2:"#B91D73", mode:"buy" },
  { id:8, title:"Studio Étudiant Ngoa", location:"Ngoa-Ekele, Yaoundé", city:"Yaoundé", price:40000, deposit:80000, type:"Studio", beds:1, baths:1, sqm:30, furnished:true, verified:true, agent:false, agentName:"M. Samba Fon", agentRating:4.1, agentReviews:6, badge:null, amenities:["Eau","Électricité","WiFi"], posted:"Il y a 4j", img:"📚", g1:"#FC5C7D", g2:"#6A3093", mode:"rent" },
];

const CATS = [
  { icon:"🛏", label:"Chambres", color:"#FF6B6B" },
  { icon:"🏢", label:"Studios", color:"#4ECDC4" },
  { icon:"🏠", label:"Appartements", color:"#A18CD1" },
  { icon:"🏡", label:"Maisons", color:"#F7971E" },
  { icon:"🏰", label:"Duplex", color:"#56CCF2" },
  { icon:"🌟", label:"Villas", color:"#F953C6" },
];

const MESSAGES = [
  { id:1, name:"Marie Tchoupo", msg:"Bonjour, est-ce que l'appart est...", time:"09:32", unread:2, g1:"#FF6B6B", g2:"#FF8E53", icon:"👩" },
  { id:2, name:"Paul Nkemdirim", msg:"Je souhaite visiter le duplex ce...", time:"Hier", unread:0, g1:"#4ECDC4", g2:"#44A08D", icon:"👨" },
  { id:3, name:"Immo Cameroun", msg:"Votre annonce a été vérifiée ✅", time:"Lun", unread:1, g1:"#A18CD1", g2:"#FBC2EB", icon:"🏢" },
  { id:4, name:"Elite Realty CM", msg:"Merci pour votre intérêt, nous...", time:"Dim", unread:0, g1:"#F7971E", g2:"#FFD200", icon:"🏢" },
];

const NOTIFS = [
  { icon:"🏠", text:"Nouveau logement à Bastos correspond à votre budget", time:"Il y a 5min", color:"#FF6B6B" },
  { icon:"✅", text:"Votre annonce a été vérifiée et publiée", time:"Il y a 1h", color:"#10B981" },
  { icon:"💬", text:"Marie T. a répondu à votre message", time:"Il y a 2h", color:"#4ECDC4" },
  { icon:"⭐", text:"Paul N. a laissé un avis 5 étoiles", time:"Hier", color:"#FFC300" },
  { icon:"🔥", text:"Prix réduit sur un appart que vous avez sauvé", time:"Hier", color:"#F7971E" },
];

const fmt = n => n.toLocaleString("fr-CM");
const Stars = ({ r }) => <span style={{color:"#FFC300",fontSize:12}}>{"★".repeat(Math.floor(r))}{"☆".repeat(5-Math.floor(r))}<span style={{color:"#888",marginLeft:3,fontSize:11}}>{r}</span></span>;

/* ═══════════════════════════════════════════════════════════
   ROOT
═══════════════════════════════════════════════════════════ */
export default function MobileApp() {
  const [screen, setScreen] = useState("home");
  const [tab, setTab]       = useState("home");
  const [selected, setSelected] = useState(null);
  const [saved, setSaved]   = useState([1,5]);
  const [search, setSearch] = useState("");
  const [filterCity, setFilterCity] = useState("Toutes");
  const [filterMode, setFilterMode] = useState("rent");
  const [budget, setBudget] = useState(500000);
  const [activeCat, setActiveCat] = useState(null);
  const [showContact, setShowContact] = useState(false);
  const [showFilter, setShowFilter]   = useState(false);
  const [showNotif, setShowNotif]     = useState(false);
  const [chatOpen, setChatOpen]       = useState(null);
  const [postStep, setPostStep]       = useState(1);
  const [profileTab, setProfileTab]   = useState("saved");

  const toggleSave = id => setSaved(p => p.includes(id) ? p.filter(x=>x!==id) : [...p,id]);

  const filtered = LISTINGS.filter(l =>
    (filterMode === "all" || l.mode === filterMode) &&
    (filterCity === "Toutes" || l.city === filterCity) &&
    l.price <= budget &&
    (!activeCat || CATS.find(c=>c.label===activeCat)?.label.toLowerCase().startsWith(l.type.slice(0,4).toLowerCase().trim())) &&
    (search === "" || l.title.toLowerCase().includes(search.toLowerCase()) || l.location.toLowerCase().includes(search.toLowerCase()))
  );

  const go = (s, t) => { setScreen(s); if(t) setTab(t); };

  return (
    <div style={{ minHeight:"100vh", background:"#1A1A2E", display:"flex", alignItems:"center", justifyContent:"center", padding:"24px 16px 40px", fontFamily:"sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Syne:wght@700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        .nun{font-family:'Nunito',sans-serif;}
        .syne{font-family:'Syne',sans-serif;}

        /* PHONE CHROME */
        .phone{
          width:390px; min-height:844px;
          background:#F8F4EF;
          border-radius:50px;
          box-shadow:
            0 0 0 2px #333,
            0 0 0 6px #111,
            0 0 0 8px #2a2a2a,
            0 40px 120px rgba(0,0,0,.8),
            inset 0 1px 0 rgba(255,255,255,.1);
          overflow:hidden; position:relative;
          display:flex; flex-direction:column;
        }
        .status-bar{
          background:#fff; padding:14px 28px 8px;
          display:flex; justify-content:space-between; align-items:center;
          flex-shrink:0;
        }
        .notch{
          position:absolute; top:0; left:50%; transform:translateX(-50%);
          width:120px; height:32px;
          background:#111; border-radius:0 0 20px 20px; z-index:10;
        }
        .screen-content{
          flex:1; overflow-y:auto; overflow-x:hidden;
          scroll-behavior:smooth;
          -webkit-overflow-scrolling:touch;
          padding-bottom:80px;
        }
        .screen-content::-webkit-scrollbar{display:none;}

        /* BOTTOM NAV */
        .bnav{
          position:absolute; bottom:0; left:0; right:0; height:80px;
          background:#fff;
          border-top:1.5px solid #FFE0D0;
          display:flex; align-items:center; justify-content:space-around;
          padding:0 4px 12px;
          border-radius:0 0 42px 42px;
          z-index:20;
          box-shadow:0 -8px 24px rgba(0,0,0,.06);
        }
        .nb{
          display:flex; flex-direction:column; align-items:center; gap:2px;
          cursor:pointer; background:none; border:none; padding:8px 12px;
          border-radius:16px; transition:all .2s;
        }
        .nb:active{transform:scale(.9);}
        .nb .ico{font-size:22px; line-height:1;}
        .nb .lbl{font-size:10px; font-weight:800; font-family:'Nunito',sans-serif;}

        /* CARDS */
        .lcard{
          background:#fff; border-radius:20px;
          overflow:hidden; cursor:pointer;
          transition:transform .2s, box-shadow .2s;
          box-shadow:0 4px 16px rgba(0,0,0,.08);
          flex-shrink:0;
        }
        .lcard:active{transform:scale(.97);}

        .pill{
          border:2px solid #FFE0D0; background:#fff; color:#E65100;
          border-radius:20px; padding:6px 14px;
          font-family:'Nunito',sans-serif; font-size:12px; font-weight:800;
          cursor:pointer; white-space:nowrap; transition:all .2s; flex-shrink:0;
        }
        .pill.active{background:linear-gradient(135deg,#FF6B6B,#FF8E53); color:#fff; border-color:transparent;}

        .btn{
          border:none; cursor:pointer; font-family:'Nunito',sans-serif; font-weight:800;
          border-radius:16px; transition:all .2s;
        }
        .btn:active{transform:scale(.96);}
        .btn-r{background:linear-gradient(135deg,#FF6B6B,#FF8E53); color:#fff;}
        .btn-g{background:linear-gradient(135deg,#11998E,#38EF7D); color:#fff;}
        .btn-w{background:#fff; color:#FF6B6B; border:2px solid #FFE0D0;}

        .tag{
          background:#FFF3E0; color:#E65100; border-radius:8px;
          padding:4px 10px; font-size:11px; font-weight:800;
          font-family:'Nunito',sans-serif;
        }

        .sheet{
          position:absolute; bottom:0; left:0; right:0;
          background:#fff; border-radius:28px 28px 0 0;
          z-index:50; padding:0 20px 100px;
          max-height:88%;
          overflow-y:auto;
          box-shadow:0 -20px 60px rgba(0,0,0,.2);
          animation:slideUp .3s ease;
        }
        .sheet::-webkit-scrollbar{display:none;}
        @keyframes slideUp{from{transform:translateY(100%)} to{transform:translateY(0)}}

        .backdrop{
          position:absolute; inset:0; background:rgba(0,0,0,.5);
          z-index:45; backdrop-filter:blur(3px);
        }

        .hero-grad{
          background:linear-gradient(135deg,#FF6B6B,#FF8E53,#FFC300);
          background-size:200%;
          animation:hg 6s ease infinite;
        }
        @keyframes hg{0%{background-position:0%}50%{background-position:100%}100%{background-position:0%}}

        .swipe-cards{
          display:flex; gap:14px; overflow-x:auto; padding:0 20px 4px;
        }
        .swipe-cards::-webkit-scrollbar{display:none;}

        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        .fu{animation:fadeUp .35s ease both;}
        .fu2{animation:fadeUp .35s .08s ease both;}
        .fu3{animation:fadeUp .35s .16s ease both;}
        .fu4{animation:fadeUp .35s .24s ease both;}

        .vbadge{
          display:inline-flex;align-items:center;gap:3px;border-radius:12px;
          padding:2px 8px;font-size:10px;font-weight:800;font-family:'Nunito',sans-serif;
        }
        .vok{background:#D1FAE5;color:#065F46;}
        .vno{background:#FEF9C3;color:#854D0E;}

        .input{
          width:100%; border:2px solid #FFE0D0; border-radius:14px;
          padding:12px 16px; font-size:14px; font-weight:600;
          background:#FFF9F5; color:#1A1A2E; font-family:'Nunito',sans-serif;
        }
        .input:focus{outline:none; border-color:#FF6B6B;}

        .seg{display:flex;background:#FFE0D0;border-radius:14px;padding:3px;gap:3px;}
        .seg-btn{flex:1;border:none;cursor:pointer;padding:9px 4px;border-radius:11px;font-family:'Nunito',sans-serif;font-size:13px;font-weight:800;transition:all .2s;}

        /* Chat bubble */
        .bubble-me{background:linear-gradient(135deg,#FF6B6B,#FF8E53);color:#fff;border-radius:18px 18px 4px 18px;padding:10px 14px;max-width:75%;align-self:flex-end;}
        .bubble-other{background:#fff;color:#1A1A2E;border-radius:18px 18px 18px 4px;padding:10px 14px;max-width:75%;align-self:flex-start;box-shadow:0 2px 8px rgba(0,0,0,.08);}

        /* Step indicator */
        .step-dot{width:8px;height:8px;border-radius:50%;transition:all .3s;}
      `}</style>

      {/* ── OUTER WRAPPER: phone + label ── */}
      <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:20 }}>

        {/* APP TITLE */}
        <div style={{ textAlign:"center" }}>
          <div className="syne" style={{ color:"#FFC300", fontSize:32, fontWeight:800, letterSpacing:1 }}>🏠 CasaConnect</div>
          <div className="nun" style={{ color:"rgba(255,255,255,.5)", fontSize:13, marginTop:4 }}>Application Mobile — Cameroun 🇨🇲</div>
        </div>

        {/* PHONE FRAME */}
        <div className="phone">
          <div className="notch" />

          {/* STATUS BAR */}
          <div className="status-bar" style={{ paddingTop:38 }}>
            <span className="nun" style={{ fontSize:13, fontWeight:800, color:"#1A1A2E" }}>9:41</span>
            <span style={{ fontSize:13 }}>📶 🔋</span>
          </div>

          {/* ════════ SCREENS ════════ */}
          <div className="screen-content">

            {/* ▓▓ HOME SCREEN ▓▓ */}
            {tab === "home" && (
              <div className="fu">
                {/* Header */}
                <div style={{ padding:"16px 20px 0", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <div className="nun" style={{ fontSize:13, color:"#888", fontWeight:700 }}>Bonjour 👋</div>
                    <div className="syne" style={{ fontSize:22, fontWeight:800, color:"#1A1A2E" }}>Trouvez votre</div>
                    <div className="syne" style={{ fontSize:22, fontWeight:800, color:"#FF6B6B" }}>maison idéale</div>
                  </div>
                  <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                    <div onClick={()=>setShowNotif(true)} style={{ width:40, height:40, background:"#FFF3E0", borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", position:"relative", fontSize:20 }}>
                      🔔
                      <span style={{ position:"absolute", top:6, right:6, width:8, height:8, background:"#FF6B6B", borderRadius:"50%" }} />
                    </div>
                    <div style={{ width:40, height:40, background:"linear-gradient(135deg,#FF6B6B,#FF8E53)", borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>👤</div>
                  </div>
                </div>

                {/* Search bar */}
                <div style={{ padding:"16px 20px 0" }}>
                  <div style={{ background:"#fff", borderRadius:16, padding:"12px 16px", display:"flex", alignItems:"center", gap:10, boxShadow:"0 4px 16px rgba(0,0,0,.08)", border:"2px solid #FFE0D0" }}
                    onClick={()=>setTab("search")}>
                    <span style={{ fontSize:18 }}>🔍</span>
                    <span className="nun" style={{ color:"#BBB", fontSize:14, fontWeight:600 }}>Rechercher quartier, ville...</span>
                  </div>
                </div>

                {/* Rent/Buy toggle */}
                <div style={{ padding:"14px 20px 0" }}>
                  <div className="seg">
                    {[["Louer","rent"],["Acheter","buy"]].map(([l,m])=>(
                      <button key={m} className="seg-btn" onClick={()=>setFilterMode(m)}
                        style={{ background: filterMode===m ? "#FF6B6B" : "transparent", color: filterMode===m ? "#fff" : "#FF6B6B" }}>
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Categories */}
                <div style={{ padding:"18px 0 0" }}>
                  <div style={{ padding:"0 20px", display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
                    <div className="syne" style={{ fontSize:17, fontWeight:800, color:"#1A1A2E" }}>Catégories</div>
                    <span className="nun" style={{ fontSize:12, color:"#FF6B6B", fontWeight:800, cursor:"pointer" }} onClick={()=>setTab("search")}>Voir tout</span>
                  </div>
                  <div className="swipe-cards" style={{ paddingLeft:20 }}>
                    {CATS.map(c=>(
                      <div key={c.label} onClick={()=>{ setActiveCat(c.label); setTab("search"); }}
                        style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:6, background:"#fff", borderRadius:18, padding:"14px 16px", cursor:"pointer", border:`2px solid ${activeCat===c.label ? c.color : "#FFE0D0"}`, boxShadow:"0 4px 12px rgba(0,0,0,.06)", transition:"all .2s", flexShrink:0, minWidth:76 }}>
                        <div style={{ width:44, height:44, borderRadius:14, background:`linear-gradient(135deg,${c.color}33,${c.color}55)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>
                          {c.icon}
                        </div>
                        <span className="nun" style={{ fontSize:11, fontWeight:800, color:"#1A1A2E" }}>{c.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Featured */}
                <div style={{ padding:"20px 0 0" }}>
                  <div style={{ padding:"0 20px", display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                    <div className="syne" style={{ fontSize:17, fontWeight:800, color:"#1A1A2E" }}>🌟 Annonces Vedettes</div>
                    <span className="nun" style={{ fontSize:12, color:"#FF6B6B", fontWeight:800, cursor:"pointer" }} onClick={()=>setTab("search")}>Voir tout</span>
                  </div>
                  <div className="swipe-cards">
                    {LISTINGS.filter(l=>l.badge==="Vedette").map(l=>(
                      <div key={l.id} className="lcard" style={{ width:220 }} onClick={()=>{ setSelected(l); setScreen("detail"); }}>
                        <div style={{ height:130, background:`linear-gradient(135deg,${l.g1},${l.g2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:48, position:"relative" }}>
                          {l.img}
                          <span className="nun" style={{ position:"absolute", top:8, left:8, background:"rgba(0,0,0,.35)", color:"#fff", borderRadius:8, padding:"2px 8px", fontSize:10, fontWeight:800 }}>{l.badge}</span>
                          <button onClick={e=>{e.stopPropagation();toggleSave(l.id);}} style={{ position:"absolute", top:8, right:8, background:"rgba(255,255,255,.85)", border:"none", borderRadius:8, fontSize:14, cursor:"pointer", padding:"3px 7px" }}>
                            {saved.includes(l.id)?"❤️":"🤍"}
                          </button>
                        </div>
                        <div style={{ padding:"10px 12px 14px" }}>
                          <div className="nun" style={{ fontWeight:800, color:"#1A1A2E", fontSize:13, marginBottom:2 }}>{l.title}</div>
                          <div className="nun" style={{ fontSize:11, color:"#888", marginBottom:8 }}>📍 {l.location}</div>
                          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                            <div className="syne" style={{ fontSize:16, fontWeight:800, color:"#FF6B6B" }}>{fmt(l.price)}<span className="nun" style={{ fontSize:10, color:"#aaa" }}> FCFA</span></div>
                            <span className="vbadge vok" style={l.verified?{}:{background:"#FEF9C3",color:"#854D0E"}}>{l.verified?"✅":"⚠️"}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Nearby */}
                <div style={{ padding:"20px 20px 0" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
                    <div className="syne" style={{ fontSize:17, fontWeight:800, color:"#1A1A2E" }}>📍 Près de vous</div>
                    <span className="nun" style={{ fontSize:12, color:"#FF6B6B", fontWeight:800, cursor:"pointer" }} onClick={()=>setTab("search")}>Tout voir</span>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                    {LISTINGS.slice(1,4).map(l=>(
                      <HorizCard key={l.id} l={l} saved={saved} onSave={toggleSave} onSelect={()=>{ setSelected(l); setScreen("detail"); }} />
                    ))}
                  </div>
                </div>

                {/* Agent ratings */}
                <div style={{ padding:"20px 20px 0" }}>
                  <div className="syne" style={{ fontSize:17, fontWeight:800, color:"#1A1A2E", marginBottom:14 }}>⭐ Agents de confiance</div>
                  <div style={{ display:"flex", gap:12, overflowX:"auto", paddingBottom:4 }}>
                    {LISTINGS.filter(l=>l.agent).slice(0,4).map(l=>(
                      <div key={l.id} style={{ background:"#fff", borderRadius:16, padding:"12px 14px", border:"2px solid #FFE0D0", flexShrink:0, minWidth:150 }}>
                        <div style={{ width:36, height:36, borderRadius:12, background:`linear-gradient(135deg,${l.g1},${l.g2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, marginBottom:8 }}>🏢</div>
                        <div className="nun" style={{ fontWeight:800, color:"#1A1A2E", fontSize:12 }}>{l.agentName}</div>
                        <Stars r={l.agentRating} />
                        <div className="nun" style={{ fontSize:10, color:"#aaa", marginTop:2 }}>{l.agentReviews} avis</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ▓▓ SEARCH SCREEN ▓▓ */}
            {tab === "search" && (
              <div className="fu">
                <div style={{ padding:"16px 20px 0" }}>
                  <div className="syne" style={{ fontSize:20, fontWeight:800, color:"#1A1A2E", marginBottom:14 }}>🔍 Rechercher</div>

                  {/* Search input */}
                  <div style={{ position:"relative", marginBottom:12 }}>
                    <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", fontSize:16 }}>🔍</span>
                    <input className="input" style={{ paddingLeft:42 }} placeholder="Quartier, ville, type..." value={search} onChange={e=>setSearch(e.target.value)} />
                  </div>

                  {/* Rent/Buy */}
                  <div className="seg" style={{ marginBottom:14 }}>
                    {[["Louer","rent"],["Acheter","buy"],["Tout","all"]].map(([l,m])=>(
                      <button key={m} className="seg-btn" onClick={()=>setFilterMode(m)}
                        style={{ background: filterMode===m ? "#FF6B6B" : "transparent", color: filterMode===m ? "#fff" : "#FF6B6B", fontSize:12 }}>
                        {l}
                      </button>
                    ))}
                  </div>

                  {/* City pills */}
                  <div style={{ display:"flex", gap:8, overflowX:"auto", paddingBottom:4, marginBottom:14 }}>
                    {["Toutes","Yaoundé","Douala","Bamenda","Bafoussam","Garoua"].map(c=>(
                      <span key={c} className={`pill ${filterCity===c?"active":""}`} onClick={()=>setFilterCity(c)}>{c}</span>
                    ))}
                  </div>

                  {/* Budget */}
                  <div style={{ background:"#fff", borderRadius:16, padding:14, border:"2px solid #FFE0D0", marginBottom:14 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                      <div className="nun" style={{ fontSize:13, fontWeight:800, color:"#1A1A2E" }}>Budget max</div>
                      <div className="syne" style={{ fontSize:16, fontWeight:800, color:"#FF6B6B" }}>{fmt(budget)} FCFA</div>
                    </div>
                    <input type="range" style={{ width:"100%", accentColor:"#FF6B6B" }} min={25000} max={500000} step={5000} value={budget} onChange={e=>setBudget(+e.target.value)} />
                    <div className="nun" style={{ display:"flex", justifyContent:"space-between", fontSize:10, color:"#bbb", marginTop:4 }}>
                      <span>25k</span><span>500k FCFA</span>
                    </div>
                  </div>

                  {/* Category filter */}
                  <div style={{ display:"flex", gap:8, overflowX:"auto", paddingBottom:4, marginBottom:16 }}>
                    <span className={`pill ${!activeCat?"active":""}`} onClick={()=>setActiveCat(null)}>Tout</span>
                    {CATS.map(c=>(
                      <span key={c.label} className={`pill ${activeCat===c.label?"active":""}`} onClick={()=>setActiveCat(activeCat===c.label?null:c.label)}>
                        {c.icon} {c.label}
                      </span>
                    ))}
                  </div>

                  {/* Results count */}
                  <div className="nun" style={{ fontSize:13, fontWeight:700, color:"#888", marginBottom:14 }}>
                    {filtered.length} logement{filtered.length!==1?"s":""} trouvé{filtered.length!==1?"s":""}
                  </div>

                  {/* Results */}
                  {filtered.length === 0 ? (
                    <div style={{ textAlign:"center", padding:"40px 0", color:"#aaa" }}>
                      <div style={{ fontSize:40, marginBottom:10 }}>🔍</div>
                      <div className="nun" style={{ fontSize:15, fontWeight:800, color:"#5A4F42" }}>Aucun résultat</div>
                      <div className="nun" style={{ fontSize:13, marginTop:6 }}>Ajustez vos filtres</div>
                    </div>
                  ) : (
                    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                      {filtered.map(l=>(
                        <HorizCard key={l.id} l={l} saved={saved} onSave={toggleSave} onSelect={()=>{ setSelected(l); setScreen("detail"); }} />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ▓▓ POST SCREEN ▓▓ */}
            {tab === "post" && (
              <div className="fu">
                <div style={{ padding:"16px 20px 0" }}>
                  <div className="syne" style={{ fontSize:20, fontWeight:800, color:"#1A1A2E", marginBottom:4 }}>➕ Publier un logement</div>
                  <div className="nun" style={{ fontSize:13, color:"#888", marginBottom:20 }}>Étape {postStep} sur 3</div>

                  {/* Step indicator */}
                  <div style={{ display:"flex", gap:6, marginBottom:24 }}>
                    {[1,2,3].map(s=>(
                      <div key={s} className="step-dot" style={{ flex:1, height:5, borderRadius:3, background: s<=postStep ? "linear-gradient(90deg,#FF6B6B,#FF8E53)" : "#FFE0D0", backgroundColor: s<=postStep ? "#FF6B6B" : "#FFE0D0" }} />
                    ))}
                  </div>

                  {postStep === 1 && (
                    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                      <div className="syne" style={{ fontSize:16, fontWeight:800, color:"#1A1A2E", marginBottom:4 }}>📋 Informations de base</div>
                      <input className="input" placeholder="Titre de l'annonce" />
                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                        <select className="input" style={{ cursor:"pointer" }}>
                          {["Appartement","Studio","Villa","Duplex","Chambre","Maison"].map(t=><option key={t}>{t}</option>)}
                        </select>
                        <select className="input" style={{ cursor:"pointer" }}>
                          {["Yaoundé","Douala","Bamenda","Bafoussam","Garoua"].map(c=><option key={c}>{c}</option>)}
                        </select>
                      </div>
                      <input className="input" placeholder="Quartier / Adresse" />
                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
                        <input className="input" placeholder="Loyer (FCFA)" type="number" />
                        <input className="input" placeholder="Caution (FCFA)" type="number" />
                      </div>
                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
                        <input className="input" placeholder="🛏 CH" type="number" />
                        <input className="input" placeholder="🚿 SDB" type="number" />
                        <input className="input" placeholder="📐 m²" />
                      </div>
                      <button className="btn btn-r nun" style={{ padding:16, fontSize:15 }} onClick={()=>setPostStep(2)}>
                        Suivant →
                      </button>
                    </div>
                  )}

                  {postStep === 2 && (
                    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                      <div className="syne" style={{ fontSize:16, fontWeight:800, color:"#1A1A2E", marginBottom:4 }}>📸 Photos & Équipements</div>

                      {/* Photo upload */}
                      <div style={{ background:"#FFF3E0", borderRadius:16, padding:24, border:"2px dashed #FFCCBC", textAlign:"center" }}>
                        <div style={{ fontSize:36, marginBottom:8 }}>📸</div>
                        <div className="nun" style={{ color:"#E65100", fontWeight:800, fontSize:14 }}>Appuyez pour ajouter des photos</div>
                        <div className="nun" style={{ fontSize:11, color:"#aaa", marginTop:4 }}>Obligatoire · max 10 photos</div>
                      </div>

                      {/* Amenities */}
                      <div className="nun" style={{ fontSize:13, fontWeight:800, color:"#1A1A2E" }}>Équipements disponibles</div>
                      <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                        {["Eau","Électricité","Sécurité","Parking","WiFi","Clim","Groupe élec","Jardin","Meublé","Piscine"].map(a=>(
                          <label key={a} style={{ display:"flex", alignItems:"center", gap:6, background:"#FFF3E0", borderRadius:10, padding:"6px 12px", cursor:"pointer", border:"1.5px solid #FFCCBC" }}>
                            <input type="checkbox" style={{ accentColor:"#FF6B6B" }} />
                            <span className="nun" style={{ fontSize:12, fontWeight:700, color:"#E65100" }}>{a}</span>
                          </label>
                        ))}
                      </div>

                      <div className="seg">
                        <button className="seg-btn" style={{ background:"transparent", color:"#FF6B6B" }} onClick={()=>setPostStep(1)}>← Retour</button>
                        <button className="seg-btn" style={{ background:"#FF6B6B", color:"#fff" }} onClick={()=>setPostStep(3)}>Suivant →</button>
                      </div>
                    </div>
                  )}

                  {postStep === 3 && (
                    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                      <div className="syne" style={{ fontSize:16, fontWeight:800, color:"#1A1A2E", marginBottom:4 }}>🚀 Choisir une formule</div>
                      {[
                        { name:"Basique", price:"Gratuit", desc:"1 annonce · Visibilité standard", highlight:false },
                        { name:"Pro", price:"5 000 FCFA/mois", desc:"5 annonces · Badge vérifié · Mis en avant", highlight:true },
                        { name:"Agence", price:"15 000 FCFA/mois", desc:"Illimité · Dashboard complet", highlight:false },
                      ].map(p=>(
                        <div key={p.name} style={{ background: p.highlight?"#FFF3E0":"#fff", border:`2px solid ${p.highlight?"#FF6B6B":"#FFE0D0"}`, borderRadius:16, padding:16, cursor:"pointer" }}>
                          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                            <div className="syne" style={{ fontWeight:800, color:"#1A1A2E", fontSize:16 }}>{p.name}</div>
                            <div className="syne" style={{ color:"#FF6B6B", fontWeight:800, fontSize:14 }}>{p.price}</div>
                          </div>
                          <div className="nun" style={{ color:"#888", fontSize:12, marginTop:4 }}>{p.desc}</div>
                        </div>
                      ))}

                      <textarea className="input" rows={3} placeholder="Description du logement (accès eau, électricité, règles...)" style={{ resize:"none" }} />
                      <input className="input" placeholder="Téléphone WhatsApp (+237 6XX XXX XXX)" />

                      <button className="btn btn-r nun" style={{ padding:16, fontSize:15 }} onClick={()=>setPostStep(1)}>
                        🚀 Publier l'annonce
                      </button>
                      <button className="btn btn-w nun" style={{ padding:14, fontSize:14 }} onClick={()=>setPostStep(2)}>← Retour</button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ▓▓ MESSAGES SCREEN ▓▓ */}
            {tab === "messages" && (
              <div className="fu">
                <div style={{ padding:"16px 20px 0" }}>
                  <div className="syne" style={{ fontSize:20, fontWeight:800, color:"#1A1A2E", marginBottom:16 }}>💬 Messages</div>

                  <input className="input" placeholder="🔍 Rechercher une conversation..." style={{ marginBottom:16 }} />

                  <div style={{ display:"flex", flexDirection:"column", gap:2 }}>
                    {MESSAGES.map(m=>(
                      <div key={m.id} onClick={()=>setChatOpen(m)} style={{ display:"flex", gap:14, alignItems:"center", padding:"14px 0", borderBottom:"1px solid #FFE8D6", cursor:"pointer", borderRadius:12, transition:"background .2s" }}
                        onMouseOver={e=>e.currentTarget.style.background="#FFF9F5"}
                        onMouseOut={e=>e.currentTarget.style.background="transparent"}>
                        <div style={{ width:48, height:48, borderRadius:18, background:`linear-gradient(135deg,${m.g1},${m.g2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>
                          {m.icon}
                        </div>
                        <div style={{ flex:1, minWidth:0 }}>
                          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                            <div className="nun" style={{ fontWeight:800, color:"#1A1A2E", fontSize:14 }}>{m.name}</div>
                            <div className="nun" style={{ fontSize:11, color:"#aaa" }}>{m.time}</div>
                          </div>
                          <div className="nun" style={{ fontSize:12, color:"#888", marginTop:2, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{m.msg}</div>
                        </div>
                        {m.unread > 0 && (
                          <div style={{ width:20, height:20, background:"#FF6B6B", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                            <span className="nun" style={{ fontSize:10, fontWeight:800, color:"#fff" }}>{m.unread}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ▓▓ PROFILE SCREEN ▓▓ */}
            {tab === "profile" && (
              <div className="fu">
                {/* Profile header */}
                <div className="hero-grad" style={{ padding:"30px 20px 50px", position:"relative" }}>
                  <div style={{ display:"flex", gap:16, alignItems:"center" }}>
                    <div style={{ width:70, height:70, background:"rgba(255,255,255,.25)", borderRadius:22, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, border:"3px solid rgba(255,255,255,.5)" }}>👤</div>
                    <div>
                      <div className="syne" style={{ color:"#fff", fontSize:20, fontWeight:800 }}>Kouam Pierre</div>
                      <div className="nun" style={{ color:"rgba(255,255,255,.85)", fontSize:13 }}>📍 Yaoundé, Cameroun</div>
                      <div style={{ background:"rgba(255,255,255,.25)", borderRadius:8, padding:"3px 10px", display:"inline-block", marginTop:6 }}>
                        <span className="nun" style={{ color:"#fff", fontSize:11, fontWeight:800 }}>🟢 Agent Vérifié</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div style={{ margin:"-24px 20px 0", background:"#fff", borderRadius:20, padding:16, boxShadow:"0 8px 24px rgba(0,0,0,.1)", border:"2px solid #FFE0D0", display:"grid", gridTemplateColumns:"1fr 1fr 1fr" }}>
                  {[["12","Annonces"],["3","Favoris"],["4.8 ⭐","Note"]].map(([n,l])=>(
                    <div key={l} style={{ textAlign:"center" }}>
                      <div className="syne" style={{ fontSize:20, fontWeight:800, color:"#FF6B6B" }}>{n}</div>
                      <div className="nun" style={{ fontSize:11, color:"#888", fontWeight:700 }}>{l}</div>
                    </div>
                  ))}
                </div>

                {/* Tabs */}
                <div style={{ padding:"20px 20px 0" }}>
                  <div className="seg" style={{ marginBottom:16 }}>
                    {[["saved","❤️ Favoris"],["listings","🏠 Mes annonces"],["settings","⚙️ Paramètres"]].map(([v,l])=>(
                      <button key={v} className="seg-btn" onClick={()=>setProfileTab(v)} style={{ background: profileTab===v?"#FF6B6B":"transparent", color:profileTab===v?"#fff":"#FF6B6B", fontSize:11 }}>
                        {l}
                      </button>
                    ))}
                  </div>

                  {profileTab === "saved" && (
                    <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                      {saved.length === 0 ? (
                        <div style={{ textAlign:"center", padding:"30px 0", color:"#aaa" }}>
                          <div style={{ fontSize:40 }}>🤍</div>
                          <div className="nun" style={{ fontSize:14, fontWeight:700, marginTop:8 }}>Aucun favori encore</div>
                        </div>
                      ) : LISTINGS.filter(l=>saved.includes(l.id)).map(l=>(
                        <HorizCard key={l.id} l={l} saved={saved} onSave={toggleSave} onSelect={()=>{ setSelected(l); setScreen("detail"); }} />
                      ))}
                    </div>
                  )}

                  {profileTab === "listings" && (
                    <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                      {LISTINGS.filter(l=>l.agent).slice(0,3).map(l=>(
                        <div key={l.id} style={{ background:"#fff", borderRadius:16, overflow:"hidden", border:"2px solid #FFE0D0", display:"flex", gap:12, padding:12, alignItems:"center" }}>
                          <div style={{ width:56, height:56, borderRadius:14, background:`linear-gradient(135deg,${l.g1},${l.g2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, flexShrink:0 }}>{l.img}</div>
                          <div style={{ flex:1 }}>
                            <div className="nun" style={{ fontWeight:800, color:"#1A1A2E", fontSize:13 }}>{l.title}</div>
                            <div className="nun" style={{ color:"#FF6B6B", fontWeight:700, fontSize:13 }}>{fmt(l.price)} FCFA/mois</div>
                            <div style={{ display:"flex", gap:6, marginTop:4 }}>
                              <span style={{ background:"#D1FAE5", color:"#065F46", borderRadius:6, padding:"2px 8px", fontSize:10, fontWeight:800, fontFamily:"Nunito,sans-serif" }}>✅ Active</span>
                              <span style={{ background:"#FEF3C7", color:"#92400E", borderRadius:6, padding:"2px 8px", fontSize:10, fontWeight:800, fontFamily:"Nunito,sans-serif" }}>👁 {12+l.id*7} vues</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {profileTab === "settings" && (
                    <div style={{ display:"flex", flexDirection:"column", gap:3 }}>
                      {[["👤","Modifier le profil"],["🔔","Notifications"],["🔒","Sécurité"],["💳","Abonnement Pro"],["🌐","Langue (Français)"],["❓","Aide & Support"],["🚪","Se déconnecter"]].map(([ic,l],i)=>(
                        <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 4px", borderBottom:"1px solid #FFE8D6", cursor:"pointer" }}>
                          <div style={{ display:"flex", gap:12, alignItems:"center" }}>
                            <span style={{ fontSize:20 }}>{ic}</span>
                            <span className="nun" style={{ fontWeight:700, color: i===6?"#FF6B6B":"#1A1A2E", fontSize:14 }}>{l}</span>
                          </div>
                          {i < 6 && <span style={{ color:"#ccc", fontSize:16 }}>›</span>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>{/* end screen-content */}

          {/* ── BOTTOM NAV ── */}
          {screen === "home" && (
            <div className="bnav">
              {[
                { id:"home",  ico:"🏠", lbl:"Accueil" },
                { id:"search",ico:"🔍", lbl:"Chercher" },
                { id:"post",  ico:"➕", lbl:"Publier"  },
                { id:"messages",ico:"💬",lbl:"Messages", badge: 3 },
                { id:"profile",ico:"👤",lbl:"Profil" },
              ].map(n=>(
                <button key={n.id} className={`nb ${tab===n.id?"active":""}`} onClick={()=>setTab(n.id)} style={{ color: tab===n.id?"#FF6B6B":"#B0A090", position:"relative" }}>
                  {n.badge && <span style={{ position:"absolute", top:2, right:6, width:16, height:16, background:"#FF6B6B", borderRadius:"50%", fontSize:9, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontWeight:800, fontFamily:"Nunito,sans-serif" }}>{n.badge}</span>}
                  <span className="ico">{n.ico}</span>
                  <span className="lbl">{n.lbl}</span>
                </button>
              ))}
            </div>
          )}

          {/* ══ DETAIL SCREEN (full screen) ══ */}
          {screen === "detail" && selected && (
            <div style={{ position:"absolute", inset:0, background:"#F8F4EF", zIndex:30, overflowY:"auto", paddingBottom:24 }}>
              {/* Photo */}
              <div style={{ height:260, background:`linear-gradient(135deg,${selected.g1},${selected.g2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:80, position:"relative" }}>
                {selected.img}
                <button onClick={()=>setScreen("home")} style={{ position:"absolute", top:50, left:16, width:40, height:40, background:"rgba(255,255,255,.9)", border:"none", borderRadius:14, fontSize:18, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>‹</button>
                <button onClick={()=>toggleSave(selected.id)} style={{ position:"absolute", top:50, right:16, width:40, height:40, background:"rgba(255,255,255,.9)", border:"none", borderRadius:14, fontSize:18, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                  {saved.includes(selected.id)?"❤️":"🤍"}
                </button>
                {selected.badge && (
                  <span className="nun" style={{ position:"absolute", bottom:16, left:16, background:"rgba(0,0,0,.4)", color:"#fff", borderRadius:10, padding:"4px 12px", fontSize:12, fontWeight:800 }}>{selected.badge}</span>
                )}
                <span className="nun" style={{ position:"absolute", bottom:16, right:16, background:"rgba(0,0,0,.3)", color:"#fff", borderRadius:10, padding:"4px 12px", fontSize:11, fontWeight:800 }}>🕒 {selected.posted}</span>
              </div>

              {/* Content */}
              <div style={{ padding:"20px 20px 0" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
                  <div style={{ flex:1, paddingRight:12 }}>
                    <div className="syne" style={{ fontSize:20, fontWeight:800, color:"#1A1A2E", lineHeight:1.2 }}>{selected.title}</div>
                    <div className="nun" style={{ fontSize:13, color:"#888", marginTop:4, fontWeight:600 }}>📍 {selected.location}</div>
                  </div>
                  <div style={{ textAlign:"right" }}>
                    <div className="syne" style={{ fontSize:22, fontWeight:800, color:"#FF6B6B" }}>{fmt(selected.price)}</div>
                    <div className="nun" style={{ fontSize:11, color:"#aaa" }}>FCFA/mois</div>
                  </div>
                </div>

                {/* Caution */}
                <div className="nun" style={{ background:"#FFF3E0", borderRadius:10, padding:"8px 14px", fontSize:13, color:"#E65100", fontWeight:700, marginBottom:14, display:"inline-block" }}>
                  💰 Caution: {fmt(selected.deposit)} FCFA
                </div>

                {/* Specs */}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
                  {[["🛏",selected.beds+" chambres"],["🚿",selected.baths+" salles de bain"],["📐",selected.sqm+" m²"],["🪑",selected.furnished?"Meublé":"Non meublé"]].map(([ic,v])=>(
                    <div key={v} style={{ background:"#fff", borderRadius:12, padding:"10px 12px", border:"2px solid #FFE0D0", display:"flex", gap:8, alignItems:"center" }}>
                      <span style={{ fontSize:18 }}>{ic}</span>
                      <span className="nun" style={{ fontWeight:700, color:"#1A1A2E", fontSize:13 }}>{v}</span>
                    </div>
                  ))}
                </div>

                {/* Badges */}
                <div style={{ display:"flex", gap:8, marginBottom:16, flexWrap:"wrap" }}>
                  <span className={`vbadge ${selected.verified?"vok":"vno"}`}>{selected.verified?"✅ Vérifié":"⚠️ En cours"}</span>
                  {selected.agent && <span className="nun" style={{ background:"#DBEAFE", color:"#1E40AF", borderRadius:12, padding:"2px 8px", fontSize:10, fontWeight:800 }}>🏢 Agent agréé</span>}
                  {selected.furnished && <span className="nun" style={{ background:"#FEF3C7", color:"#92400E", borderRadius:12, padding:"2px 8px", fontSize:10, fontWeight:800 }}>🪑 Meublé</span>}
                </div>

                {/* Amenities */}
                <div className="nun" style={{ fontWeight:800, color:"#1A1A2E", fontSize:13, textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>Équipements</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8, marginBottom:16 }}>
                  {selected.amenities.map(a=>( <span key={a} className="tag">✔ {a}</span> ))}
                </div>

                {/* About property */}
                <div style={{ background:"#fff", borderRadius:16, padding:16, border:"2px solid #FFE0D0", marginBottom:16 }}>
                  <div className="syne" style={{ fontSize:15, fontWeight:800, color:"#1A1A2E", marginBottom:8 }}>À propos</div>
                  <div className="nun" style={{ fontSize:13, color:"#666", lineHeight:1.7, fontWeight:500 }}>
                    Logement bien entretenu dans un quartier sécurisé et bien desservi. Proche des marchés, écoles et transports. Eau et électricité disponibles. Disponible immédiatement.
                  </div>
                </div>

                {/* Agent info */}
                <div style={{ background:"linear-gradient(135deg,#FFF9F5,#FFF3E0)", borderRadius:16, padding:14, border:"2px solid #FFE0D0", marginBottom:20 }}>
                  <div style={{ display:"flex", gap:12, alignItems:"center" }}>
                    <div style={{ width:46, height:46, borderRadius:14, background:`linear-gradient(135deg,${selected.g1},${selected.g2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>
                      {selected.agent?"🏢":"👤"}
                    </div>
                    <div>
                      <div className="syne" style={{ fontSize:16, fontWeight:800, color:"#1A1A2E" }}>{selected.agentName}</div>
                      <div className="nun" style={{ fontSize:12, color:"#888" }}>{selected.agent?"Agent immobilier agréé":"Propriétaire direct"}</div>
                      <Stars r={selected.agentRating} />
                      <span className="nun" style={{ fontSize:10, color:"#aaa", marginLeft:4 }}>({selected.agentReviews} avis)</span>
                    </div>
                  </div>
                </div>

                {/* Contact buttons */}
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:10 }}>
                  <button className="btn btn-r nun" style={{ padding:14, fontSize:14 }} onClick={()=>setShowContact(true)}>📞 Appeler</button>
                  <button className="btn btn-g nun" style={{ padding:14, fontSize:14 }} onClick={()=>setShowContact(true)}>💬 WhatsApp</button>
                </div>
                <button className="btn btn-w nun" style={{ width:"100%", padding:13, fontSize:14 }} onClick={()=>setShowContact(true)}>
                  📩 Envoyer un message · 🗓️ Visiter
                </button>
              </div>
            </div>
          )}

          {/* ══ SHEETS & OVERLAYS ══ */}

          {/* Notification sheet */}
          {showNotif && (
            <>
              <div className="backdrop" onClick={()=>setShowNotif(false)} />
              <div className="sheet">
                <div style={{ textAlign:"center", padding:"16px 0 12px" }}>
                  <div style={{ width:40, height:4, background:"#E0D8D0", borderRadius:2, margin:"0 auto 14px" }} />
                  <div className="syne" style={{ fontSize:18, fontWeight:800, color:"#1A1A2E" }}>🔔 Notifications</div>
                </div>
                {NOTIFS.map((n,i)=>(
                  <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start", padding:"12px 0", borderBottom:"1px solid #FFE8D6" }}>
                    <div style={{ width:40, height:40, borderRadius:14, background:`${n.color}22`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>{n.icon}</div>
                    <div>
                      <div className="nun" style={{ fontSize:13, fontWeight:700, color:"#1A1A2E", lineHeight:1.4 }}>{n.text}</div>
                      <div className="nun" style={{ fontSize:11, color:"#aaa", marginTop:3 }}>{n.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Contact sheet */}
          {showContact && (
            <>
              <div className="backdrop" onClick={()=>setShowContact(false)} />
              <div className="sheet">
                <div style={{ textAlign:"center", padding:"16px 0 16px" }}>
                  <div style={{ width:40, height:4, background:"#E0D8D0", borderRadius:2, margin:"0 auto 14px" }} />
                  <div className="syne" style={{ fontSize:18, fontWeight:800, color:"#1A1A2E" }}>Contacter le propriétaire</div>
                  <div className="nun" style={{ fontSize:13, color:"#888", marginTop:4 }}>Réponse sous 2h en moyenne</div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                  <input className="input" placeholder="Votre nom complet" />
                  <input className="input" placeholder="Votre numéro WhatsApp (+237...)" />
                  <textarea className="input" rows={3} style={{ resize:"none" }} placeholder="Bonjour, je suis intéressé(e) par ce logement. Est-il disponible ?" />
                  <button className="btn btn-r nun" style={{ padding:15, fontSize:15 }} onClick={()=>setShowContact(false)}>📩 Envoyer le message</button>
                  <button className="btn btn-g nun" style={{ padding:14, fontSize:14 }} onClick={()=>setShowContact(false)}>💬 Ouvrir WhatsApp</button>
                  <button className="btn btn-w nun" style={{ padding:13, fontSize:14 }} onClick={()=>setShowContact(false)}>🗓️ Demander une visite</button>
                </div>
              </div>
            </>
          )}

          {/* Chat overlay */}
          {chatOpen && (
            <div style={{ position:"absolute", inset:0, background:"#F8F4EF", zIndex:60, display:"flex", flexDirection:"column" }}>
              {/* Chat header */}
              <div style={{ background:"#fff", padding:"48px 16px 14px", display:"flex", gap:12, alignItems:"center", borderBottom:"2px solid #FFE0D0" }}>
                <button onClick={()=>setChatOpen(null)} style={{ background:"none", border:"none", fontSize:22, cursor:"pointer" }}>‹</button>
                <div style={{ width:40, height:40, borderRadius:14, background:`linear-gradient(135deg,${chatOpen.g1},${chatOpen.g2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>{chatOpen.icon}</div>
                <div>
                  <div className="syne" style={{ fontSize:16, fontWeight:800, color:"#1A1A2E" }}>{chatOpen.name}</div>
                  <div className="nun" style={{ fontSize:11, color:"#10B981", fontWeight:700 }}>● En ligne</div>
                </div>
              </div>

              {/* Messages */}
              <div style={{ flex:1, overflowY:"auto", padding:"16px", display:"flex", flexDirection:"column", gap:10 }}>
                <div className="bubble-other nun" style={{ fontSize:13 }}>Bonjour ! Je suis intéressé(e) par l'appartement. Est-il toujours disponible ?</div>
                <div className="bubble-me nun" style={{ fontSize:13 }}>Oui, tout à fait ! Le logement est disponible immédiatement.</div>
                <div className="bubble-other nun" style={{ fontSize:13 }}>Super ! Est-ce que je peux venir le visiter cette semaine ?</div>
                <div className="bubble-me nun" style={{ fontSize:13 }}>Bien sûr ! Quel jour vous convient le mieux ? 🗓️</div>
                <div className="bubble-other nun" style={{ fontSize:13 }}>Jeudi ou vendredi serait parfait pour moi.</div>
                <div style={{ textAlign:"center" }}><span className="nun" style={{ fontSize:10, color:"#bbb" }}>Aujourd'hui 09:32</span></div>
              </div>

              {/* Input */}
              <div style={{ padding:"12px 16px 24px", background:"#fff", borderTop:"2px solid #FFE0D0", display:"flex", gap:10 }}>
                <input className="input" style={{ flex:1 }} placeholder="Écrire un message..." />
                <button className="btn btn-r" style={{ width:46, height:46, borderRadius:14, fontSize:20 }}>↑</button>
              </div>
            </div>
          )}

        </div>{/* end phone */}
      </div>

      {/* SCREEN LABELS below phone */}
      <div style={{ display:"flex", gap:12, justifyContent:"center", flexWrap:"wrap", marginTop:28, maxWidth:420 }}>
        {[
          ["home","🏠 Accueil"],
          ["search","🔍 Recherche"],
          ["post","➕ Publier"],
          ["messages","💬 Messages"],
          ["profile","👤 Profil"],
        ].map(([t,l])=>(
          <button key={t} onClick={()=>{ setScreen("home"); setTab(t); }} className="nun"
            style={{ background: tab===t && screen==="home" ? "linear-gradient(135deg,#FF6B6B,#FF8E53)" : "rgba(255,255,255,.1)", color: tab===t && screen==="home" ? "#fff" : "rgba(255,255,255,.6)", border:"none", borderRadius:20, padding:"8px 16px", fontSize:13, fontWeight:800, cursor:"pointer", transition:"all .2s" }}>
            {l}
          </button>
        ))}
        <button onClick={()=>{ setSelected(LISTINGS[0]); setScreen("detail"); }} className="nun"
          style={{ background: screen==="detail" ? "linear-gradient(135deg,#4ECDC4,#38EF7D)" : "rgba(255,255,255,.1)", color: screen==="detail" ? "#fff" : "rgba(255,255,255,.6)", border:"none", borderRadius:20, padding:"8px 16px", fontSize:13, fontWeight:800, cursor:"pointer", transition:"all .2s" }}>
          🏠 Détail annonce
        </button>
      </div>
    </div>
  );
}

/* ─── HORIZONTAL LISTING CARD ─── */
function HorizCard({ l, saved, onSave, onSelect }) {
  return (
    <div onClick={onSelect} style={{ background:"#fff", borderRadius:18, overflow:"hidden", display:"flex", border:"2px solid #FFE0D0", cursor:"pointer", transition:"transform .2s", boxShadow:"0 4px 14px rgba(0,0,0,.07)" }}
      onMouseOver={e=>e.currentTarget.style.transform="scale(1.01)"}
      onMouseOut={e=>e.currentTarget.style.transform="scale(1)"}>
      <div style={{ width:88, flexShrink:0, background:`linear-gradient(135deg,${l.g1},${l.g2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:34, position:"relative" }}>
        {l.img}
        <button onClick={e=>{e.stopPropagation();onSave(l.id);}} style={{ position:"absolute", top:6, right:4, background:"rgba(255,255,255,.85)", border:"none", borderRadius:6, fontSize:12, cursor:"pointer", padding:"2px 5px" }}>
          {saved.includes(l.id)?"❤️":"🤍"}
        </button>
      </div>
      <div style={{ padding:"10px 12px", flex:1, minWidth:0 }}>
        <div className="nun" style={{ fontWeight:800, color:"#1A1A2E", fontSize:13, marginBottom:2, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{l.title}</div>
        <div className="nun" style={{ fontSize:11, color:"#888", marginBottom:6 }}>📍 {l.location}</div>
        <div style={{ display:"flex", gap:8, marginBottom:6 }}>
          {[`🛏 ${l.beds}`,`🚿 ${l.baths}`,`📐 ${l.sqm}m²`].map(v=>(
            <span key={v} className="nun" style={{ fontSize:10, color:"#7A6A5A", fontWeight:700 }}>{v}</span>
          ))}
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div className="syne" style={{ fontSize:15, fontWeight:800, color:"#FF6B6B" }}>{(l.price/1000).toFixed(0)}k <span className="nun" style={{ fontSize:9, color:"#aaa", fontWeight:600 }}>FCFA/mois</span></div>
          <span className={`vbadge ${l.verified?"vok":"vno"}`}>{l.verified?"✅":"⚠️"}</span>
        </div>
      </div>
    </div>
  );
}
