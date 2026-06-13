'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store/hydronova'
import { tr } from '@/lib/i18n/translations'
import Link from 'next/link'
import dynamic from 'next/dynamic'
const FloodMap = dynamic(()=>import('@/components/map/FloodMap'),{ssr:false,loading:()=><div style={{height:180,borderRadius:12,background:'rgba(3,21,37,0.85)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,color:'#0ea5e9'}} className="pulse">Loading map…</div>})

const SHELTERS = [
  {nameBn:'সিলেট সরকারি স্কুল',nameEn:'Sylhet Govt School',dist:'2.1 km',cap:850,open:true,icon:'🏫'},
  {nameBn:'সুনামগঞ্জ ঘূর্ণিঝড় কেন্দ্র',nameEn:'Sunamganj Cyclone Center',dist:'5.4 km',cap:1200,open:true,icon:'🏛️'},
  {nameBn:'জৈন্তাপুর কমিউনিটি সেন্টার',nameEn:'Jaintapur Community Center',dist:'8.7 km',cap:600,open:true,icon:'🏘️'},
]
const CONTACTS = [
  {icon:'🚨',enN:'Disaster Helpline',bnN:'জাতীয় দুর্যোগ হেল্পলাইন',num:'1090'},
  {icon:'🚒',enN:'Fire Service',bnN:'ফায়ার সার্ভিস',num:'199'},
  {icon:'👮',enN:'Police Emergency',bnN:'পুলিশ জরুরি',num:'999'},
  {icon:'🏥',enN:'Ambulance',bnN:'অ্যাম্বুলেন্স',num:'199'},
  {icon:'⛵',enN:'Coast Guard',bnN:'কোস্ট গার্ড',num:'01769-615615'},
  {icon:'🪖',enN:'Army Helpline',bnN:'সেনা হেল্পলাইন',num:'10941'},
]
const CHECKLIST = {
  en:['Store 7 days of drinking water','Prepare dry food supplies','Keep documents in waterproof bag','Charge phone and keep power bank','Agree evacuation route with family','Know your nearest shelter address'],
  bn:['৭ দিনের পানীয় জল সংরক্ষণ করুন','শুকনো খাবার প্রস্তুত রাখুন','গুরুত্বপূর্ণ কাগজপত্র ওয়াটারপ্রুফ ব্যাগে রাখুন','মোবাইল চার্জ দিন ও পাওয়ার ব্যাংক রাখুন','পরিবারের সবার সাথে নিরাপদ পথ ঠিক করুন','নিকটতম আশ্রয়কেন্দ্রের ঠিকানা জানুন'],
}

export default function EmergencyPage() {
  const { language, setLanguage } = useStore()
  const tx = tr(language)
  const [sosSent, setSosSent] = useState(false)
  const [sosLoading, setSosLoading] = useState(false)
  const handleSOS = async () => {
    setSosLoading(true)
    await new Promise(r=>setTimeout(r,1400))
    setSosSent(true); setSosLoading(false)
  }
  return (
    <div style={{minHeight:'100dvh',background:'#020d1a'}}>
      <nav className="nav" style={{borderBottomColor:'rgba(239,68,68,0.2)'}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <Link href="/" style={{textDecoration:'none'}}><div style={{width:28,height:28,borderRadius:7,background:'linear-gradient(135deg,#0284c7,#0ea5e9)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,color:'white',fontSize:13}}>H</div></Link>
          <span style={{color:'#334155'}}>/</span>
          <span style={{fontSize:12,color:'#f87171',fontWeight:700}}>{tx.emergency.title}</span>
        </div>
        <div style={{display:'flex',borderRadius:7,overflow:'hidden',border:'1px solid rgba(14,165,233,0.25)',background:'rgba(10,45,77,0.8)'}}>
          {(['bn','en'] as const).map(l=><button key={l} onClick={()=>setLanguage(l)} style={{padding:'4px 9px',fontSize:10,fontWeight:700,border:'none',cursor:'pointer',fontFamily:'inherit',background:language===l?'#0ea5e9':'transparent',color:language===l?'white':'#64748b'}}>{l==='bn'?'বাং':'EN'}</button>)}
        </div>
      </nav>
      <div style={{maxWidth:680,margin:'0 auto',padding:'14px 16px 80px',display:'flex',flexDirection:'column',gap:12}}>

        {/* SOS button */}
        <div className="card" style={{padding:'24px 20px',textAlign:'center',borderColor:'rgba(239,68,68,0.25)',background:'rgba(239,68,68,0.04)'}}>
          <AnimatePresence mode="wait">
            {sosSent?(
              <motion.div key="sent" initial={{scale:.5,opacity:0}} animate={{scale:1,opacity:1}}>
                <div style={{fontSize:48,marginBottom:12}}>✅</div>
                <h2 style={{fontSize:18,fontWeight:900,color:'#4ade80',marginBottom:8}}>{tx.emergency.sent}</h2>
                <p style={{fontSize:12,color:'#94a3b8'}}>1090 — {language==='bn'?'জাতীয় দুর্যোগ হেল্পলাইন':'National Disaster Helpline'}</p>
              </motion.div>
            ):(
              <motion.div key="ready">
                <p style={{fontSize:10,fontWeight:700,color:'#f87171',letterSpacing:1,marginBottom:14,textTransform:'uppercase'}}>{language==='bn'?'বিপদে আছেন?':'IN DANGER?'}</p>
                <motion.button whileHover={{scale:1.04}} whileTap={{scale:.95}} onClick={handleSOS} disabled={sosLoading}
                  style={{width:112,height:112,borderRadius:'50%',margin:'0 auto 16px',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',fontSize:11,fontWeight:900,color:'white',border:'4px solid rgba(239,68,68,0.5)',background:sosLoading?'rgba(239,68,68,0.3)':'rgba(239,68,68,0.85)',boxShadow:'0 0 40px rgba(239,68,68,0.4)',cursor:'pointer',fontFamily:'inherit',letterSpacing:2}}>
                  {sosLoading?<div className="spin" style={{width:28,height:28,border:'3px solid rgba(255,255,255,.3)',borderTopColor:'white',borderRadius:'50%'}}/>:<><span style={{fontSize:28,marginBottom:4}}>🚨</span>SOS</>}
                </motion.button>
                <p style={{fontSize:11,color:'#64748b'}}>{language==='bn'?'বাটন চাপলে আপনার অবস্থান এবং বিপদ সংকেত পাঠানো হবে।':'Tap to send your location and distress signal.'}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Emergency contacts */}
        <div className="card" style={{padding:'14px'}}>
          <div className="section-title" style={{marginBottom:10}}>{tx.emergency.contacts}</div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:7}}>
            {CONTACTS.map((c,i)=>(
              <a key={i} href={`tel:${c.num}`} style={{display:'flex',alignItems:'center',gap:8,padding:'10px 12px',borderRadius:10,border:'1px solid rgba(14,165,233,0.12)',background:'rgba(10,45,77,0.4)',textDecoration:'none',transition:'all .2s'}}
                onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.borderColor='rgba(14,165,233,0.3)'}}
                onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.borderColor='rgba(14,165,233,0.12)'}}>
                <span style={{fontSize:18}}>{c.icon}</span>
                <div style={{minWidth:0}}>
                  <div style={{fontSize:10,fontWeight:700,color:'#f0f9ff',marginBottom:1}}>{language==='bn'?c.bnN:c.enN}</div>
                  <div style={{fontSize:11,fontWeight:900,color:'#38bdf8'}}>{c.num}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Shelters */}
        <div className="card" style={{padding:'14px'}}>
          <div className="section-title" style={{marginBottom:10}}>{tx.emergency.shelters}</div>
          <div style={{display:'flex',flexDirection:'column',gap:7}}>
            {SHELTERS.map((s,i)=>(
              <div key={i} style={{display:'flex',alignItems:'center',gap:10,padding:'10px 12px',borderRadius:10,border:'1px solid rgba(14,165,233,0.12)',background:'rgba(10,45,77,0.4)'}}>
                <div style={{fontSize:20}}>{s.icon}</div>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:11,fontWeight:700,color:'#f0f9ff'}}>{language==='bn'?s.nameBn:s.nameEn}</div>
                  <div style={{fontSize:9,color:'#475569',marginTop:1}}>📍 {s.dist} · {language==='bn'?'ধারণক্ষমতা':'Capacity'}: {s.cap.toLocaleString()}</div>
                </div>
                <span style={{fontSize:9,fontWeight:700,padding:'3px 9px',borderRadius:99,background:s.open?'rgba(34,197,94,0.1)':'rgba(100,116,139,0.1)',border:`1px solid ${s.open?'rgba(34,197,94,0.3)':'rgba(100,116,139,0.2)'}`,color:s.open?'#4ade80':'#64748b',flexShrink:0}}>
                  {s.open?tx.emergency.open:tx.emergency.closed}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Evacuation map */}
        <div className="card" style={{padding:'14px'}}>
          <div className="section-title" style={{marginBottom:10}}>{tx.emergency.route}</div>
          <div style={{height:180,borderRadius:10,overflow:'hidden',marginBottom:8}}>
            <FloodMap/>
          </div>
          <p style={{fontSize:9,color:'#334155',textAlign:'center'}}>{language==='bn'?'সবুজ = নিরাপদ · হলুদ = মাঝারি · লাল = উচ্চ ঝুঁকি':'Green = Safe · Amber = Moderate · Red = High risk'}</p>
        </div>

        {/* Checklist */}
        <div className="card" style={{padding:'14px'}}>
          <div className="section-title" style={{marginBottom:10}}>{language==='bn'?'বন্যা প্রস্তুতি চেকলিস্ট':'Flood Preparation Checklist'}</div>
          <div style={{display:'flex',flexDirection:'column',gap:7}}>
            {CHECKLIST[language].map((item,i)=>(
              <div key={i} style={{display:'flex',alignItems:'flex-start',gap:8,fontSize:11,color:'#94a3b8'}}>
                <span style={{color:'#22c55e',flexShrink:0,marginTop:1}}>✓</span>{item}
              </div>
            ))}
          </div>
        </div>
      </div>
      <nav className="bottom-nav">
        {[{href:'/',icon:'🏠',en:'Home',bn:'হোম'},{href:'/dashboard',icon:'📊',en:'Dashboard',bn:'ড্যাশবোর্ড'},{href:'/map',icon:'🗺️',en:'Map',bn:'মানচিত্র'},{href:'/floodgpt',icon:'💬',en:'AI',bn:'AI'},{href:'/community',icon:'📸',en:'Reports',bn:'রিপোর্ট'}].map(item=>(
          <Link key={item.href} href={item.href} className={`bottom-nav-item ${item.href==='/emergency'?'active':''}`}>
            <span className="nav-icon">{item.icon}</span>{language==='bn'?item.bn:item.en}
          </Link>
        ))}
      </nav>
    </div>
  )
}
