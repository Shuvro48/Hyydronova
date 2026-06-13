'use client'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store/hydronova'
import { tr } from '@/lib/i18n/translations'
import Link from 'next/link'

type Msg = { id:string; role:'user'|'assistant'; content:string }

const QUICK: Record<string,string[]> = {
  en:['What is my flood risk?','Where is the nearest shelter?','How do I prepare for a flood?','Evacuation routes from Sylhet?'],
  bn:['আমার বন্যার ঝুঁকি কতটুকু?','নিকটতম আশ্রয়কেন্দ্র কোথায়?','বন্যার জন্য কীভাবে প্রস্তুতি নেব?','সিলেট থেকে নিরাপদ পথ কোথায়?'],
}

export default function FloodGPTPage() {
  const { language, setLanguage } = useStore()
  const tx = tr(language)
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMsgs([{ id:'w', role:'assistant', content: tx.gpt.welcome }])
  }, [language])

  useEffect(() => { bottomRef.current?.scrollIntoView({behavior:'smooth'}) }, [msgs])

  const send = async (text?: string) => {
    const msg = (text||input).trim()
    if (!msg||loading) return
    setInput('')
    setMsgs(p=>[...p,{id:Date.now()+'u',role:'user',content:msg}])
    setLoading(true)
    try {
      const res = await fetch('/api/floodgpt', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({message:msg,language,history:msgs.slice(-6).map(m=>({role:m.role,content:m.content}))}) })
      const data = await res.json()
      setMsgs(p=>[...p,{id:Date.now()+'a',role:'assistant',content:data.response||tx.gpt.welcome}])
    } catch { setMsgs(p=>[...p,{id:Date.now()+'e',role:'assistant',content:language==='bn'?'দুঃখিত, সমস্যা হয়েছে।':'Sorry, something went wrong.'}]) }
    finally { setLoading(false) }
  }

  return (
    <div style={{minHeight:'100dvh',display:'flex',flexDirection:'column',background:'#020d1a'}}>
      <nav className="nav">
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <Link href="/" style={{display:'flex',alignItems:'center',gap:8,textDecoration:'none'}}>
            <div style={{width:28,height:28,borderRadius:7,background:'linear-gradient(135deg,#0284c7,#0ea5e9)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,color:'white',fontSize:13}}>H</div>
          </Link>
          <span style={{color:'#334155'}}>/</span>
          <span style={{fontSize:12,color:'#64748b'}}>{tx.gpt.title}</span>
          <div style={{display:'flex',alignItems:'center',gap:4,padding:'3px 8px',borderRadius:99,background:'rgba(34,197,94,0.08)',border:'1px solid rgba(34,197,94,0.2)'}}>
            <div className="pulse" style={{width:5,height:5,borderRadius:'50%',background:'#22c55e'}}/>
            <span style={{fontSize:9,color:'#4ade80',fontWeight:700}}>LIVE</span>
          </div>
        </div>
        <div style={{display:'flex',borderRadius:7,overflow:'hidden',border:'1px solid rgba(14,165,233,0.25)',background:'rgba(10,45,77,0.8)'}}>
          {(['bn','en'] as const).map(l=><button key={l} onClick={()=>setLanguage(l)} style={{padding:'4px 9px',fontSize:10,fontWeight:700,border:'none',cursor:'pointer',fontFamily:'inherit',background:language===l?'#0ea5e9':'transparent',color:language===l?'white':'#64748b'}}>{l==='bn'?'বাং':'EN'}</button>)}
        </div>
      </nav>

      <div style={{maxWidth:680,width:'100%',margin:'0 auto',flex:1,display:'flex',flexDirection:'column',padding:'12px 16px'}}>
        {/* Quick prompts */}
        <div style={{display:'flex',gap:6,overflowX:'auto',marginBottom:12,paddingBottom:4,scrollbarWidth:'none'}}>
          {QUICK[language].map((q,i)=>(
            <button key={i} onClick={()=>send(q)} style={{flexShrink:0,padding:'6px 12px',borderRadius:8,border:'1px solid rgba(14,165,233,0.15)',background:'rgba(10,45,77,0.4)',fontSize:11,color:'#64748b',cursor:'pointer',fontFamily:'inherit',transition:'all .2s',whiteSpace:'nowrap'}}
              onMouseEnter={e=>{(e.currentTarget as HTMLElement).style.borderColor='rgba(14,165,233,0.35)';(e.currentTarget as HTMLElement).style.color='#94a3b8'}}
              onMouseLeave={e=>{(e.currentTarget as HTMLElement).style.borderColor='rgba(14,165,233,0.15)';(e.currentTarget as HTMLElement).style.color='#64748b'}}>
              {q}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div style={{flex:1,overflowY:'auto',display:'flex',flexDirection:'column',gap:10,marginBottom:12,minHeight:200,scrollbarWidth:'thin',scrollbarColor:'rgba(14,165,233,0.2) transparent'}}>
          <AnimatePresence initial={false}>
            {msgs.map(m=>(
              <motion.div key={m.id} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:.22}}
                style={{display:'flex',gap:8,alignItems:'flex-start',flexDirection:m.role==='user'?'row-reverse':'row'}}>
                <div style={{width:26,height:26,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:9,fontWeight:700,flexShrink:0,background:m.role==='assistant'?'rgba(14,165,233,0.15)':'rgba(14,165,233,0.08)',border:`1px solid ${m.role==='assistant'?'rgba(14,165,233,0.3)':'rgba(14,165,233,0.2)'}`,color:'#38bdf8'}}>
                  {m.role==='assistant'?'H':'U'}
                </div>
                <div style={{maxWidth:'78%',padding:'9px 11px',borderRadius:12,fontSize:12,lineHeight:1.6,background:m.role==='assistant'?'rgba(10,45,77,0.6)':'rgba(14,165,233,0.12)',border:`1px solid ${m.role==='assistant'?'rgba(14,165,233,0.15)':'rgba(14,165,233,0.25)'}`,color:m.role==='assistant'?'#e2e8f0':'#7dd3fc',fontFamily:"'Noto Sans Bengali','Inter',sans-serif"}}>
                  {m.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {loading&&(
            <div style={{display:'flex',gap:8,alignItems:'flex-start'}}>
              <div style={{width:26,height:26,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:9,fontWeight:700,background:'rgba(14,165,233,0.15)',border:'1px solid rgba(14,165,233,0.3)',color:'#38bdf8',flexShrink:0}}>H</div>
              <div style={{padding:'10px 14px',borderRadius:12,border:'1px solid rgba(14,165,233,0.15)',background:'rgba(10,45,77,0.6)',display:'flex',gap:4,alignItems:'center'}}>
                {[0,1,2].map(i=><div key={i} style={{width:6,height:6,borderRadius:'50%',background:'#38bdf8',animation:`bounce .8s ease-in-out ${i*.15}s infinite`}}/>)}
              </div>
            </div>
          )}
          <div ref={bottomRef}/>
        </div>

        {/* Input */}
        <div style={{display:'flex',gap:8}}>
          <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==='Enter'&&send()} placeholder={tx.gpt.placeholder} className="input" style={{minHeight:48,fontSize:14}}/>
          <motion.button whileTap={{scale:.95}} onClick={()=>send()} disabled={loading}
            style={{width:48,height:48,borderRadius:12,background:loading?'rgba(14,165,233,0.3)':'linear-gradient(135deg,#0284c7,#0ea5e9)',border:'none',color:'white',fontSize:18,cursor:'pointer',flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center'}}>
            ➤
          </motion.button>
        </div>
        <p style={{fontSize:9,color:'#1e293b',textAlign:'center',marginTop:8}}>
          {language==='bn'?'FloodGPT বাংলাদেশের বন্যার প্রেক্ষাপটে প্রশিক্ষিত। সর্বদা স্থানীয় কর্তৃপক্ষের নির্দেশ মেনে চলুন।':'FloodGPT is trained on Bangladesh flood context. Always follow local authority guidance.'}
        </p>
      </div>
      <style>{`@keyframes bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}`}</style>
      {/* Mobile nav */}
      <nav className="bottom-nav">
        {[{href:'/',icon:'🏠',en:'Home',bn:'হোম'},{href:'/dashboard',icon:'📊',en:'Dashboard',bn:'ড্যাশবোর্ড'},{href:'/map',icon:'🗺️',en:'Map',bn:'মানচিত্র'},{href:'/community',icon:'📸',en:'Reports',bn:'রিপোর্ট'},{href:'/emergency',icon:'🚨',en:'SOS',bn:'SOS'}].map(item=>(
          <Link key={item.href} href={item.href} className={`bottom-nav-item ${item.href==='/floodgpt'?'active':''}`}>
            <span className="nav-icon">{item.icon}</span>{language==='bn'?item.bn:item.en}
          </Link>
        ))}
      </nav>
    </div>
  )
}
