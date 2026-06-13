'use client'
import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store/hydronova'
import { tr } from '@/lib/i18n/translations'
import Link from 'next/link'

type Rep = { id:string; icon:string; loc:string; locBn:string; msg:string; msgBn:string; time:string; timeBn:string; ok:boolean; sat:boolean }

const INIT: Rep[] = [
  {id:'1',icon:'🌊',loc:'Sylhet — Jaintapur',locBn:'সিলেট — জৈন্তাপুর',msg:'Road to market flooded. Knee-high water.',msgBn:'বাজারের রাস্তা ডুবে গেছে। হাঁটু পানি।',time:'14 min ago',timeBn:'১৪ মিনিট আগে',ok:true,sat:false},
  {id:'2',icon:'📸',loc:'Netrokona — Khaliajuri',locBn:'নেত্রকোণা — খালিয়াজুরি',msg:'Bridge submerged. Community at school.',msgBn:'সেতু তলিয়ে গেছে। সম্প্রদায় স্কুলে।',time:'38 min ago',timeBn:'৩৮ মিনিট আগে',ok:false,sat:false},
  {id:'3',icon:'🆘',loc:'Sunamganj — Tahirpur',locBn:'সুনামগঞ্জ — তাহিরপুর',msg:'Haor flooded. 4 families stranded.',msgBn:'হাওর প্লাবিত। ৪ পরিবার আটকা পড়েছে।',time:'1 hr ago',timeBn:'১ ঘণ্টা আগে',ok:true,sat:true},
]
const TYPES=[{id:'flooding',icon:'🌊',en:'Flooding',bn:'বন্যা'},{id:'bridge',icon:'🌉',en:'Bridge/Road',bn:'সেতু/রাস্তা'},{id:'help',icon:'🆘',en:'Need Help',bn:'সাহায্য দরকার'},{id:'other',icon:'📝',en:'Other',bn:'অন্যান্য'}]

export default function CommunityPage() {
  const { language, setLanguage } = useStore()
  const tx = tr(language)
  const [reps, setReps] = useState<Rep[]>(INIT)
  const [show, setShow] = useState(false)
  const [type, setType] = useState('flooding')
  const [loc, setLoc] = useState('')
  const [msg, setMsg] = useState('')
  const [photo, setPhoto] = useState<string|null>(null)
  const [done, setDone] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if(!f)return
    const r = new FileReader(); r.onload=()=>setPhoto(r.result as string); r.readAsDataURL(f)
  }
  const submit = () => {
    if(!loc.trim()||!msg.trim())return
    setReps(p=>[{id:Date.now()+'',icon:TYPES.find(t=>t.id===type)?.icon||'📝',loc,locBn:loc,msg,msgBn:msg,time:'Just now',timeBn:'এইমাত্র',ok:false,sat:false},...p])
    setDone(true); setTimeout(()=>{setShow(false);setDone(false);setLoc('');setMsg('');setPhoto(null)},2000)
  }
  const inp: React.CSSProperties={width:'100%',minHeight:48,padding:'0 14px',background:'rgba(10,45,77,0.5)',border:'1px solid rgba(14,165,233,0.2)',borderRadius:12,color:'#f0f9ff',fontSize:14,fontFamily:"'Noto Sans Bengali','Inter',sans-serif",outline:'none'}
  const onF=(e:any)=>{e.target.style.borderColor='rgba(14,165,233,0.5)';e.target.style.boxShadow='0 0 0 3px rgba(14,165,233,0.1)'}
  const onB=(e:any)=>{e.target.style.borderColor='rgba(14,165,233,0.2)';e.target.style.boxShadow='none'}
  return (
    <div style={{minHeight:'100dvh',background:'#020d1a'}}>
      <nav className="nav">
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <Link href="/" style={{textDecoration:'none'}}><div style={{width:28,height:28,borderRadius:7,background:'linear-gradient(135deg,#0284c7,#0ea5e9)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,color:'white',fontSize:13}}>H</div></Link>
          <span style={{color:'#334155'}}>/</span>
          <span style={{fontSize:12,color:'#64748b'}}>{tx.community.title}</span>
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <div style={{display:'flex',borderRadius:7,overflow:'hidden',border:'1px solid rgba(14,165,233,0.25)',background:'rgba(10,45,77,0.8)'}}>
            {(['bn','en'] as const).map(l=><button key={l} onClick={()=>setLanguage(l)} style={{padding:'4px 9px',fontSize:10,fontWeight:700,border:'none',cursor:'pointer',fontFamily:'inherit',background:language===l?'#0ea5e9':'transparent',color:language===l?'white':'#64748b'}}>{l==='bn'?'বাং':'EN'}</button>)}
          </div>
          <button onClick={()=>setShow(true)} className="btn-primary" style={{fontSize:11,minHeight:36,padding:'0 14px'}}>+ {tx.community.report}</button>
        </div>
      </nav>
      <div style={{maxWidth:680,margin:'0 auto',padding:'14px 16px 80px'}}>
        {/* Stats */}
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8,marginBottom:16}}>
          {[[reps.filter(r=>r.ok).length+'',language==='bn'?'যাচাই':'Verified','#22c55e'],[reps.filter(r=>!r.ok).length+'',language==='bn'?'যাচাই চলছে':'Pending','#f59e0b'],[reps.filter(r=>r.sat).length+'',language==='bn'?'স্যাটেলাইট':'Satellite','#38bdf8']].map(([n,l,c])=>(
            <div key={l} className="card" style={{padding:'10px',textAlign:'center'}}>
              <div style={{fontSize:18,fontWeight:900,color:c as string}}>{n}</div>
              <div style={{fontSize:9,color:'#475569',marginTop:2}}>{l}</div>
            </div>
          ))}
        </div>
        {/* Feed */}
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          <AnimatePresence>
            {reps.map((r,i)=>(
              <motion.div key={r.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*.04}}
                className="card" style={{padding:'14px'}}>
                <div style={{display:'flex',gap:10,alignItems:'flex-start'}}>
                  <div style={{width:34,height:34,borderRadius:9,background:r.icon==='🆘'?'rgba(239,68,68,0.15)':r.icon==='🌊'?'rgba(14,165,233,0.12)':'rgba(245,158,11,0.1)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:16,flexShrink:0}}>{r.icon}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:8,marginBottom:3}}>
                      <p style={{fontSize:11,fontWeight:700,color:'#f0f9ff'}}>{language==='bn'?r.locBn:r.loc}</p>
                      <span style={{fontSize:9,fontWeight:700,flexShrink:0,color:r.ok?'#4ade80':'#fbbf24'}}>{r.ok?tx.community.verified:tx.community.pending}</span>
                    </div>
                    <p style={{fontSize:11,color:'#94a3b8',lineHeight:1.5}}>{language==='bn'?r.msgBn:r.msg}</p>
                    <p style={{fontSize:9,color:'#334155',marginTop:4}}>🕐 {language==='bn'?r.timeBn:r.time}{r.sat&&' · 🛰 Satellite'}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
      {/* Modal */}
      <AnimatePresence>
        {show&&(
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{position:'fixed',inset:0,zIndex:50,background:'rgba(0,0,0,0.7)',backdropFilter:'blur(8px)',display:'flex',alignItems:'flex-end',justifyContent:'center',padding:16}} onClick={()=>setShow(false)}>
            <motion.div initial={{y:60,opacity:0}} animate={{y:0,opacity:1}} exit={{y:60,opacity:0}} className="card" style={{width:'100%',maxWidth:480,padding:20,boxShadow:'0 8px 48px rgba(0,0,0,0.6)',paddingBottom:'max(20px,env(safe-area-inset-bottom,0px))'}} onClick={e=>e.stopPropagation()}>
              {done?(
                <div style={{textAlign:'center',padding:'24px 0'}}>
                  <div style={{fontSize:40,marginBottom:10}}>✅</div>
                  <h3 style={{fontWeight:700,color:'#f0f9ff'}}>{language==='bn'?'রিপোর্ট জমা হয়েছে!':'Report Submitted!'}</h3>
                  <p style={{fontSize:12,color:'#64748b',marginTop:6}}>{language==='bn'?'যাচাই করার পর দেখা যাবে।':'Will appear after verification.'}</p>
                </div>
              ):(
                <>
                  <div style={{display:'flex',justifyContent:'space-between',marginBottom:14}}>
                    <h3 style={{fontWeight:700,color:'#f0f9ff',fontSize:15}}>{tx.community.report}</h3>
                    <button onClick={()=>setShow(false)} style={{background:'none',border:'none',color:'#64748b',fontSize:18,cursor:'pointer'}}>✕</button>
                  </div>
                  <div style={{display:'flex',gap:6,marginBottom:12,overflowX:'auto',scrollbarWidth:'none'}}>
                    {TYPES.map(t=>(
                      <button key={t.id} onClick={()=>setType(t.id)} style={{flexShrink:0,padding:'6px 12px',borderRadius:8,border:`1px solid ${type===t.id?'rgba(14,165,233,0.4)':'rgba(14,165,233,0.12)'}`,background:type===t.id?'rgba(14,165,233,0.12)':'transparent',color:type===t.id?'#38bdf8':'#64748b',fontSize:11,cursor:'pointer',fontFamily:'inherit',display:'flex',gap:4,alignItems:'center'}}>
                        {t.icon} {language==='bn'?t.bn:t.en}
                      </button>
                    ))}
                  </div>
                  <div style={{display:'flex',flexDirection:'column',gap:10}}>
                    <input value={loc} onChange={e=>setLoc(e.target.value)} placeholder={language==='bn'?'আপনার অবস্থান (গ্রাম, উপজেলা)':'Your location (village, upazila)'} style={inp} onFocus={onF} onBlur={onB}/>
                    <textarea value={msg} onChange={e=>setMsg(e.target.value)} placeholder={language==='bn'?'কী হচ্ছে বিস্তারিত লিখুন...':'Describe what is happening...'} style={{...inp,minHeight:80,paddingTop:12,resize:'none'}} rows={3} onFocus={onF} onBlur={onB}/>
                    <input ref={fileRef} type="file" accept="image/*" style={{display:'none'}} onChange={onFile}/>
                    {photo?(
                      <div style={{position:'relative',borderRadius:10,overflow:'hidden'}}>
                        <img src={photo} alt="preview" style={{width:'100%',height:100,objectFit:'cover'}}/>
                        <button onClick={()=>setPhoto(null)} style={{position:'absolute',top:6,right:6,background:'rgba(0,0,0,0.6)',border:'none',color:'white',borderRadius:'50%',width:22,height:22,cursor:'pointer',fontSize:12}}>✕</button>
                      </div>
                    ):(
                      <button onClick={()=>fileRef.current?.click()} style={{width:'100%',padding:'10px',borderRadius:10,border:'1px dashed rgba(14,165,233,0.2)',background:'rgba(10,45,77,0.3)',color:'#475569',fontSize:12,cursor:'pointer',fontFamily:'inherit',display:'flex',alignItems:'center',justifyContent:'center',gap:6}}>
                        📸 {language==='bn'?'ছবি যোগ করুন (ঐচ্ছিক)':'Add photo (optional)'}
                      </button>
                    )}
                    <div style={{display:'flex',gap:8}}>
                      <button onClick={()=>setShow(false)} className="btn-outline" style={{flex:1,minHeight:44,fontSize:13}}>{language==='bn'?'বাতিল':'Cancel'}</button>
                      <button onClick={submit} disabled={!loc.trim()||!msg.trim()} className="btn-primary" style={{flex:1,minHeight:44,fontSize:13}}>{tx.community.submit}</button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <nav className="bottom-nav">
        {[{href:'/',icon:'🏠',en:'Home',bn:'হোম'},{href:'/dashboard',icon:'📊',en:'Dashboard',bn:'ড্যাশবোর্ড'},{href:'/map',icon:'🗺️',en:'Map',bn:'মানচিত্র'},{href:'/floodgpt',icon:'💬',en:'AI',bn:'AI'},{href:'/emergency',icon:'🚨',en:'SOS',bn:'SOS'}].map(item=>(
          <Link key={item.href} href={item.href} className={`bottom-nav-item ${item.href==='/community'?'active':''}`}>
            <span className="nav-icon">{item.icon}</span>{language==='bn'?item.bn:item.en}
          </Link>
        ))}
      </nav>
    </div>
  )
}
