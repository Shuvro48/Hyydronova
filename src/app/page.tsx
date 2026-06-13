'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store/hydronova'
import { tr } from '@/lib/i18n/translations'
import Link from 'next/link'

function Particles() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current!; const ctx = c.getContext('2d')!
    let raf: number
    const pts: any[] = []
    const resize = () => { c.width = window.innerWidth; c.height = window.innerHeight }
    resize(); window.addEventListener('resize', resize)
    const mk = () => ({ x: Math.random()*c.width, y: Math.random()*c.height+c.height,
      vx: (Math.random()-.5)*.4, vy: -(Math.random()*.7+.2),
      r: Math.random()*1.8+.3, a: Math.random()*.45+.08, life: 0, max: Math.random()*280+120 })
    for (let i=0;i<100;i++) { const p=mk(); p.y=Math.random()*c.height; pts.push(p) }
    const draw = () => {
      ctx.clearRect(0,0,c.width,c.height)
      pts.forEach((p,i) => {
        p.x+=p.vx; p.y+=p.vy; p.life++
        const a = p.a*(1-Math.pow(p.life/p.max,2))
        ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2)
        ctx.fillStyle=`rgba(14,165,233,${a})`; ctx.fill()
        if(p.life>=p.max||p.y<-10) pts[i]=mk()
      }); raf=requestAnimationFrame(draw)
    }; draw()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize',resize) }
  },[])
  return <canvas ref={ref} style={{position:'fixed',inset:0,pointerEvents:'none',zIndex:0}}/>
}

function NavBar() {
  const { language, mode, setLanguage, setMode } = useStore()
  const tx = tr(language)
  const [open, setOpen] = useState(false)
  const links = [
    {href:'/',icon:'🏠',l:'Home',lb:'হোম'},
    {href:'/dashboard',icon:'📊',l:'Dashboard',lb:'ড্যাশবোর্ড'},
    {href:'/map',icon:'🗺️',l:'Map',lb:'মানচিত্র'},
    {href:'/floodgpt',icon:'💬',l:'FloodGPT',lb:'FloodGPT'},
    {href:'/community',icon:'📸',l:'Community',lb:'সম্প্রদায়'},
    {href:'/family',icon:'👨‍👩‍👧',l:'Family',lb:'পরিবার'},
    {href:'/emergency',icon:'🚨',l:'Emergency',lb:'জরুরি'},
  ]
  const lBtn: React.CSSProperties = {padding:'5px 10px',fontSize:10,fontWeight:700,border:'none',cursor:'pointer',fontFamily:'inherit',transition:'all .2s'}
  return (
    <>
    <nav className="nav">
      <Link href="/" style={{display:'flex',alignItems:'center',gap:10,textDecoration:'none'}}>
        <div style={{width:32,height:32,borderRadius:8,background:'linear-gradient(135deg,#0284c7,#0ea5e9)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,color:'white',fontSize:15,boxShadow:'0 0 16px rgba(14,165,233,0.4)'}}>H</div>
        <span className="text-river" style={{fontWeight:900,fontSize:15,letterSpacing:.5}}>HYDRONOVA</span>
      </Link>
      <div style={{display:'flex',alignItems:'center',gap:8}}>
        <div style={{display:'flex',borderRadius:8,overflow:'hidden',border:'1px solid rgba(14,165,233,0.25)',background:'rgba(10,45,77,0.8)'}}>
          {(['bn','en'] as const).map(l=><button key={l} onClick={()=>setLanguage(l)} style={{...lBtn,background:language===l?'#0ea5e9':'transparent',color:language===l?'white':'#64748b'}}>{l==='bn'?'বাং':'EN'}</button>)}
        </div>
        <div style={{display:'flex',borderRadius:8,overflow:'hidden',border:'1px solid rgba(14,165,233,0.25)',background:'rgba(10,45,77,0.8)'}}>
          {(['citizen','expert'] as const).map(m=><button key={m} onClick={()=>setMode(m)} style={{...lBtn,background:mode===m?'rgba(14,165,233,0.2)':'transparent',color:mode===m?'#38bdf8':'#64748b'}}>{tx.mode[m]}</button>)}
        </div>
        <Link href="/auth" style={{padding:'5px 12px',borderRadius:8,border:'1px solid rgba(14,165,233,0.25)',color:'#38bdf8',fontSize:10,fontWeight:700,textDecoration:'none',minHeight:36,display:'flex',alignItems:'center',gap:4}}>👤 {tx.nav.signin}</Link>
        <button onClick={()=>setOpen(true)} style={{width:36,height:36,borderRadius:8,border:'1px solid rgba(14,165,233,0.2)',background:'rgba(10,45,77,0.5)',color:'#94a3b8',cursor:'pointer',fontSize:16,flexShrink:0}}>☰</button>
      </div>
    </nav>
    <AnimatePresence>
    {open&&(
      <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{position:'fixed',inset:0,zIndex:50,background:'rgba(0,0,0,0.65)',backdropFilter:'blur(4px)'}} onClick={()=>setOpen(false)}>
        <motion.div initial={{x:'100%'}} animate={{x:0}} exit={{x:'100%'}} transition={{type:'spring',damping:28,stiffness:280}} style={{position:'fixed',right:0,top:0,bottom:0,width:260,background:'#031525',borderLeft:'1px solid rgba(14,165,233,0.15)',padding:'16px 12px',paddingTop:'calc(16px + env(safe-area-inset-top,0px))',paddingBottom:'calc(16px + env(safe-area-inset-bottom,0px))',display:'flex',flexDirection:'column',gap:4}} onClick={e=>e.stopPropagation()}>
          <button onClick={()=>setOpen(false)} style={{alignSelf:'flex-end',background:'none',border:'none',color:'#64748b',fontSize:20,cursor:'pointer',marginBottom:8}}>✕</button>
          {links.map(item=>(
            <Link key={item.href} href={item.href} onClick={()=>setOpen(false)} style={{display:'flex',alignItems:'center',gap:10,padding:'10px 14px',borderRadius:10,fontSize:13,fontWeight:500,color:'#64748b',textDecoration:'none'}}>
              <span style={{fontSize:16}}>{item.icon}</span>{language==='bn'?item.lb:item.l}
            </Link>
          ))}
          <div style={{marginTop:'auto',paddingTop:16,borderTop:'1px solid rgba(14,165,233,0.1)'}}>
            <Link href="/auth" onClick={()=>setOpen(false)} style={{display:'flex',alignItems:'center',justifyContent:'center',padding:'12px',borderRadius:10,background:'linear-gradient(135deg,#0284c7,#0ea5e9)',color:'white',fontWeight:700,fontSize:13,textDecoration:'none'}}>
              👤 {language==='bn'?'প্রবেশ / নিবন্ধন':'Sign in / Sign up'}
            </Link>
          </div>
        </motion.div>
      </motion.div>
    )}
    </AnimatePresence>
    </>
  )
}

const MobileNav = () => {
  const { language } = useStore()
  const items = [
    {href:'/dashboard',icon:'📊',en:'Dashboard',bn:'ড্যাশবোর্ড'},
    {href:'/map',icon:'🗺️',en:'Map',bn:'মানচিত্র'},
    {href:'/floodgpt',icon:'💬',en:'AI',bn:'AI'},
    {href:'/community',icon:'📸',en:'Reports',bn:'রিপোর্ট'},
    {href:'/emergency',icon:'🚨',en:'SOS',bn:'SOS'},
  ]
  return (
    <nav className="bottom-nav">
      {items.map(item=>(
        <Link key={item.href} href={item.href} className="bottom-nav-item">
          <span className="nav-icon">{item.icon}</span>
          {language==='bn'?item.bn:item.en}
        </Link>
      ))}
    </nav>
  )
}

export default function Home() {
  const { language } = useStore()
  const tx = tr(language)
  const [risk, setRisk] = useState(68)
  useEffect(() => {
    const iv = setInterval(() => setRisk(r => Math.max(20, Math.min(95, r+(Math.random()-.45)*2.5))), 4000)
    return () => clearInterval(iv)
  }, [])
  const riskColor = risk>=80?'#ef4444':risk>=60?'#f59e0b':'#22c55e'
  const riskLabel = risk>=80?tx.risk.high:risk>=60?tx.risk.moderate:tx.risk.low
  const circ = 2*Math.PI*52

  const features = [
    {icon:'🧠',href:'/dashboard',en:'AI Risk Engine',bn:'AI ঝুঁকি ইঞ্জিন',den:'Real-time 93% accuracy flood risk score with explainable AI and trend analysis.',dbn:'৯৩% নির্ভুলতায় বন্যার ঝুঁকি স্কোর এবং AI বিশ্লেষণ।'},
    {icon:'🗺️',href:'/map',en:'Hyperlocal Maps',bn:'হাইপারলোকাল মানচিত্র',den:'Search any village, school or house. 10m resolution flood mapping.',dbn:'যেকোনো গ্রাম, স্কুল বা বাড়ি খুঁজুন। ১০ মিটার রেজোলিউশনে মানচিত্র।'},
    {icon:'💬',href:'/floodgpt',en:'FloodGPT',bn:'FloodGPT',den:'Bilingual AI assistant in Bangla and English — real flood guidance.',dbn:'দ্বিভাষিক AI সহকারী বাংলা ও ইংরেজিতে — বন্যার ঝুঁকি ও নিরাপত্তা।'},
    {icon:'👨‍👩‍👧',href:'/family',en:'Family Safety Circles',bn:'পারিবারিক নিরাপত্তা চক্র',den:'Track family members across Bangladesh. Instant alerts for danger zones.',dbn:'পরিবারের সদস্যদের ট্র্যাক করুন। বিপদ এলাকায় তাৎক্ষণিক সতর্কতা।'},
    {icon:'📸',href:'/community',en:'Community Reports',bn:'সম্প্রদায় রিপোর্ট',den:'Photo-verified flood reports from citizens with satellite confirmation.',dbn:'নাগরিকদের ছবি-যাচাই করা বন্যার রিপোর্ট।'},
    {icon:'🚨',href:'/emergency',en:'Emergency SOS',bn:'জরুরি SOS',den:'One-tap SOS, evacuation routes, shelters and direct emergency contacts.',dbn:'এক স্পর্শে SOS, নিরাপদ পথ, আশ্রয় ও জরুরি যোগাযোগ।'},
  ]

  const cs: React.CSSProperties = {textDecoration:'none',display:'block'}
  const cardHover = (e: any, on: boolean) => {
    e.currentTarget.style.borderColor = on?'rgba(14,165,233,0.3)':'rgba(14,165,233,0.13)'
    e.currentTarget.style.transform = on?'translateY(-3px)':'none'
  }

  return (
    <div style={{minHeight:'100dvh',background:'#020d1a',position:'relative'}}>
      <Particles/>
      {/* River SVG background */}
      <div style={{position:'fixed',inset:0,pointerEvents:'none',zIndex:0,opacity:.14}}>
        <svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs><filter id="gf"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
          {['M0 450 Q300 380 600 480 Q900 580 1200 440 Q1440 420 1440 420','M0 200 Q400 260 700 180 Q1000 100 1440 240','M0 700 Q350 640 650 720 Q950 800 1440 680'].map((d,i)=>(
            <path key={i} d={d} fill="none" stroke="#0ea5e9" strokeWidth={i===0?2.5:1.5} filter="url(#gf)" strokeDasharray="8 4" style={{animation:`river ${4+i*1.2}s linear infinite`}}/>
          ))}
        </svg>
        <style>{`@keyframes river{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}`}</style>
      </div>

      <div style={{position:'relative',zIndex:1}}>
        <NavBar/>

        {/* Alert */}
        <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} transition={{delay:.1}}
          style={{margin:'12px 16px',padding:'12px 14px',borderRadius:14,border:'1px solid rgba(245,158,11,0.3)',background:'rgba(245,158,11,0.07)',display:'flex',alignItems:'center',gap:10}}>
          <div style={{width:32,height:32,borderRadius:8,background:'rgba(245,158,11,0.15)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,flexShrink:0}}>⚠️</div>
          <div>
            <p style={{fontSize:11,fontWeight:700,color:'#fbbf24',marginBottom:2}}>{tx.alerts.moderate}</p>
            <p style={{fontSize:10,color:'#94a3b8',lineHeight:1.4}}>{tx.alerts.moderateMsg}</p>
          </div>
        </motion.div>

        {/* Hero */}
        <div style={{padding:'28px 20px 20px',textAlign:'center'}}>
          <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} transition={{delay:.15}}
            style={{display:'inline-flex',alignItems:'center',gap:6,borderRadius:99,padding:'4px 14px',marginBottom:20,fontSize:10,fontWeight:700,border:'1px solid rgba(14,165,233,0.25)',background:'rgba(14,165,233,0.08)',color:'#38bdf8'}}>
            <span className="pulse" style={{width:6,height:6,borderRadius:'50%',background:'#22c55e',display:'inline-block'}}/>
            {language==='bn'?'🛰 স্যাটেলাইট পর্যবেক্ষণ সক্রিয়':'🛰 Live Satellite Monitoring Active'}
          </motion.div>

          <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:.2}}
            style={{fontSize:'clamp(26px,6vw,62px)',fontWeight:900,letterSpacing:'-2px',lineHeight:1.1,marginBottom:12}}>
            {language==='bn'
              ? <><span className="text-river">বাংলাদেশের জাতীয়</span><br/><span style={{color:'#f0f9ff'}}>বন্যা বুদ্ধিমত্তা প্ল্যাটফর্ম</span></>
              : <><span className="text-river">Bangladesh's National</span><br/><span style={{color:'#f0f9ff'}}>Flood Intelligence OS</span></>}
          </motion.h1>

          <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.28}}
            style={{fontSize:14,color:'#94a3b8',maxWidth:480,margin:'0 auto 8px',lineHeight:1.65}}>
            {language==='bn'
              ?'কৃষক থেকে জলবায়ু বিজ্ঞানী — সবার জন্য AI চালিত বন্যা পূর্বাভাস, হাইপারলোকাল ঝুঁকি মানচিত্র এবং পারিবারিক সুরক্ষা।'
              :'AI-powered flood prediction, hyperlocal risk mapping and community resilience — for every Bangladeshi, from farmer to climate scientist.'}
          </motion.p>
          <p style={{fontSize:10,color:'#334155',marginBottom:28}}>{tx.founder} · NASA · Sentinel · Open-Meteo · BWDB</p>

          {/* Risk + CTAs */}
          <div style={{display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'center',gap:24,marginBottom:32}}>
            <motion.div initial={{scale:0}} animate={{scale:1}} transition={{delay:.3,type:'spring'}} style={{position:'relative',width:128,height:128}}>
              <svg style={{position:'absolute',inset:0}} viewBox="0 0 116 116">
                <circle cx="58" cy="58" r="52" fill="none" stroke="rgba(14,165,233,0.08)" strokeWidth="10"/>
                <circle cx="58" cy="58" r="52" fill="none" stroke={riskColor} strokeWidth="10"
                  strokeLinecap="round" strokeDasharray={`${(risk/100)*circ} ${circ}`}
                  style={{transform:'rotate(-90deg)',transformOrigin:'58px 58px',transition:'stroke-dasharray 1s ease',filter:`drop-shadow(0 0 6px ${riskColor})`}}/>
              </svg>
              <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center'}}>
                <span style={{fontSize:30,fontWeight:900,color:riskColor,lineHeight:1}}>{Math.round(risk)}</span>
                <span style={{fontSize:8,fontWeight:700,color:'#475569',letterSpacing:.5,marginTop:2}}>{riskLabel}</span>
              </div>
            </motion.div>
            <div style={{display:'flex',flexDirection:'column',gap:10,minWidth:200}}>
              <Link href="/dashboard" style={cs}><button className="btn-primary" style={{width:'100%'}}>{tx.explore}</button></Link>
              <Link href="/floodgpt" style={cs}><button className="btn-outline" style={{width:'100%'}}>{tx.talkGpt}</button></Link>
            </div>
          </div>

          {/* Stats */}
          <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:8,maxWidth:420,margin:'0 auto 44px'}}>
            {[['64',tx.stats.districts],['2.4K',tx.stats.sensors],['93%',tx.stats.accuracy],['1.2M',tx.stats.citizens]].map(([n,l],i)=>(
              <motion.div key={i} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.38+i*.06}}
                className="card" style={{padding:'12px',textAlign:'center'}}>
                <div style={{fontSize:20,fontWeight:900,color:'#38bdf8'}}>{n}</div>
                <div style={{fontSize:9,color:'#475569',marginTop:3,lineHeight:1.3}}>{l}</div>
              </motion.div>
            ))}
          </div>

          {/* Features */}
          <h2 style={{fontSize:15,fontWeight:700,color:'#f0f9ff',marginBottom:14}}>{tx.features}</h2>
          <div className="grid-main" style={{maxWidth:920,margin:'0 auto 44px'}}>
            {features.map((f,i)=>(
              <motion.div key={i} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.07}}>
                <Link href={f.href} style={cs}>
                  <div className="card" style={{padding:'18px',cursor:'pointer',transition:'all .2s'}} onMouseEnter={e=>cardHover(e,true)} onMouseLeave={e=>cardHover(e,false)}>
                    <div style={{fontSize:26,marginBottom:10}}>{f.icon}</div>
                    <h3 style={{fontSize:13,fontWeight:700,color:'#7dd3fc',marginBottom:5}}>{language==='bn'?f.bn:f.en}</h3>
                    <p style={{fontSize:11,color:'#64748b',lineHeight:1.6}}>{language==='bn'?f.dbn:f.den}</p>
                    <div style={{marginTop:8,fontSize:10,fontWeight:700,color:'#0ea5e9'}}>{language==='bn'?'দেখুন →':'View →'}</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Impact */}
          <motion.div initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
            className="card" style={{maxWidth:920,margin:'0 auto 44px',padding:'20px'}}>
            <h2 style={{fontSize:13,fontWeight:700,color:'#f0f9ff',marginBottom:14}}>{tx.impact.title}</h2>
            <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:10}}>
              {[['4.2M',tx.impact.i1],['18hr',tx.impact.i2],['93%',tx.impact.i3],['৳2.8B',tx.impact.i4]].map(([n,l],i)=>(
                <div key={i} style={{background:'rgba(10,45,77,0.5)',borderRadius:12,padding:'14px',textAlign:'center'}}>
                  <div style={{fontSize:22,fontWeight:900,color:'#38bdf8'}}>{n}</div>
                  <div style={{fontSize:9,color:'#475569',marginTop:4,lineHeight:1.4}}>{l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Footer */}
          <div style={{borderTop:'1px solid rgba(14,165,233,0.08)',paddingTop:20,paddingBottom:'max(20px,env(safe-area-inset-bottom,0px))'}}>
            <div className="text-river" style={{fontSize:15,fontWeight:900,marginBottom:6}}>HYDRONOVA</div>
            <p style={{fontSize:10,color:'#1e293b',lineHeight:1.7}}>{tx.footer.copy}<br/>{tx.footer.powered}</p>
          </div>
        </div>
        <MobileNav/>
      </div>
    </div>
  )
}
