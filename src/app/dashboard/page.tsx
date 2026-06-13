'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/store/hydronova'
import { tr } from '@/lib/i18n/translations'
import Link from 'next/link'
import dynamic from 'next/dynamic'

const FloodMap = dynamic(() => import('@/components/map/FloodMap'), { ssr:false, loading:()=><div style={{height:240,borderRadius:12,background:'rgba(3,21,37,0.85)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,color:'#0ea5e9'}} className="pulse">Loading map…</div> })

const RISK_COLOR = (s:number) => s>=80?'#ef4444':s>=60?'#f59e0b':'#22c55e'
const RISK_LABEL = (s:number, tx:any) => s>=80?tx.risk.severe:s>=60?tx.risk.high:s>=40?tx.risk.moderate:tx.risk.low

function NavTop() {
  const { language, mode, setLanguage, setMode } = useStore()
  const tx = tr(language)
  return (
    <nav className="nav">
      <div style={{display:'flex',alignItems:'center',gap:10}}>
        <Link href="/" style={{display:'flex',alignItems:'center',gap:8,textDecoration:'none'}}>
          <div style={{width:28,height:28,borderRadius:7,background:'linear-gradient(135deg,#0284c7,#0ea5e9)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,color:'white',fontSize:13}}>H</div>
          <span className="text-river" style={{fontWeight:900,fontSize:14}}>HYDRONOVA</span>
        </Link>
        <span style={{color:'#334155',fontSize:13}}>/</span>
        <span style={{fontSize:12,color:'#64748b'}}>{tx.nav.dashboard}</span>
      </div>
      <div style={{display:'flex',alignItems:'center',gap:8}}>
        <div style={{display:'flex',borderRadius:7,overflow:'hidden',border:'1px solid rgba(14,165,233,0.25)',background:'rgba(10,45,77,0.8)'}}>
          {(['bn','en'] as const).map(l=><button key={l} onClick={()=>setLanguage(l)} style={{padding:'4px 9px',fontSize:10,fontWeight:700,border:'none',cursor:'pointer',fontFamily:'inherit',background:language===l?'#0ea5e9':'transparent',color:language===l?'white':'#64748b'}}>{l==='bn'?'বাং':'EN'}</button>)}
        </div>
        <div style={{display:'flex',borderRadius:7,overflow:'hidden',border:'1px solid rgba(14,165,233,0.25)',background:'rgba(10,45,77,0.8)'}}>
          {(['citizen','expert'] as const).map(m=><button key={m} onClick={()=>setMode(m)} style={{padding:'4px 9px',fontSize:10,fontWeight:700,border:'none',cursor:'pointer',fontFamily:'inherit',background:mode===m?'rgba(14,165,233,0.2)':'transparent',color:mode===m?'#38bdf8':'#64748b'}}>{tx.mode[m]}</button>)}
        </div>
      </div>
    </nav>
  )
}

function Card({ children, title, badge, badgeClass='badge-ai', full=false, glow=false }: any) {
  return (
    <div className={`card ${glow?'glow-card':''}`} style={{padding:16,gridColumn:full?'1/-1':'auto'}}>
      {(title||badge)&&<div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:12}}>
        {title&&<div className="section-title">{title}</div>}
        {badge&&<span className={`badge ${badgeClass}`}>{badge}</span>}
      </div>}
      {children}
    </div>
  )
}

export default function DashboardPage() {
  const { language, mode } = useStore()
  const tx = tr(language)
  const [risk, setRisk] = useState(68)
  const [active, setActive] = useState('1h')

  useEffect(() => {
    const iv = setInterval(() => setRisk(r => Math.max(20, Math.min(95, r+(Math.random()-.45)*2.5))), 5000)
    return () => clearInterval(iv)
  }, [])

  const rc = RISK_COLOR(risk)
  const circ = 2*Math.PI*52
  const preds = [
    { k:'30m', t:tx.pred.w30m, l:tx.risk.low, c:'#22c55e', conf:97 },
    { k:'1h',  t:tx.pred.w1h,  l:tx.risk.moderate, c:'#f59e0b', conf:91 },
    { k:'6h',  t:tx.pred.w6h,  l:tx.risk.high, c:'#ef4444', conf:84 },
    { k:'24h', t:tx.pred.w24h, l:language==='bn'?'তীব্র':'Severe', c:'#dc2626', conf:72 },
  ]
  const factors = [
    { l:language==='bn'?'বৃষ্টির তীব্রতা':'Rainfall', v:78, c:'#f59e0b' },
    { l:language==='bn'?'মাটির আর্দ্রতা':'Soil saturation', v:65, c:'#f59e0b' },
    { l:language==='bn'?'নদীর পানি স্তর':'River level', v:82, c:'#ef4444' },
    { l:language==='bn'?'উজানের প্রবাহ':'Upstream flow', v:55, c:'#22c55e' },
  ]
  const community = [
    { icon:'🌊', loc:language==='bn'?'সিলেট — জৈন্তাপুর':'Sylhet — Jaintapur', msg:language==='bn'?'বাজারের রাস্তা ডুবে গেছে। হাঁটু পানি।':'Road to market flooded. Knee-high water.', time:language==='bn'?'১৪ মিনিট':'14 min', ok:true },
    { icon:'📸', loc:language==='bn'?'নেত্রকোণা — খালিয়াজুরি':'Netrokona — Khaliajuri', msg:language==='bn'?'সেতু তলিয়ে গেছে।':'Bridge submerged.', time:language==='bn'?'৩৮ মিনিট':'38 min', ok:false },
    { icon:'🆘', loc:language==='bn'?'সুনামগঞ্জ — তাহিরপুর':'Sunamganj — Tahirpur', msg:language==='bn'?'৪ পরিবার আটকা পড়েছে।':'4 families stranded.', time:language==='bn'?'১ ঘণ্টা':'1 hr', ok:true },
  ]
  const family = [
    { init:'রা', initE:'Ra', name:language==='bn'?'রফিক (ঢাকা)':'Rafiq (Dhaka)', status:'safe' },
    { init:'মা', initE:'Ma', name:language==='bn'?'মামা (সিলেট)':'Mama (Sylhet)', status:'warning' },
    { init:'দা', initE:'Da', name:language==='bn'?'দাদা (নেত্রকোণা)':'Dada (Netrokona)', status:'danger' },
    { init:'আ', initE:'Ap', name:language==='bn'?'আপা (ঢাকা)':'Apa (Dhaka)', status:'safe' },
  ]
  const sc: Record<string,string> = { safe:'#22c55e', warning:'#f59e0b', danger:'#ef4444' }

  return (
    <div style={{minHeight:'100dvh',background:'#020d1a'}}>
      <NavTop/>
      <div style={{padding:'14px 16px',maxWidth:1100,margin:'0 auto'}}>
        <div className="grid-main">

          {/* AI Risk */}
          <Card title={language==='bn'?'AI ঝুঁকি ইঞ্জিন':'AI Risk Engine'} badge={RISK_LABEL(risk,tx)} badgeClass="badge-warn" glow>
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:12}}>
              <div style={{position:'relative',width:120,height:120}}>
                <svg style={{position:'absolute',inset:0}} viewBox="0 0 116 116">
                  <circle cx="58" cy="58" r="52" fill="none" stroke="rgba(14,165,233,0.08)" strokeWidth="10"/>
                  <circle cx="58" cy="58" r="52" fill="none" stroke={rc} strokeWidth="10" strokeLinecap="round"
                    strokeDasharray={`${(risk/100)*circ} ${circ}`}
                    style={{transform:'rotate(-90deg)',transformOrigin:'58px 58px',transition:'stroke-dasharray 1s ease',filter:`drop-shadow(0 0 6px ${rc})`}}/>
                </svg>
                <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
                  <span style={{fontSize:28,fontWeight:900,color:rc,lineHeight:1}}>{Math.round(risk)}</span>
                  <span style={{fontSize:8,color:'#475569',letterSpacing:.5,marginTop:2}}>{tx.risk.score}</span>
                </div>
              </div>
              <div style={{width:'100%',display:'flex',flexDirection:'column',gap:7}}>
                {factors.map((f,i)=>(
                  <div key={i} style={{display:'flex',alignItems:'center',gap:8}}>
                    <span style={{fontSize:10,color:'#94a3b8',width:100,flexShrink:0}}>{f.l}</span>
                    <div style={{flex:1,height:4,borderRadius:2,background:'rgba(14,165,233,0.08)'}}>
                      <motion.div style={{height:'100%',borderRadius:2,background:f.c}} initial={{width:0}} animate={{width:`${f.v}%`}} transition={{duration:.8,delay:.3}}/>
                    </div>
                    <span style={{fontSize:9,fontWeight:700,color:f.c,width:28,textAlign:'right'}}>{f.v}%</span>
                  </div>
                ))}
              </div>
              <div className="ai-box" style={{width:'100%',marginTop:4}}>
                {language==='bn'
                  ?`ব্রহ্মপুত্র নদী ৮.২ মিটারে — বিপদসীমার কাছাকাছি। ৬ ঘণ্টায় ৭৮মিমি বৃষ্টি। নির্ভরযোগ্যতা: ৯১%`
                  :`Brahmaputra at 8.2m — near 8.5m danger level. 78mm rainfall in 6hr. Confidence: 91%`}
              </div>
            </div>
          </Card>

          {/* Prediction */}
          <Card title={tx.pred.title} badge="AI" badgeClass="badge-ai">
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:6,marginBottom:10}}>
              {preds.map(p=>(
                <button key={p.k} onClick={()=>setActive(p.k)} style={{padding:'10px',borderRadius:10,border:`1px solid ${active===p.k?p.c+'50':'rgba(14,165,233,0.12)'}`,background:active===p.k?`${p.c}10`:'rgba(10,45,77,0.4)',cursor:'pointer',textAlign:'left',transition:'all .2s'}}>
                  <div style={{fontSize:10,fontWeight:700,color:'#38bdf8',marginBottom:4}}>{p.t}</div>
                  <div style={{fontSize:16,fontWeight:900,color:p.c,marginBottom:2}}>{p.l}</div>
                  <div style={{fontSize:9,color:'#475569'}}>{tx.pred.conf}: {p.conf}%</div>
                </button>
              ))}
            </div>
            <div className="ai-box">
              {language==='bn'
                ?'৪০ বছরের বন্যার তথ্যে প্রশিক্ষিত AI মডেল। ২৮টি আবহাওয়া স্টেশন, ৪টি স্যাটেলাইট ফিড।'
                :'Model trained on 40yr Bangladesh flood data. 28 weather stations, 4 satellite feeds, 2,400 IoT sensors.'}
            </div>
          </Card>

          {/* Digital Twin */}
          <Card title={language==='bn'?'ডিজিটাল টুইন':'Digital Twin'} badge={language==='bn'?'সরাসরি':'LIVE'} badgeClass="badge-live">
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:6,marginBottom:10}}>
              {[
                [language==='bn'?'৮.২ মি':'8.2m',language==='bn'?'পানি স্তর':'Water Level','Brahmaputra'],
                [language==='bn'?'৩.৪':'3.4',language==='bn'?'মি/সে':'m/s',language==='bn'?'↑ বাড়ছে':'↑ Rising'],
                [language==='bn'?'৭৮মিমি':'78mm',language==='bn'?'বৃষ্টি':'Rain 6hr','Sylhet'],
              ].map(([v,u,l],i)=>(
                <div key={i} style={{background:'rgba(10,45,77,0.4)',borderRadius:10,padding:'9px',textAlign:'center',border:'1px solid rgba(14,165,233,0.12)'}}>
                  <div style={{fontSize:16,fontWeight:900,color:'#38bdf8'}}>{v}</div>
                  <div style={{fontSize:8,color:'#475569'}}>{u}</div>
                  <div style={{fontSize:9,color:'#64748b',marginTop:2}}>{l}</div>
                </div>
              ))}
            </div>
            <div style={{fontSize:9,color:'#475569',marginBottom:5}}>{language==='bn'?'সেন্সর নেটওয়ার্ক':'Sensor Network'}</div>
            <div style={{display:'flex',gap:3}}>
              {Array.from({length:12},(_,i)=>(
                <div key={i} style={{flex:1,height:4,borderRadius:2,background:i===6?'#ef4444':i===3?'#f59e0b':'#22c55e'}}/>
              ))}
            </div>
            <div style={{fontSize:9,color:'#475569',marginTop:4}}>{language==='bn'?'১০/১২ সেন্সর চালু':'10/12 sensors online'}</div>
          </Card>

          {/* Map */}
          <Card title={tx.map.title} badge={language==='bn'?'সরাসরি':'LIVE'} badgeClass="badge-live" full>
            <div style={{height:240,borderRadius:12,overflow:'hidden',marginBottom:10}}>
              <FloodMap/>
            </div>
            <div style={{display:'flex',gap:8,flexWrap:'wrap',alignItems:'center'}}>
              <Link href="/map" className="btn-outline" style={{fontSize:11,minHeight:36,padding:'0 14px',textDecoration:'none'}}>{tx.map.open}</Link>
              {[[tx.map.high,'rgba(239,68,68,0.1)','rgba(239,68,68,0.3)','#fca5a5'],[tx.map.moderate,'rgba(245,158,11,0.1)','rgba(245,158,11,0.3)','#fcd34d'],[tx.map.safe,'rgba(34,197,94,0.1)','rgba(34,197,94,0.3)','#86efac']].map(([l,bg,bc,c])=>(
                <span key={l as string} style={{padding:'3px 10px',borderRadius:99,fontSize:9,fontWeight:700,background:bg as string,border:`1px solid ${bc}`,color:c as string}}>{l}</span>
              ))}
            </div>
          </Card>

          {/* Community */}
          <Card title={tx.community.title} badge={language==='bn'?'সরাসরি':'LIVE'} badgeClass="badge-live">
            <div style={{display:'flex',flexDirection:'column',gap:6}}>
              {community.map((r,i)=>(
                <div key={i} style={{display:'flex',gap:8,padding:'9px',borderRadius:10,border:'1px solid rgba(14,165,233,0.12)',background:'rgba(10,45,77,0.4)',alignItems:'flex-start'}}>
                  <div style={{width:30,height:30,borderRadius:8,background:r.icon==='🆘'?'rgba(239,68,68,0.15)':'rgba(14,165,233,0.12)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:14,flexShrink:0}}>{r.icon}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <p style={{fontSize:10,fontWeight:700,color:'#f0f9ff',marginBottom:2}}>{r.loc}</p>
                    <p style={{fontSize:10,color:'#94a3b8',lineHeight:1.4}}>{r.msg}</p>
                    <p style={{fontSize:9,color:'#475569',marginTop:2}}>🕐 {r.time}</p>
                  </div>
                  <span style={{fontSize:9,fontWeight:700,flexShrink:0,color:r.ok?'#4ade80':'#fbbf24'}}>{r.ok?tx.community.verified:tx.community.pending}</span>
                </div>
              ))}
            </div>
            <Link href="/community" style={{display:'block',textAlign:'center',marginTop:10,fontSize:10,fontWeight:700,color:'#0ea5e9',textDecoration:'none'}}>{language==='bn'?'সব রিপোর্ট →':'All reports →'}</Link>
          </Card>

          {/* Family */}
          <Card title={tx.family.title} badge="4" badgeClass="badge-ai">
            <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:8,marginBottom:12}}>
              {family.map((m,i)=>(
                <div key={i} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:4}}>
                  <div style={{position:'relative',width:40,height:40,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:13,border:`2px solid ${sc[m.status]}`,background:`${sc[m.status]}12`,color:sc[m.status]}}>
                    {language==='bn'?m.init:m.initE}
                    <div style={{position:'absolute',bottom:0,right:0,width:10,height:10,borderRadius:'50%',background:sc[m.status],border:'2px solid #031525'}}/>
                  </div>
                  <div style={{fontSize:9,color:'#64748b',textAlign:'center',lineHeight:1.3}}>{m.name}</div>
                </div>
              ))}
            </div>
            <div style={{padding:'10px 12px',borderRadius:10,background:'rgba(239,68,68,0.06)',border:'1px solid rgba(239,68,68,0.2)',fontSize:10,color:'#94a3b8'}}>
              <strong style={{color:'#f87171'}}>⚠️ {language==='bn'?'দাদা (নেত্রকোণা)':'Dada (Netrokona)'}</strong> — {language==='bn'?'উচ্চ ঝুঁকি এলাকায়।':'In HIGH RISK zone.'}
            </div>
            <div style={{display:'flex',gap:8,marginTop:10}}>
              <Link href="/family" className="btn-outline" style={{flex:1,fontSize:11,minHeight:36,padding:'0 8px',textDecoration:'none',justifyContent:'center',display:'flex',alignItems:'center'}}>{language==='bn'?'পরিবার →':'Manage →'}</Link>
              <button className="btn-danger" style={{flex:1,fontSize:11,minHeight:36,padding:'0 8px'}}>{tx.family.alert}</button>
            </div>
          </Card>

          {/* Emergency */}
          <Card title={tx.emergency.title} badge={language==='bn'?'সক্রিয়':'ACTIVE'} badgeClass="badge-danger">
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:8}}>
              {[
                {icon:'🚨',l:tx.emergency.sos,d:language==='bn'?'বিপদ সংকেত':'Distress signal',href:'/emergency'},
                {icon:'🗺️',l:tx.emergency.route,d:language==='bn'?'নিকটতম পথ':'Nearest route',href:'/emergency'},
                {icon:'🏫',l:tx.emergency.shelters,d:language==='bn'?'স্কুল ও কেন্দ্র':'Schools & centers',href:'/emergency'},
                {icon:'📞',l:tx.emergency.contacts,d:'NDRRMC · Fire · Army',href:'/emergency'},
              ].map((e,i)=>(
                <Link key={i} href={e.href} style={{textDecoration:'none',padding:'10px',borderRadius:10,border:'1px solid rgba(14,165,233,0.12)',background:'rgba(10,45,77,0.4)',cursor:'pointer',display:'block',transition:'all .2s'}}
                  onMouseEnter={ev=>{(ev.currentTarget as HTMLElement).style.borderColor='rgba(14,165,233,0.3)'}}
                  onMouseLeave={ev=>{(ev.currentTarget as HTMLElement).style.borderColor='rgba(14,165,233,0.12)'}}>
                  <div style={{fontSize:20,marginBottom:5}}>{e.icon}</div>
                  <div style={{fontSize:10,fontWeight:700,color:'#f0f9ff',marginBottom:2}}>{e.l}</div>
                  <div style={{fontSize:9,color:'#475569'}}>{e.d}</div>
                </Link>
              ))}
            </div>
          </Card>

          {/* FloodGPT quick */}
          <Card title="FloodGPT" badge="AI" badgeClass="badge-ai">
            <div style={{padding:'10px 12px',borderRadius:10,border:'1px solid rgba(14,165,233,0.12)',background:'rgba(10,45,77,0.4)',marginBottom:10}}>
              <div style={{display:'flex',gap:8,alignItems:'flex-start'}}>
                <div style={{width:24,height:24,borderRadius:'50%',background:'rgba(14,165,233,0.15)',border:'1px solid rgba(14,165,233,0.3)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:9,fontWeight:700,color:'#38bdf8',flexShrink:0}}>H</div>
                <p style={{fontSize:11,color:'#94a3b8',lineHeight:1.55}}>
                  {language==='bn'?'আমি FloodGPT। বন্যার ঝুঁকি, আশ্রয় বা নিরাপদ পথ সম্পর্কে জিজ্ঞেস করুন।':"I'm FloodGPT. Ask about flood risk, shelters, or evacuation."}
                </p>
              </div>
            </div>
            <Link href="/floodgpt" style={{textDecoration:'none',display:'flex',alignItems:'center',gap:8,padding:'10px 12px',borderRadius:10,border:'1px solid rgba(14,165,233,0.18)',background:'rgba(10,45,77,0.4)',fontSize:11,color:'#475569',transition:'all .2s'}}
              onMouseEnter={ev=>{(ev.currentTarget as HTMLElement).style.borderColor='rgba(14,165,233,0.35)'}}
              onMouseLeave={ev=>{(ev.currentTarget as HTMLElement).style.borderColor='rgba(14,165,233,0.18)'}}>
              <span style={{flex:1}}>{language==='bn'?'প্রশ্ন করুন...':'Ask a question...'}</span>
              <span style={{color:'#0ea5e9'}}>→</span>
            </Link>
          </Card>

        </div>
      </div>
      {/* Mobile nav */}
      <nav className="bottom-nav">
        {[{href:'/',icon:'🏠',en:'Home',bn:'হোম'},{href:'/map',icon:'🗺️',en:'Map',bn:'মানচিত্র'},{href:'/floodgpt',icon:'💬',en:'AI',bn:'AI'},{href:'/community',icon:'📸',en:'Reports',bn:'রিপোর্ট'},{href:'/emergency',icon:'🚨',en:'SOS',bn:'SOS'}].map(item=>(
          <Link key={item.href} href={item.href} className="bottom-nav-item">
            <span className="nav-icon">{item.icon}</span>
            {language==='bn'?item.bn:item.en}
          </Link>
        ))}
      </nav>
    </div>
  )
}
