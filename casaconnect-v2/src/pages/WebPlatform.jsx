import { useState } from "react";

/* ─── DATA ─── */
const LISTINGS = [
  { id:1, title:"Appartement 3 Pièces Moderne", location:"Bastos, Yaoundé", city:"Yaoundé", price:180000, deposit:360000, type:"Appartement", beds:3, baths:2, sqm:130, furnished:true, verified:true, agent:true, agentName:"Immo Cameroun", agentRating:4.8, agentReviews:34, badge:"Vedette", amenities:["Eau","Électricité","Sécurité","Parking","Climatisation"], posted:"Il y a 2 jours", img:"🏙️", grad:"from-[#FF6B6B] to-[#FF8E53]", mode:"rent" },
  { id:2, title:"Studio Meublé Centre-Ville", location:"Akwa, Douala", city:"Douala", price:75000, deposit:150000, type:"Studio", beds:1, baths:1, sqm:40, furnished:true, verified:true, agent:false, agentName:"M. Jean-Paul Mbarga", agentRating:4.5, agentReviews:12, badge:"Nouveau", amenities:["Eau","Électricité","WiFi"], posted:"Aujourd'hui", img:"🌆", grad:"from-[#4ECDC4] to-[#44A08D]", mode:"rent" },
  { id:3, title:"Villa 4 Chambres + Jardin", location:"Omnisports, Yaoundé", city:"Yaoundé", price:450000, deposit:900000, type:"Villa", beds:4, baths:3, sqm:280, furnished:false, verified:true, agent:true, agentName:"Elite Realty CM", agentRating:4.9, agentReviews:67, badge:"Populaire", amenities:["Eau","Électricité","Sécurité","Parking","Jardin","Groupe électrogène"], posted:"Il y a 3 jours", img:"🏡", grad:"from-[#A18CD1] to-[#FBC2EB]", mode:"buy" },
  { id:4, title:"Chambre Self-Contain Moderne", location:"Ndokoti, Douala", city:"Douala", price:35000, deposit:70000, type:"Chambre", beds:1, baths:1, sqm:25, furnished:false, verified:false, agent:false, agentName:"Mme. Adjoua Tchouake", agentRating:3.9, agentReviews:5, badge:null, amenities:["Eau","Électricité"], posted:"Il y a 1 semaine", img:"🏠", grad:"from-[#F7971E] to-[#FFD200]", mode:"rent" },
  { id:5, title:"Duplex 5 Pièces Résidence Sécurisée", location:"Bonamoussadi, Douala", city:"Douala", price:350000, deposit:700000, type:"Duplex", beds:5, baths:3, sqm:220, furnished:true, verified:true, agent:true, agentName:"Douala Properties", agentRating:4.7, agentReviews:41, badge:"Vedette", amenities:["Eau","Électricité","Sécurité","Parking","Climatisation","Piscine"], posted:"Il y a 5 jours", img:"🏰", grad:"from-[#56CCF2] to-[#2F80ED]", mode:"rent" },
  { id:6, title:"Appartement 2 Pièces Calme", location:"Bali, Bamenda", city:"Bamenda", price:60000, deposit:120000, type:"Appartement", beds:2, baths:1, sqm:80, furnished:false, verified:true, agent:false, agentName:"M. Peter Ngwa", agentRating:4.3, agentReviews:8, badge:null, amenities:["Eau","Électricité"], posted:"Il y a 2 jours", img:"🌿", grad:"from-[#11998E] to-[#38EF7D]", mode:"rent" },
  { id:7, title:"Maison 3 Chambres Quartier Calme", location:"Nkwen, Bamenda", city:"Bamenda", price:95000, deposit:190000, type:"Maison", beds:3, baths:2, sqm:110, furnished:false, verified:true, agent:true, agentName:"NW Properties", agentRating:4.6, agentReviews:19, badge:"Nouveau", amenities:["Eau","Électricité","Parking","Jardin"], posted:"Aujourd'hui", img:"🏘️", grad:"from-[#F953C6] to-[#B91D73]", mode:"buy" },
  { id:8, title:"Studio Étudiant Proche Université", location:"Ngoa-Ekele, Yaoundé", city:"Yaoundé", price:40000, deposit:80000, type:"Studio", beds:1, baths:1, sqm:30, furnished:true, verified:true, agent:false, agentName:"M. Samba Fon", agentRating:4.1, agentReviews:6, badge:null, amenities:["Eau","Électricité","WiFi"], posted:"Il y a 4 jours", img:"📚", grad:"from-[#FC5C7D] to-[#6A3093]", mode:"rent" },
];

const CITIES = ["Toutes", "Yaoundé", "Douala", "Bamenda", "Bafoussam", "Garoua", "Maroua"];
const TYPES  = ["Tout", "Appartement", "Villa", "Duplex", "Studio", "Chambre", "Maison"];
const CATS   = [{ icon:"🛏", label:"Chambres" }, { icon:"🏢", label:"Studios" }, { icon:"🏠", label:"Appartements" }, { icon:"🏡", label:"Maisons" }, { icon:"🏰", label:"Duplex" }, { icon:"🌟", label:"Villas" }];

const fmt = (n) => n.toLocaleString("fr-CM");

/* ─── BADGE COLORS ─── */
const badgeC = (b) => {
  if (b === "Vedette")  return { bg:"#FF6B6B", text:"#fff" };
  if (b === "Populaire") return { bg:"#A855F7", text:"#fff" };
  if (b === "Nouveau")   return { bg:"#10B981", text:"#fff" };
  return { bg:"#6B7280", text:"#fff" };
};

/* ─── STARS ─── */
const Stars = ({ r }) => {
  const full = Math.floor(r), half = r % 1 >= 0.5;
  return (
    <span style={{ fontSize:12 }}>
      {"★".repeat(full)}{half ? "½" : ""}{"☆".repeat(5 - full - (half?1:0))}
      <span style={{ marginLeft:4, fontWeight:700 }}>{r}</span>
    </span>
  );
};

/* ═══════════════════════════════════ APP ═══════════════════════════════════ */
export default function WebPlatform() {
  const [view, setView]         = useState("home");
  const [mode, setMode]         = useState("rent");  // rent | buy
  const [city, setCity]         = useState("Toutes");
  const [type, setType]         = useState("Tout");
  const [budget, setBudget]     = useState(500000);
  const [furnished, setFurnished] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [search, setSearch]     = useState("");
  const [selected, setSelected] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [saved, setSaved]       = useState([]);
  const [listTab, setListTab]   = useState("locataire");
  const [dashTab, setDashTab]   = useState("listings");
  const [mapView, setMapView]   = useState(false);
  const [activeCat, setActiveCat] = useState(null);

  const filtered = LISTINGS.filter(l =>
    (mode === "all" || l.mode === mode) &&
    (city === "Toutes" || l.city === city) &&
    (type === "Tout" || l.type === type) &&
    l.price <= budget &&
    (!furnished || l.furnished) &&
    (!verifiedOnly || l.verified) &&
    (!activeCat || CATS.find(c=>c.label===activeCat)?.label.toLowerCase().includes(l.type.toLowerCase().slice(0,4))) &&
    (search === "" || l.title.toLowerCase().includes(search.toLowerCase()) || l.location.toLowerCase().includes(search.toLowerCase()))
  );

  const toggleSave = (id) => setSaved(p => p.includes(id) ? p.filter(x=>x!==id) : [...p,id]);

  return (
    <div style={{ minHeight:"100vh", fontFamily:"sans-serif", background:"#FFF9F0" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Syne:wght@700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        .nun{font-family:'Nunito',sans-serif;}
        .syne{font-family:'Syne',sans-serif;}

        /* RAINBOW NAV */
        .topnav{
          background:linear-gradient(90deg,#FF6B6B,#FF8E53,#FFC300,#38EF7D,#56CCF2,#A18CD1);
          background-size:300% 100%;
          animation: navshift 6s ease infinite;
        }
        @keyframes navshift{0%{background-position:0%}50%{background-position:100%}100%{background-position:0%}}

        .card3d{
          transition: transform .28s cubic-bezier(.34,1.56,.64,1), box-shadow .28s ease;
          cursor:pointer;
        }
        .card3d:hover{transform:translateY(-8px) rotate(-0.5deg); box-shadow:0 28px 56px rgba(0,0,0,.18);}

        .btn-main{
          background:linear-gradient(135deg,#FF6B6B,#FF8E53);
          color:#fff;border:none;cursor:pointer;font-family:'Nunito',sans-serif;
          font-weight:800;border-radius:14px;
          transition:all .2s;
        }
        .btn-main:hover{filter:brightness(1.1);transform:translateY(-2px);box-shadow:0 8px 20px rgba(255,107,107,.4);}

        .btn-teal{
          background:linear-gradient(135deg,#11998E,#38EF7D);
          color:#fff;border:none;cursor:pointer;font-family:'Nunito',sans-serif;
          font-weight:800;border-radius:14px;transition:all .2s;
        }
        .btn-teal:hover{filter:brightness(1.08);transform:translateY(-2px);box-shadow:0 8px 20px rgba(56,239,125,.35);}

        .btn-ghost{
          background:rgba(255,255,255,.15);backdrop-filter:blur(8px);
          color:#fff;border:2px solid rgba(255,255,255,.4);cursor:pointer;
          font-family:'Nunito',sans-serif;font-weight:800;border-radius:14px;
          transition:all .2s;
        }
        .btn-ghost:hover{background:rgba(255,255,255,.3);}

        .pill{
          cursor:pointer;border-radius:20px;padding:7px 15px;
          font-family:'Nunito',sans-serif;font-size:13px;font-weight:700;
          border:2px solid #E5DDD0;background:#fff;color:#6B5E4E;
          transition:all .2s;
        }
        .pill:hover,.pill.active{background:linear-gradient(135deg,#FF6B6B,#FF8E53);color:#fff;border-color:transparent;}

        .pill-teal{border:2px solid #D0EDE9;background:#fff;color:#065f46;}
        .pill-teal:hover,.pill-teal.active{background:linear-gradient(135deg,#11998E,#38EF7D);color:#fff;border-color:transparent;}

        .mode-btn{
          padding:10px 22px;border:none;cursor:pointer;font-family:'Nunito',sans-serif;
          font-size:15px;font-weight:800;transition:all .2s;
        }

        .cat-card{
          background:#fff;border-radius:20px;padding:20px 16px;text-align:center;
          border:3px solid transparent;cursor:pointer;
          transition:all .25s cubic-bezier(.34,1.56,.64,1);
          box-shadow:0 4px 16px rgba(0,0,0,.06);
        }
        .cat-card:hover,.cat-card.active{
          border-color:#FF6B6B;transform:scale(1.06);
          box-shadow:0 12px 30px rgba(255,107,107,.2);
        }

        .verify-ok{background:#D1FAE5;color:#065F46;}
        .verify-no{background:#FEF9C3;color:#854D0E;}
        .vbadge{
          display:inline-flex;align-items:center;gap:4px;
          border-radius:20px;padding:3px 10px;
          font-size:11px;font-weight:800;font-family:'Nunito',sans-serif;
        }

        .overlay{
          position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(6px);
          z-index:200;display:flex;align-items:center;justify-content:center;padding:16px;
        }
        .modal{
          background:#fff;border-radius:24px;max-width:600px;width:100%;
          max-height:92vh;overflow-y:auto;position:relative;
          box-shadow:0 40px 100px rgba(0,0,0,.3);
        }

        .amenity-tag{
          display:inline-flex;align-items:center;gap:5px;
          background:#FFF3E0;color:#E65100;border-radius:8px;
          padding:5px 12px;font-size:12px;font-weight:700;
          font-family:'Nunito',sans-serif;
        }

        .stat-pill{
          background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.25);
          border-radius:16px;padding:20px 16px;text-align:center;
        }

        .dash-tab{
          padding:10px 18px;border:none;cursor:pointer;
          font-family:'Nunito',sans-serif;font-size:14px;font-weight:700;
          border-radius:12px;transition:all .2s;background:transparent;color:#6B5E4E;
        }
        .dash-tab.active{background:linear-gradient(135deg,#FF6B6B,#FF8E53);color:#fff;}

        .bottom-nav{
          position:fixed;bottom:0;left:0;right:0;
          background:#fff;border-top:2px solid #FFEBD6;
          display:flex;justify-content:space-around;align-items:center;
          padding:10px 0 14px;z-index:50;
          box-shadow:0 -8px 30px rgba(0,0,0,.08);
        }
        .bnav-btn{
          display:flex;flex-direction:column;align-items:center;gap:3px;
          cursor:pointer;background:none;border:none;
          font-family:'Nunito',sans-serif;font-size:11px;font-weight:700;
          color:#B0A090;transition:color .2s;
          padding:4px 12px;
        }
        .bnav-btn.active{color:#FF6B6B;}
        .bnav-btn .icon{font-size:22px;}

        .plan-card{
          border:3px solid transparent;border-radius:18px;padding:22px;
          cursor:pointer;transition:all .2s;background:#fff;
          box-shadow:0 4px 16px rgba(0,0,0,.06);
        }
        .plan-card:hover{border-color:#FF6B6B;transform:translateY(-4px);}
        .plan-card.highlight{border-color:#FF6B6B;background:linear-gradient(145deg,#FFF5F5,#FFF9F0);}

        .map-mockup{
          background:linear-gradient(135deg,#E0F7FA,#B2EBF2,#E8F5E9);
          border-radius:20px;min-height:320px;display:flex;align-items:center;
          justify-content:center;flex-direction:column;gap:12px;
          border:3px dashed #80CBC4;position:relative;overflow:hidden;
        }
        .map-pin{
          position:absolute;font-size:28px;cursor:pointer;
          animation:bounce 2s ease infinite;
        }
        @keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}

        @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        .fu{animation:fadeUp .4s ease both;}
        .fu2{animation:fadeUp .4s .1s ease both;}
        .fu3{animation:fadeUp .4s .2s ease both;}
        .fu4{animation:fadeUp .4s .3s ease both;}

        .hero-gradient{
          background:linear-gradient(135deg,#FF6B6B 0%,#FF8E53 30%,#FFC300 60%,#FF6B6B 100%);
          background-size:300% 300%;
          animation:hshift 8s ease infinite;
        }
        @keyframes hshift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}

        .notif-dot{
          width:8px;height:8px;background:#FF6B6B;border-radius:50%;
          position:absolute;top:2px;right:2px;
        }

        input:focus,textarea:focus,select:focus{outline:none;border-color:#FF6B6B!important;}
      `}</style>

      {/* ══ TOP NAV ══ */}
      <nav className="topnav" style={{ padding:"0 24px", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:62 }}>
          <div className="syne" onClick={()=>setView("home")} style={{ color:"#fff", fontSize:26, fontWeight:800, cursor:"pointer", textShadow:"0 2px 8px rgba(0,0,0,.2)", letterSpacing:.5 }}>
            🏠 CasaConnect
          </div>
          <div className="nun" style={{ display:"flex", gap:6, alignItems:"center" }}>
            {[["Accueil","home"],["Annonces","listings"],["Dashboard","dashboard"]].map(([l,v])=>(
              <span key={v} onClick={()=>setView(v)} style={{ color:"#fff", fontSize:13, fontWeight:800, cursor:"pointer", padding:"6px 14px", borderRadius:10, background: view===v ? "rgba(255,255,255,.25)" : "transparent", transition:"background .2s" }}>{l}</span>
            ))}
            <button className="btn-ghost nun" style={{ padding:"8px 18px", fontSize:13 }} onClick={()=>setView("list")}>
              ➕ Publier
            </button>
            <button className="btn-main nun" style={{ padding:"8px 18px", fontSize:13 }} onClick={()=>setView("dashboard")}>
              👤 Connexion
            </button>
          </div>
        </div>
      </nav>

      {/* ══════════ HOME ══════════ */}
      {view === "home" && (
        <div className="fu">
          {/* HERO */}
          <div className="hero-gradient" style={{ padding:"80px 24px 100px", textAlign:"center", position:"relative", overflow:"hidden" }}>
            {/* Floating bubbles */}
            {["🏠","🔑","🏡","🌟","🏙️","💫"].map((e,i)=>(
              <span key={i} style={{ position:"absolute", fontSize:28+i*6, opacity:.15, top:`${10+i*12}%`, left:`${5+i*15}%`, animation:`bounce ${2+i*.5}s ease infinite`, animationDelay:`${i*.3}s` }}>{e}</span>
            ))}
            <div style={{ position:"relative", zIndex:1, maxWidth:720, margin:"0 auto" }}>
              <div className="fu nun" style={{ display:"inline-block", background:"rgba(255,255,255,.2)", backdropFilter:"blur(8px)", borderRadius:20, padding:"6px 20px", color:"#fff", fontSize:13, fontWeight:800, letterSpacing:2, textTransform:"uppercase", marginBottom:18 }}>
                🇨🇲 N°1 Plateforme Immobilière au Cameroun
              </div>
              <h1 className="fu2 syne" style={{ color:"#fff", fontSize:"clamp(38px,7vw,72px)", lineHeight:1.1, marginBottom:20, textShadow:"0 4px 20px rgba(0,0,0,.2)" }}>
                Trouvez votre<br/>maison idéale<br/>
                <span style={{ background:"rgba(255,255,255,.25)", borderRadius:12, padding:"0 12px", display:"inline-block" }}>facilement !</span>
              </h1>
              <p className="fu3 nun" style={{ color:"rgba(255,255,255,.9)", fontSize:18, lineHeight:1.7, marginBottom:40, fontWeight:600 }}>
                Annonces 100% vérifiées · Propriétaires directs · Agents agréés<br/>
                Zéro arnaque. Zéro intermédiaire inutile.
              </p>

              {/* Rent / Buy toggle */}
              <div className="fu3" style={{ display:"inline-flex", background:"rgba(255,255,255,.2)", backdropFilter:"blur(8px)", borderRadius:16, padding:4, gap:4, marginBottom:24 }}>
                {[["Louer","rent"],["Acheter","buy"]].map(([l,m])=>(
                  <button key={m} className="mode-btn nun" onClick={()=>setMode(m)} style={{ borderRadius:12, background: mode===m ? "#fff" : "transparent", color: mode===m ? "#FF6B6B" : "#fff" }}>
                    {l}
                  </button>
                ))}
              </div>

              {/* Search box */}
              <div className="fu4" style={{ background:"#fff", borderRadius:20, padding:10, display:"grid", gridTemplateColumns:"1fr auto auto auto", gap:8, maxWidth:700, margin:"0 auto 48px", boxShadow:"0 24px 64px rgba(0,0,0,.25)" }}>
                <input className="nun" style={{ border:"2px solid #FFE0D0", borderRadius:12, padding:"11px 18px", fontSize:15, fontWeight:600, color:"#1a1a1a", background:"#FFF9F5" }}
                  placeholder="🔍  Quartier, ville ou type de logement..."
                  value={search} onChange={e=>setSearch(e.target.value)} />
                <select className="nun" style={{ border:"2px solid #FFE0D0", borderRadius:12, padding:"11px 14px", fontSize:14, fontWeight:700, background:"#FFF9F5", color:"#1a1a1a" }}
                  value={city} onChange={e=>setCity(e.target.value)}>
                  {CITIES.map(c=><option key={c}>{c}</option>)}
                </select>
                <select className="nun" style={{ border:"2px solid #FFE0D0", borderRadius:12, padding:"11px 14px", fontSize:14, fontWeight:700, background:"#FFF9F5", color:"#1a1a1a" }}
                  value={type} onChange={e=>setType(e.target.value)}>
                  {TYPES.map(t=><option key={t}>{t}</option>)}
                </select>
                <button className="btn-main" style={{ padding:"11px 28px", fontSize:15 }} onClick={()=>setView("listings")}>
                  Chercher
                </button>
              </div>

              {/* City quick links */}
              <div className="fu4" style={{ display:"flex", gap:10, justifyContent:"center", flexWrap:"wrap" }}>
                {["Yaoundé","Douala","Bamenda","Bafoussam","Garoua"].map(c=>(
                  <span key={c} className="nun" onClick={()=>{setCity(c);setView("listings");}} style={{ background:"rgba(255,255,255,.2)", backdropFilter:"blur(6px)", color:"#fff", borderRadius:20, padding:"7px 18px", fontSize:13, fontWeight:800, border:"2px solid rgba(255,255,255,.35)", cursor:"pointer", transition:"background .2s" }}
                    onMouseOver={e=>e.currentTarget.style.background="rgba(255,255,255,.35)"}
                    onMouseOut={e=>e.currentTarget.style.background="rgba(255,255,255,.2)"}>
                    📍 {c}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* STATS BAR */}
          <div style={{ background:"#1A1A2E", padding:"32px 24px" }}>
            <div style={{ maxWidth:960, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:16 }}>
              {[["3 200+","Annonces actives","🏠"],["1 400+","Agents vérifiés","✅"],["18 000+","Locataires satisfaits","😊"],["99%","Annonces fiables","🛡️"]].map(([n,l,ic])=>(
                <div key={l} className="stat-pill">
                  <div style={{ fontSize:28, marginBottom:6 }}>{ic}</div>
                  <div className="syne" style={{ fontSize:30, fontWeight:800, color:"#FFC300" }}>{n}</div>
                  <div className="nun" style={{ color:"rgba(255,255,255,.55)", fontSize:13, fontWeight:600 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* CATEGORIES */}
          <div style={{ maxWidth:1200, margin:"0 auto", padding:"56px 24px 0" }}>
            <div className="syne" style={{ fontSize:34, fontWeight:800, color:"#1A1A2E" }}>Parcourir par catégorie</div>
            <div style={{ width:60, height:5, background:"linear-gradient(90deg,#FF6B6B,#FFC300)", borderRadius:3, margin:"10px 0 32px" }} />
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))", gap:16 }}>
              {CATS.map(c=>(
                <div key={c.label} className={`cat-card ${activeCat===c.label?"active":""}`} onClick={()=>{ setActiveCat(activeCat===c.label?null:c.label); setView("listings"); }}>
                  <div style={{ fontSize:38, marginBottom:10 }}>{c.icon}</div>
                  <div className="nun" style={{ fontSize:15, fontWeight:800, color:"#1A1A2E" }}>{c.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* FEATURED LISTINGS */}
          <div style={{ maxWidth:1200, margin:"0 auto", padding:"56px 24px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:12, marginBottom:28 }}>
              <div>
                <div className="syne" style={{ fontSize:34, fontWeight:800, color:"#1A1A2E" }}>Annonces Vedettes</div>
                <div style={{ width:60, height:5, background:"linear-gradient(90deg,#FF6B6B,#FFC300)", borderRadius:3, margin:"10px 0 0" }} />
              </div>
              <button className="btn-teal nun" style={{ padding:"11px 28px", fontSize:14 }} onClick={()=>setView("listings")}>
                Voir tout →
              </button>
            </div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(300px,1fr))", gap:24 }}>
              {LISTINGS.filter(l=>l.badge==="Vedette").concat(LISTINGS.filter(l=>l.badge!=="Vedette")).slice(0,3).map(l=>(
                <Card key={l.id} l={l} saved={saved} onSave={toggleSave} onSelect={()=>setSelected(l)} />
              ))}
            </div>
          </div>

          {/* HOW IT WORKS */}
          <div style={{ background:"linear-gradient(135deg,#FFF3E0,#FFF9F0)", padding:"56px 24px" }}>
            <div style={{ maxWidth:960, margin:"0 auto" }}>
              <div className="syne" style={{ fontSize:34, fontWeight:800, color:"#1A1A2E", textAlign:"center" }}>Comment ça marche ?</div>
              <div style={{ width:60, height:5, background:"linear-gradient(90deg,#FF6B6B,#FFC300)", borderRadius:3, margin:"10px auto 40px" }} />
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:24 }}>
                {[
                  ["1","🔍","Cherchez","Filtrez par ville, budget, type et commodités. Résultats instantanés."],
                  ["2","✅","Vérifiez","Chaque annonce indique son statut. Comparez et sauvegardez vos favoris."],
                  ["3","📞","Contactez","Appelez, WhatsApp ou écrivez directement au propriétaire."],
                  ["4","🗓️","Visitez","Planifiez une visite et emménagez rapidement !"],
                ].map(([n,ic,t,d])=>(
                  <div key={n} style={{ background:"#fff", borderRadius:20, padding:24, boxShadow:"0 4px 20px rgba(0,0,0,.06)", border:"2px solid #FFE0D0" }}>
                    <div style={{ width:44, height:44, background:"linear-gradient(135deg,#FF6B6B,#FF8E53)", borderRadius:14, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, marginBottom:14 }}>
                      {ic}
                    </div>
                    <div className="syne" style={{ fontSize:19, fontWeight:800, color:"#1A1A2E", marginBottom:8 }}>{t}</div>
                    <div className="nun" style={{ color:"#7A6A5A", fontSize:14, lineHeight:1.7, fontWeight:500 }}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* VERIFICATION SECTION */}
          <div style={{ background:"#1A1A2E", padding:"48px 24px" }}>
            <div style={{ maxWidth:900, margin:"0 auto", textAlign:"center" }}>
              <div className="syne" style={{ color:"#FFC300", fontSize:32, fontWeight:800, marginBottom:14 }}>🛡️ Système de Vérification</div>
              <p className="nun" style={{ color:"rgba(255,255,255,.7)", fontSize:16, lineHeight:1.7, marginBottom:32, fontWeight:500 }}>
                Notre plus grand avantage : des annonces vérifiées que les gens peuvent enfin faire confiance.
              </p>
              <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))", gap:16 }}>
                {[["🪪","Vérification ID","Identité du propriétaire confirmée"],["📱","Vérification Téléphone","Numéro actif confirmé"],["🔍","Contrôle des annonces","Chaque annonce est examinée"],["🟢","Badge Agent Vérifié","Agents de confiance mis en avant"]].map(([ic,t,d])=>(
                  <div key={t} style={{ background:"rgba(255,255,255,.08)", border:"1px solid rgba(255,255,255,.12)", borderRadius:16, padding:20 }}>
                    <div style={{ fontSize:30, marginBottom:10 }}>{ic}</div>
                    <div className="nun" style={{ color:"#FFC300", fontWeight:800, fontSize:14, marginBottom:6 }}>{t}</div>
                    <div className="nun" style={{ color:"rgba(255,255,255,.55)", fontSize:12 }}>{d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AGENT RATINGS TEASER */}
          <div style={{ maxWidth:1200, margin:"0 auto", padding:"48px 24px" }}>
            <div className="syne" style={{ fontSize:28, fontWeight:800, color:"#1A1A2E", marginBottom:8 }}>⭐ Agents les Mieux Notés</div>
            <div style={{ width:60, height:5, background:"linear-gradient(90deg,#FFC300,#FF6B6B)", borderRadius:3, margin:"0 0 24px" }} />
            <div style={{ display:"flex", gap:16, flexWrap:"wrap" }}>
              {LISTINGS.filter(l=>l.agent).slice(0,4).map(l=>(
                <div key={l.id} style={{ background:"#fff", borderRadius:16, padding:"16px 20px", border:"2px solid #FFE0D0", minWidth:220, display:"flex", gap:12, alignItems:"center" }}>
                  <div style={{ width:44, height:44, borderRadius:14, background:l.grad.replace("from-[","").split("]")[0], display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>
                    🏢
                  </div>
                  <div>
                    <div className="nun" style={{ fontWeight:800, color:"#1A1A2E", fontSize:14 }}>{l.agentName}</div>
                    <div style={{ color:"#FFC300", fontSize:13 }}><Stars r={l.agentRating} /></div>
                    <div className="nun" style={{ color:"#7A6A5A", fontSize:11 }}>{l.agentReviews} avis</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* LANDLORD CTA */}
          <div className="hero-gradient" style={{ padding:"60px 24px", textAlign:"center", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"relative", zIndex:1, maxWidth:600, margin:"0 auto" }}>
              <div className="syne" style={{ color:"#fff", fontSize:36, fontWeight:800, marginBottom:14, textShadow:"0 4px 16px rgba(0,0,0,.2)" }}>
                Vous êtes propriétaire ou agent ?
              </div>
              <p className="nun" style={{ color:"rgba(255,255,255,.9)", fontSize:16, lineHeight:1.8, marginBottom:30, fontWeight:600 }}>
                Publiez vos logements et touchez des milliers de locataires vérifiés à travers tout le Cameroun.
              </p>
              <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
                <button className="nun" onClick={()=>setView("list")} style={{ padding:"14px 32px", background:"#fff", color:"#FF6B6B", border:"none", borderRadius:14, fontWeight:800, fontSize:16, cursor:"pointer", transition:"all .2s" }}>
                  📝 Publier gratuitement
                </button>
                <button className="btn-ghost nun" onClick={()=>setView("dashboard")} style={{ padding:"14px 32px", fontSize:16 }}>
                  📊 Voir les formules
                </button>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <footer style={{ background:"#111", padding:"36px 24px 80px", textAlign:"center" }}>
            <div className="syne" style={{ color:"#FFC300", fontSize:24, marginBottom:8 }}>🏠 CasaConnect</div>
            <div className="nun" style={{ color:"rgba(255,255,255,.35)", fontSize:12 }}>
              © 2026 CasaConnect · La plateforme immobilière du Cameroun · Paiement en FCFA
            </div>
            <div style={{ marginTop:14, display:"flex", justifyContent:"center", gap:24, flexWrap:"wrap" }}>
              {["Accueil","Annonces","Publier","Dashboard","Contact"].map(l=>(
                <span key={l} className="nun" style={{ color:"rgba(255,255,255,.4)", fontSize:12, cursor:"pointer" }}>{l}</span>
              ))}
            </div>
          </footer>
        </div>
      )}

      {/* ══════════ LISTINGS ══════════ */}
      {view === "listings" && (
        <div className="fu" style={{ maxWidth:1200, margin:"0 auto", padding:"28px 24px 100px" }}>
          {/* Breadcrumb */}
          <div className="nun" style={{ display:"flex", gap:8, alignItems:"center", marginBottom:24, flexWrap:"wrap" }}>
            <span style={{ color:"#FF6B6B", cursor:"pointer", fontWeight:700 }} onClick={()=>setView("home")}>Accueil</span>
            <span style={{ color:"#ccc" }}>›</span>
            <span style={{ color:"#1A1A2E", fontWeight:800 }}>Toutes les annonces</span>
            {city!=="Toutes" && <><span style={{color:"#ccc"}}>›</span><span style={{color:"#FF6B6B",fontWeight:700}}>{city}</span></>}
          </div>

          {/* Rent/Buy toggle */}
          <div style={{ display:"inline-flex", background:"#FFE0D0", borderRadius:16, padding:4, gap:4, marginBottom:20 }}>
            {[["Louer","rent"],["Acheter","buy"],["Tout","all"]].map(([l,m])=>(
              <button key={m} className="mode-btn nun" onClick={()=>setMode(m)} style={{ borderRadius:12, background: mode===m ? "#FF6B6B" : "transparent", color: mode===m ? "#fff" : "#FF6B6B", fontSize:14 }}>
                {l}
              </button>
            ))}
          </div>

          <div style={{ display:"flex", gap:24, alignItems:"flex-start" }}>
            {/* SIDEBAR */}
            <div style={{ width:252, flexShrink:0, background:"#fff", borderRadius:20, padding:24, boxShadow:"0 4px 24px rgba(0,0,0,.08)", position:"sticky", top:76, border:"2px solid #FFE0D0" }}>
              <div className="syne" style={{ fontSize:20, fontWeight:800, color:"#1A1A2E", marginBottom:20 }}>🎛️ Filtres</div>

              <Label>Ville</Label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:7, marginBottom:22 }}>
                {CITIES.map(c=>(
                  <span key={c} className={`pill ${city===c?"active":""}`} onClick={()=>setCity(c)}>{c}</span>
                ))}
              </div>

              <Label>Type</Label>
              <div style={{ display:"flex", flexWrap:"wrap", gap:7, marginBottom:22 }}>
                {TYPES.map(t=>(
                  <span key={t} className={`pill ${type===t?"active":""}`} onClick={()=>setType(t)}>{t}</span>
                ))}
              </div>

              <Label>Budget maximum</Label>
              <div className="syne" style={{ fontSize:22, fontWeight:800, color:"#FF6B6B", marginBottom:8 }}>
                {fmt(budget)} FCFA
              </div>
              <input type="range" style={{ width:"100%", accentColor:"#FF6B6B" }} min={25000} max={500000} step={5000} value={budget} onChange={e=>setBudget(+e.target.value)} />
              <div className="nun" style={{ display:"flex", justifyContent:"space-between", fontSize:11, color:"#aaa", marginBottom:20 }}>
                <span>25k</span><span>500k FCFA</span>
              </div>

              {/* Extras */}
              <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:22 }}>
                <label className="nun" style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", fontWeight:700, color:"#1A1A2E", fontSize:14 }}>
                  <input type="checkbox" checked={furnished} onChange={e=>setFurnished(e.target.checked)} style={{ accentColor:"#FF6B6B", width:16, height:16 }} />
                  🪑 Meublé uniquement
                </label>
                <label className="nun" style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", fontWeight:700, color:"#1A1A2E", fontSize:14 }}>
                  <input type="checkbox" checked={verifiedOnly} onChange={e=>setVerifiedOnly(e.target.checked)} style={{ accentColor:"#10B981", width:16, height:16 }} />
                  ✅ Annonces vérifiées seulement
                </label>
              </div>

              <button className="btn-main nun" style={{ width:"100%", padding:13, fontSize:14 }}>
                Appliquer les filtres
              </button>
              {saved.length > 0 && (
                <div className="nun" style={{ marginTop:14, background:"#FFF3E0", borderRadius:12, padding:12, fontSize:13, color:"#E65100", fontWeight:800, textAlign:"center" }}>
                  ❤️ {saved.length} annonce(s) sauvegardée(s)
                </div>
              )}
            </div>

            {/* MAIN */}
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20, flexWrap:"wrap", gap:12 }}>
                <div>
                  <div className="syne" style={{ fontSize:26, fontWeight:800, color:"#1A1A2E" }}>
                    {filtered.length} logement{filtered.length!==1?"s":""} trouvé{filtered.length!==1?"s":""}
                  </div>
                  {city!=="Toutes" && <div className="nun" style={{ color:"#FF6B6B", fontSize:14, fontWeight:700 }}>📍 {city}</div>}
                </div>
                <div style={{ display:"flex", gap:10, alignItems:"center" }}>
                  <input className="nun" style={{ border:"2px solid #FFE0D0", borderRadius:12, padding:"9px 16px", fontSize:14, background:"#FFF9F5", color:"#1A1A2E", fontWeight:600, width:220 }}
                    placeholder="🔍 Recherche rapide..."
                    value={search} onChange={e=>setSearch(e.target.value)} />
                  <button className="nun" onClick={()=>setMapView(!mapView)} style={{ padding:"9px 16px", borderRadius:12, border:"2px solid #FFE0D0", background: mapView?"#FF6B6B":"#fff", color: mapView?"#fff":"#FF6B6B", fontWeight:800, cursor:"pointer", fontSize:13, transition:"all .2s" }}>
                    📍 {mapView?"Grille":"Carte"}
                  </button>
                </div>
              </div>

              {/* MAP VIEW */}
              {mapView && (
                <div className="map-mockup" style={{ marginBottom:24 }}>
                  <div className="map-pin" style={{ top:"20%", left:"30%" }}>📍</div>
                  <div className="map-pin" style={{ top:"40%", left:"60%", animationDelay:".5s" }}>📍</div>
                  <div className="map-pin" style={{ top:"60%", left:"25%", animationDelay:"1s" }}>📍</div>
                  <div className="map-pin" style={{ top:"30%", left:"70%", animationDelay:"1.5s" }}>📍</div>
                  <div style={{ textAlign:"center", zIndex:1 }}>
                    <div style={{ fontSize:40, marginBottom:10 }}>🗺️</div>
                    <div className="syne" style={{ fontSize:20, fontWeight:800, color:"#065F46" }}>Vue Carte — Yaoundé & Douala</div>
                    <div className="nun" style={{ color:"#7A6A5A", fontSize:14, marginTop:6 }}>Cliquez sur une épingle pour voir l'annonce</div>
                  </div>
                </div>
              )}

              {filtered.length === 0 ? (
                <div className="nun" style={{ textAlign:"center", padding:"72px 0", color:"#aaa" }}>
                  <div style={{ fontSize:56, marginBottom:14 }}>🔍</div>
                  <div style={{ fontSize:20, fontWeight:800, color:"#5A4F42" }}>Aucun logement trouvé</div>
                  <div style={{ fontSize:14, marginTop:8 }}>Essayez d'ajuster votre budget ou votre ville</div>
                </div>
              ) : (
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:22 }}>
                  {filtered.map(l=>(
                    <Card key={l.id} l={l} saved={saved} onSave={toggleSave} onSelect={()=>setSelected(l)} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══════════ LIST PROPERTY ══════════ */}
      {view === "list" && (
        <div className="fu" style={{ maxWidth:680, margin:"0 auto", padding:"44px 24px 100px" }}>
          <div className="syne" style={{ fontSize:40, fontWeight:800, color:"#1A1A2E", marginBottom:6 }}>📝 Publier un logement</div>
          <div style={{ width:60, height:5, background:"linear-gradient(90deg,#FF6B6B,#FFC300)", borderRadius:3, margin:"10px 0 30px" }} />

          <div style={{ display:"flex", background:"#FFE0D0", borderRadius:16, padding:4, width:"fit-content", gap:4, marginBottom:30 }}>
            {[["locataire","🔍 Je cherche"],["proprietaire","🏠 Propriétaire"],["agent","🏢 Agent"]].map(([v,l])=>(
              <button key={v} className="nun" onClick={()=>setListTab(v)} style={{ padding:"10px 18px", borderRadius:12, border:"none", cursor:"pointer", fontWeight:800, fontSize:13, background: listTab===v ? "#FF6B6B" : "transparent", color: listTab===v ? "#fff" : "#FF6B6B", transition:"all .2s" }}>
                {l}
              </button>
            ))}
          </div>

          {listTab === "locataire" && (
            <div style={{ background:"linear-gradient(135deg,#D1FAE5,#A7F3D0)", borderRadius:20, padding:32, border:"2px solid #6EE7B7" }}>
              <div className="syne" style={{ fontSize:26, fontWeight:800, color:"#064E3B", marginBottom:10 }}>
                🎉 Locataires — Accès 100% Gratuit !
              </div>
              <p className="nun" style={{ color:"#065F46", lineHeight:1.8, fontSize:15, fontWeight:600 }}>
                Parcourez toutes les annonces vérifiées, filtrez selon votre budget, et contactez directement les propriétaires — sans frais cachés.
              </p>
              <button className="btn-teal nun" style={{ padding:"13px 30px", fontSize:15, marginTop:20 }} onClick={()=>setView("listings")}>
                Parcourir les annonces →
              </button>
            </div>
          )}

          {(listTab === "proprietaire" || listTab === "agent") && (
            <div style={{ background:"#fff", borderRadius:20, padding:32, boxShadow:"0 4px 24px rgba(0,0,0,.08)", border:"2px solid #FFE0D0" }}>
              <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
                <F label="Nom complet / Raison sociale" placeholder="ex. Jean-Paul Mbarga ou Immo Cameroun" />
                <F label="Téléphone (WhatsApp de préférence)" placeholder="+237 6XX XXX XXX" />
                <F label="Email" placeholder="email@exemple.cm" />
                <F label="Titre de l'annonce" placeholder="ex. Appartement 3 pièces à Bastos, Yaoundé" />

                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                  <div>
                    <Label>Ville</Label>
                    <select className="nun" style={{ width:"100%", border:"2px solid #FFE0D0", borderRadius:12, padding:"11px 14px", fontSize:14, fontWeight:700, background:"#FFF9F5", color:"#1A1A2E" }}>
                      {["Yaoundé","Douala","Bamenda","Bafoussam","Garoua","Maroua","Buea","Ebolowa"].map(c=><option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <Label>Type de logement</Label>
                    <select className="nun" style={{ width:"100%", border:"2px solid #FFE0D0", borderRadius:12, padding:"11px 14px", fontSize:14, fontWeight:700, background:"#FFF9F5", color:"#1A1A2E" }}>
                      {TYPES.slice(1).map(t=><option key={t}>{t}</option>)}
                    </select>
                  </div>
                </div>

                <F label="Quartier / Adresse" placeholder="ex. Bastos, Rue des Ambassades" />

                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                  <F label="Loyer mensuel (FCFA)" placeholder="120 000" type="number" />
                  <F label="Caution (FCFA)" placeholder="240 000" type="number" />
                </div>

                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
                  <F label="Chambres" placeholder="3" type="number" />
                  <F label="Salles de bain" placeholder="2" type="number" />
                  <F label="Surface (m²)" placeholder="85" />
                </div>

                {/* Amenities */}
                <div>
                  <Label>Équipements disponibles</Label>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                    {["Eau","Électricité","Sécurité","Parking","WiFi","Climatisation","Groupe électrogène","Jardin","Piscine","Meublé"].map(a=>(
                      <label key={a} className="nun" style={{ display:"flex", alignItems:"center", gap:6, cursor:"pointer", background:"#FFF3E0", borderRadius:10, padding:"6px 12px", fontSize:13, fontWeight:700, color:"#E65100", border:"1.5px solid #FFCCBC" }}>
                        <input type="checkbox" style={{ accentColor:"#FF6B6B" }} /> {a}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Furnished */}
                <label className="nun" style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", fontWeight:800, color:"#1A1A2E", fontSize:15 }}>
                  <input type="checkbox" style={{ accentColor:"#FF6B6B", width:18, height:18 }} />
                  🪑 Logement meublé
                </label>

                {/* Mode */}
                <div>
                  <Label>Type d'offre</Label>
                  <div style={{ display:"flex", gap:10 }}>
                    {[["rent","À louer"],["buy","À vendre"]].map(([v,l])=>(
                      <label key={v} className="nun" style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer", background:"#FFF9F5", border:"2px solid #FFE0D0", borderRadius:10, padding:"10px 18px", fontWeight:700, fontSize:14 }}>
                        <input type="radio" name="mode" defaultChecked={v==="rent"} style={{ accentColor:"#FF6B6B" }} /> {l}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Description</Label>
                  <textarea rows={4} className="nun" placeholder="Décrivez le logement, l'environnement, accès eau/électricité, règles de la maison..." style={{ width:"100%", border:"2px solid #FFE0D0", borderRadius:12, padding:"11px 14px", fontSize:14, background:"#FFF9F5", resize:"vertical", color:"#1A1A2E", fontWeight:500, lineHeight:1.6 }} />
                </div>

                <div style={{ background:"#FFF9F5", borderRadius:14, padding:20, border:"2px dashed #FFCCBC", textAlign:"center" }}>
                  <div style={{ fontSize:32, marginBottom:8 }}>📸</div>
                  <div className="nun" style={{ color:"#E65100", fontSize:14, fontWeight:800 }}>Photos obligatoires — max 10 photos</div>
                  <div className="nun" style={{ fontSize:12, color:"#aaa", marginTop:4 }}>JPG, PNG · max 5 Mo · Les annonces avec photos sont 5x plus consultées</div>
                </div>

                {/* Pricing */}
                <div>
                  <Label>Choisir une formule</Label>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12 }}>
                    {[
                      ["Basique","Gratuit","1 annonce\nVisibilité standard",false],
                      ["Pro","5 000 FCFA/mois","5 annonces\nBadge vérifié + mis en avant",true],
                      ["Agence","15 000 FCFA/mois","Annonces illimitées\nDashboard complet",false],
                    ].map(([n,p,d,h])=>(
                      <div key={n} className={`plan-card ${h?"highlight":""}`}>
                        <div className="syne" style={{ fontWeight:800, color:"#1A1A2E", fontSize:15 }}>{n}</div>
                        <div className="nun" style={{ color:"#FF6B6B", fontWeight:800, fontSize:16, margin:"6px 0" }}>{p}</div>
                        <div className="nun" style={{ color:"#7A6A5A", fontSize:12, lineHeight:1.6, whiteSpace:"pre-line" }}>{d}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <button className="btn-main nun" style={{ padding:16, fontSize:16, borderRadius:14 }}>
                  🚀 Soumettre l'annonce pour vérification
                </button>
                <p className="nun" style={{ fontSize:12, color:"#aaa", textAlign:"center" }}>
                  📋 Toutes les annonces sont vérifiées sous 24h avant publication
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ══════════ DASHBOARD ══════════ */}
      {view === "dashboard" && (
        <div className="fu" style={{ maxWidth:1100, margin:"0 auto", padding:"36px 24px 100px" }}>
          <div style={{ display:"flex", gap:24, alignItems:"flex-start" }}>
            {/* Sidebar */}
            <div style={{ width:220, flexShrink:0 }}>
              <div style={{ background:"linear-gradient(135deg,#FF6B6B,#FF8E53)", borderRadius:20, padding:24, marginBottom:16, textAlign:"center" }}>
                <div style={{ fontSize:48, marginBottom:8 }}>👤</div>
                <div className="syne" style={{ color:"#fff", fontSize:18, fontWeight:800 }}>Emeka Realty</div>
                <div className="nun" style={{ color:"rgba(255,255,255,.8)", fontSize:13 }}>Agent Pro · Douala</div>
                <div style={{ marginTop:8, background:"rgba(255,255,255,.25)", borderRadius:8, padding:"4px 10px", display:"inline-block" }}>
                  <span className="nun" style={{ color:"#fff", fontSize:12, fontWeight:800 }}>🟢 Agent Vérifié</span>
                </div>
              </div>
              <div style={{ background:"#fff", borderRadius:16, overflow:"hidden", border:"2px solid #FFE0D0" }}>
                {[["listings","🏠 Mes annonces"],["add","➕ Ajouter"],["messages","💬 Messages"],["payments","💳 Paiements"],["profile","👤 Profil"]].map(([k,l])=>(
                  <div key={k} className="nun" onClick={()=>setDashTab(k)} style={{ padding:"14px 18px", cursor:"pointer", fontWeight:700, fontSize:14, background: dashTab===k ? "#FFF3E0" : "#fff", color: dashTab===k ? "#FF6B6B" : "#5A4F42", borderLeft: dashTab===k ? "4px solid #FF6B6B" : "4px solid transparent", transition:"all .2s" }}>
                    {l}
                  </div>
                ))}
              </div>
            </div>

            {/* Main content */}
            <div style={{ flex:1 }}>
              {dashTab === "listings" && (
                <div>
                  <div className="syne" style={{ fontSize:28, fontWeight:800, color:"#1A1A2E", marginBottom:20 }}>📋 Mes Annonces</div>
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:18 }}>
                    {LISTINGS.filter(l=>l.agent).slice(0,4).map(l=>(
                      <div key={l.id} style={{ background:"#fff", borderRadius:16, overflow:"hidden", border:"2px solid #FFE0D0" }}>
                        <div className={`bg-gradient-to-br ${l.grad}`} style={{ height:120, display:"flex", alignItems:"center", justifyContent:"center", fontSize:40 }}>{l.img}</div>
                        <div style={{ padding:16 }}>
                          <div className="nun" style={{ fontWeight:800, color:"#1A1A2E", fontSize:14, marginBottom:4 }}>{l.title}</div>
                          <div className="nun" style={{ color:"#FF6B6B", fontWeight:800 }}>{fmt(l.price)} FCFA/mois</div>
                          <div style={{ display:"flex", gap:8, marginTop:10 }}>
                            <span style={{ background:"#D1FAE5", color:"#065F46", borderRadius:8, padding:"3px 10px", fontSize:11, fontWeight:800, fontFamily:"Nunito,sans-serif" }}>✅ Active</span>
                            <span style={{ background:"#FEF3C7", color:"#92400E", borderRadius:8, padding:"3px 10px", fontSize:11, fontWeight:800, fontFamily:"Nunito,sans-serif" }}>👁 {12+l.id*7} vues</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {dashTab === "add" && (
                <div style={{ background:"#fff", borderRadius:20, padding:32, border:"2px solid #FFE0D0" }}>
                  <div className="syne" style={{ fontSize:24, fontWeight:800, color:"#1A1A2E", marginBottom:20 }}>➕ Ajouter une propriété</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                    <F label="Titre de l'annonce" placeholder="ex. Villa 4 chambres à Bastos" />
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                      <F label="Prix mensuel (FCFA)" placeholder="150 000" type="number" />
                      <F label="Caution (FCFA)" placeholder="300 000" type="number" />
                    </div>
                    <F label="Localisation" placeholder="Quartier, Ville" />
                    <F label="Téléphone de contact" placeholder="+237 6XX XXX XXX" />
                    <div>
                      <Label>Description</Label>
                      <textarea rows={3} className="nun" placeholder="Décrivez la propriété..." style={{ width:"100%", border:"2px solid #FFE0D0", borderRadius:12, padding:"11px 14px", fontSize:14, background:"#FFF9F5", resize:"vertical", color:"#1A1A2E" }} />
                    </div>
                    <button className="btn-main nun" style={{ padding:14, fontSize:15 }}>📤 Publier l'annonce</button>
                  </div>
                </div>
              )}
              {dashTab === "messages" && (
                <div style={{ background:"#fff", borderRadius:20, padding:32, border:"2px solid #FFE0D0" }}>
                  <div className="syne" style={{ fontSize:24, fontWeight:800, color:"#1A1A2E", marginBottom:20 }}>💬 Messages</div>
                  {["Marie T. — Intéressée par l'appart Bastos","Paul N. — Questions sur le duplex Bonamoussadi","Aissatou M. — Disponibilité villa Omnisports"].map((m,i)=>(
                    <div key={i} style={{ display:"flex", gap:14, alignItems:"center", padding:"14px 0", borderBottom:"1px solid #FFE0D0" }}>
                      <div style={{ width:42, height:42, borderRadius:14, background:`linear-gradient(135deg,${["#FF6B6B","#4ECDC4","#A18CD1"][i]},${["#FF8E53","#44A08D","#FBC2EB"][i]})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>👤</div>
                      <div style={{ flex:1 }}>
                        <div className="nun" style={{ fontWeight:800, color:"#1A1A2E", fontSize:14 }}>{m}</div>
                        <div className="nun" style={{ color:"#aaa", fontSize:12 }}>Il y a {i+1}h</div>
                      </div>
                      {i===0 && <div style={{ width:10, height:10, background:"#FF6B6B", borderRadius:"50%" }} />}
                    </div>
                  ))}
                </div>
              )}
              {dashTab === "payments" && (
                <div style={{ background:"#fff", borderRadius:20, padding:32, border:"2px solid #FFE0D0" }}>
                  <div className="syne" style={{ fontSize:24, fontWeight:800, color:"#1A1A2E", marginBottom:20 }}>💳 Paiements & Abonnement</div>
                  <div style={{ background:"linear-gradient(135deg,#FF6B6B,#FF8E53)", borderRadius:16, padding:24, color:"#fff", marginBottom:24 }}>
                    <div className="nun" style={{ fontSize:12, fontWeight:700, opacity:.8, textTransform:"uppercase", letterSpacing:1 }}>Formule actuelle</div>
                    <div className="syne" style={{ fontSize:28, fontWeight:800 }}>Agent Pro</div>
                    <div className="nun" style={{ fontSize:16, opacity:.9 }}>5 000 FCFA / mois · Renouvellement le 01/05/2026</div>
                  </div>
                  <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:14 }}>
                    {[["Basique","Gratuit","1 annonce"],["Pro","5 000 FCFA","5 annonces ✓ Actif"],["Agence","15 000 FCFA","Illimité"]].map(([n,p,d])=>(
                      <div className="plan-card" key={n} style={{ borderColor: n==="Pro"?"#FF6B6B":"transparent" }}>
                        <div className="syne" style={{ fontWeight:800, color:"#1A1A2E", fontSize:15 }}>{n}</div>
                        <div className="nun" style={{ color:"#FF6B6B", fontWeight:800, fontSize:14 }}>{p}</div>
                        <div className="nun" style={{ color:"#7A6A5A", fontSize:12 }}>{d}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {dashTab === "profile" && (
                <div style={{ background:"#fff", borderRadius:20, padding:32, border:"2px solid #FFE0D0" }}>
                  <div className="syne" style={{ fontSize:24, fontWeight:800, color:"#1A1A2E", marginBottom:20 }}>👤 Mon Profil</div>
                  <div style={{ display:"flex", flexDirection:"column", gap:16 }}>
                    <F label="Nom / Raison sociale" placeholder="Emeka Realty" />
                    <F label="Téléphone" placeholder="+237 6XX XXX XXX" />
                    <F label="Email" placeholder="contact@example.cm" />
                    <F label="Ville" placeholder="Douala" />
                    <button className="btn-main nun" style={{ padding:14, fontSize:15 }}>💾 Sauvegarder le profil</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ══ DETAIL MODAL ══ */}
      {selected && (
        <div className="overlay" onClick={e=>{ if(e.target===e.currentTarget) setSelected(null); }}>
          <div className="modal fu">
            {/* Photo header */}
            <div style={{ background:`linear-gradient(135deg, var(--g1,#FF6B6B), var(--g2,#FF8E53))`, height:220, borderRadius:"24px 24px 0 0", display:"flex", alignItems:"center", justifyContent:"center", fontSize:88, position:"relative",
              backgroundImage:`linear-gradient(135deg,${selected.grad.includes("from-[")? selected.grad.replace(/from-\[([^\]]+)\].*/,"$1"):"#FF6B6B"},${selected.grad.includes("to-[")? selected.grad.replace(/.*to-\[([^\]]+)\]/,"$1"):"#FF8E53"})` }}>
              {selected.img}
              {selected.badge && (
                <span className="nun" style={{ position:"absolute", top:14, left:14, background:badgeC(selected.badge).bg, color:badgeC(selected.badge).text, borderRadius:8, padding:"4px 12px", fontSize:11, fontWeight:800 }}>{selected.badge}</span>
              )}
              <button onClick={()=>setSelected(null)} style={{ position:"absolute", top:14, right:14, background:"rgba(0,0,0,.45)", border:"none", borderRadius:10, color:"#fff", fontSize:16, cursor:"pointer", padding:"5px 12px", fontFamily:"Nunito,sans-serif", fontWeight:800 }}>✕</button>
            </div>

            <div style={{ padding:"24px 28px 32px" }}>
              {/* Title & price */}
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", gap:12, flexWrap:"wrap" }}>
                <div>
                  <div className="syne" style={{ fontSize:22, fontWeight:800, color:"#1A1A2E" }}>{selected.title}</div>
                  <div className="nun" style={{ color:"#7A6A5A", fontSize:14, marginTop:4, fontWeight:600 }}>📍 {selected.location}</div>
                  <div className="nun" style={{ color:"#aaa", fontSize:12, marginTop:2 }}>🕒 {selected.posted}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div className="syne" style={{ fontSize:26, fontWeight:800, color:"#FF6B6B" }}>{fmt(selected.price)} FCFA</div>
                  <div className="nun" style={{ fontSize:12, color:"#aaa" }}>par mois</div>
                  <div className="nun" style={{ fontSize:13, color:"#7A6A5A", fontWeight:700, marginTop:2 }}>Caution: {fmt(selected.deposit)} FCFA</div>
                </div>
              </div>

              {/* Specs */}
              <div style={{ display:"flex", gap:10, margin:"18px 0", flexWrap:"wrap" }}>
                {[["🛏",selected.beds+" chambres"],["🚿",selected.baths+" SDB"],["📐",selected.sqm+" m²"],["🪑",selected.furnished?"Meublé":"Non meublé"]].map(([ic,v])=>(
                  <div key={v} className="nun" style={{ background:"#FFF3E0", borderRadius:10, padding:"8px 14px", fontSize:13, color:"#E65100", fontWeight:700 }}>{ic} {v}</div>
                ))}
              </div>

              {/* Badges */}
              <div style={{ display:"flex", gap:8, marginBottom:18, flexWrap:"wrap" }}>
                <span className={`vbadge ${selected.verified?"verify-ok":"verify-no"}`}>
                  {selected.verified ? "✅ Annonce vérifiée" : "⚠️ Vérification en cours"}
                </span>
                {selected.agent && (
                  <span className="nun" style={{ background:"#DBEAFE", color:"#1E40AF", borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:800 }}>🏢 Agent agréé</span>
                )}
                {selected.furnished && (
                  <span className="nun" style={{ background:"#FEF3C7", color:"#92400E", borderRadius:20, padding:"3px 10px", fontSize:11, fontWeight:800 }}>🪑 Meublé</span>
                )}
              </div>

              {/* Amenities */}
              <div style={{ marginBottom:18 }}>
                <div className="nun" style={{ fontWeight:800, color:"#1A1A2E", fontSize:13, textTransform:"uppercase", letterSpacing:1, marginBottom:10 }}>Équipements</div>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                  {selected.amenities.map(a=>( <span key={a} className="amenity-tag">✔ {a}</span> ))}
                </div>
              </div>

              {/* Agent info + rating */}
              <div style={{ background:"#FFF9F5", borderRadius:14, padding:16, marginBottom:20, border:"2px solid #FFE0D0" }}>
                <div style={{ display:"flex", gap:14, alignItems:"center" }}>
                  <div style={{ width:48, height:48, borderRadius:14, background:"linear-gradient(135deg,#FF6B6B,#FF8E53)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>
                    {selected.agent ? "🏢" : "👤"}
                  </div>
                  <div>
                    <div className="syne" style={{ fontSize:17, fontWeight:800, color:"#1A1A2E" }}>{selected.agentName}</div>
                    <div className="nun" style={{ fontSize:13, color:"#7A6A5A", fontWeight:600 }}>{selected.agent ? "Agent immobilier agréé" : "Propriétaire direct"}</div>
                    <div style={{ color:"#FFC300", fontSize:13, marginTop:3 }}><Stars r={selected.agentRating} /><span className="nun" style={{ color:"#aaa", fontSize:12, marginLeft:6 }}>({selected.agentReviews} avis)</span></div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
                <button className="btn-main nun" style={{ padding:"12px 8px", fontSize:14 }} onClick={()=>setContactOpen(true)}>📞 Appeler</button>
                <button className="btn-teal nun" style={{ padding:"12px 8px", fontSize:14 }} onClick={()=>setContactOpen(true)}>💬 WhatsApp</button>
                <button className="nun" onClick={()=>toggleSave(selected.id)} style={{ padding:"12px 8px", borderRadius:14, border:"2px solid #FFE0D0", background: saved.includes(selected.id)?"#FFF3E0":"#fff", color: saved.includes(selected.id)?"#E65100":"#7A6A5A", fontWeight:800, cursor:"pointer", fontSize:14, transition:"all .2s" }}>
                  {saved.includes(selected.id) ? "❤️ Sauvé" : "🤍 Sauver"}
                </button>
              </div>
              <button className="nun" onClick={()=>setContactOpen(true)} style={{ width:"100%", marginTop:10, padding:13, borderRadius:14, border:"2px solid #FFE0D0", background:"#fff", color:"#7A6A5A", fontWeight:800, cursor:"pointer", fontSize:14, transition:"all .2s" }}>
                📩 Envoyer un message
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══ CONTACT MODAL ══ */}
      {contactOpen && (
        <div className="overlay" onClick={e=>{ if(e.target===e.currentTarget) setContactOpen(false); }}>
          <div className="modal fu" style={{ maxWidth:420, padding:36 }}>
            <div className="syne" style={{ fontSize:26, fontWeight:800, color:"#1A1A2E", marginBottom:6 }}>📞 Contacter le propriétaire</div>
            <div style={{ width:50, height:4, background:"linear-gradient(90deg,#FF6B6B,#FFC300)", borderRadius:3, margin:"8px 0 20px" }} />
            <p className="nun" style={{ color:"#7A6A5A", fontSize:14, lineHeight:1.7, marginBottom:22, fontWeight:500 }}>
              Envoyez un message ou appelez directement. Réponse rapide garantie sous 2h.
            </p>
            <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
              <F label="Votre nom complet" placeholder="Jean-Pierre Nkemdirim" />
              <F label="Numéro WhatsApp" placeholder="+237 6XX XXX XXX" />
              <div>
                <Label>Message</Label>
                <textarea rows={3} className="nun" placeholder="Bonjour, je suis intéressé(e) par ce logement. Est-il toujours disponible ? Je souhaite visiter cette semaine." style={{ width:"100%", border:"2px solid #FFE0D0", borderRadius:12, padding:"11px 14px", fontSize:14, background:"#FFF9F5", resize:"none", color:"#1A1A2E", fontWeight:500 }} />
              </div>
              <button className="btn-main nun" style={{ padding:14, fontSize:15 }} onClick={()=>setContactOpen(false)}>📩 Envoyer le message</button>
              <button className="btn-teal nun" style={{ padding:14, fontSize:15 }} onClick={()=>setContactOpen(false)}>💬 Ouvrir WhatsApp</button>
              <button className="nun" onClick={()=>setContactOpen(false)} style={{ padding:13, borderRadius:14, border:"2px solid #FFE0D0", background:"#fff", color:"#7A6A5A", fontWeight:800, cursor:"pointer", fontSize:14 }}>🗓️ Demander une visite</button>
            </div>
          </div>
        </div>
      )}

      {/* ══ MOBILE BOTTOM NAV ══ */}
      <div className="bottom-nav">
        {[["home","🏠","Accueil"],["listings","🔍","Chercher"],["list","➕","Publier"],["dashboard","💬","Messages"],["dashboard","👤","Profil"]].map(([v,ic,l],i)=>(
          <button key={i} className={`bnav-btn ${view===v?"active":""}`} onClick={()=>setView(v)}>
            <span className="icon">{ic}</span>
            <span>{l}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ─── CARD ─── */
function Card({ l, saved, onSave, onSelect }) {
  const bc = l.badge ? badgeC(l.badge) : null;
  const g1 = l.grad.match(/from-\[([^\]]+)\]/)?.[1] || "#FF6B6B";
  const g2 = l.grad.match(/to-\[([^\]]+)\]/)?.[1]   || "#FF8E53";
  return (
    <div className="card3d" style={{ background:"#fff", borderRadius:20, overflow:"hidden", boxShadow:"0 4px 20px rgba(0,0,0,.08)", border:"2px solid #FFE0D0" }} onClick={onSelect}>
      <div style={{ height:168, background:`linear-gradient(135deg,${g1},${g2})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:56, position:"relative" }}>
        {l.img}
        {bc && <span className="nun" style={{ position:"absolute", top:10, left:10, background:bc.bg, color:bc.text, borderRadius:6, padding:"3px 10px", fontSize:10, fontWeight:800 }}>{l.badge}</span>}
        <span className={`vbadge ${l.verified?"verify-ok":"verify-no"}`} style={{ position:"absolute", bottom:10, right:10 }}>
          {l.verified?"✅ Vérifié":"⚠️ En cours"}
        </span>
        <button onClick={e=>{e.stopPropagation();onSave(l.id);}} style={{ position:"absolute", top:10, right:10, background:"rgba(255,255,255,.85)", border:"none", borderRadius:8, fontSize:16, cursor:"pointer", padding:"4px 8px", lineHeight:1 }}>
          {saved.includes(l.id)?"❤️":"🤍"}
        </button>
      </div>
      <div style={{ padding:"16px 18px 20px" }}>
        <div className="syne" style={{ fontSize:16, fontWeight:800, color:"#1A1A2E", marginBottom:4 }}>{l.title}</div>
        <div className="nun" style={{ fontSize:13, color:"#7A6A5A", marginBottom:10, fontWeight:600 }}>📍 {l.location}</div>
        <div style={{ display:"flex", gap:10, marginBottom:12, flexWrap:"wrap" }}>
          {[["🛏",l.beds],["🚿",l.baths],["📐",l.sqm+"m²"]].map(([ic,v])=>(
            <span key={v} className="nun" style={{ fontSize:12, color:"#7A6A5A", fontWeight:700 }}>{ic} {v}</span>
          ))}
          {l.furnished && <span className="nun" style={{ fontSize:12, color:"#E65100", fontWeight:700 }}>🪑 Meublé</span>}
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <span className="syne" style={{ fontSize:20, fontWeight:800, color:"#FF6B6B" }}>{fmt(l.price)}</span>
            <span className="nun" style={{ fontSize:11, color:"#aaa", fontWeight:600 }}> FCFA/mois</span>
          </div>
          <div style={{ display:"flex", gap:6, alignItems:"center" }}>
            <span className="nun" style={{ fontSize:11, color:"#7A6A5A", background:"#FFF3E0", borderRadius:6, padding:"3px 8px", fontWeight:700 }}>{l.agent?"Agent":"Proprio"}</span>
            <span style={{ fontSize:11, color:"#FFC300" }}>★{l.agentRating}</span>
          </div>
        </div>
        <button className="btn-main nun" style={{ width:"100%", marginTop:12, padding:"10px", fontSize:14, borderRadius:12 }} onClick={e=>{e.stopPropagation();onSelect();}}>
          Voir les détails →
        </button>
      </div>
    </div>
  );
}

/* ─── HELPERS ─── */
function F({ label, placeholder, type="text" }) {
  return (
    <div>
      <Label>{label}</Label>
      <input type={type} placeholder={placeholder} className="nun" style={{ width:"100%", border:"2px solid #FFE0D0", borderRadius:12, padding:"11px 14px", fontSize:14, background:"#FFF9F5", color:"#1A1A2E", fontWeight:600 }} />
    </div>
  );
}
function Label({ children }) {
  return <div className="nun" style={{ fontSize:13, fontWeight:800, color:"#1A1A2E", marginBottom:6, textTransform:"none" }}>{children}</div>;
}
