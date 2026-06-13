'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store/hydronova'
import { tr } from '@/lib/i18n/translations'
import { signIn, signUp, resetPassword } from '@/lib/auth/supabase'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

type Mode = 'login'|'signup'|'reset'

export default function AuthPage() {
  const { language, setLanguage } = useStore()
  const tx = tr(language)
  const router = useRouter()
  const [mode, setMode] = useState<Mode>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showPass, setShowPass] = useState(false)

  const validate = () => {
    if (!email.trim()||(mode!=='reset'&&!password.trim())){setError(tx.auth.fillAll);return false}
    if(!/\S+@\S+\.\S+/.test(email)){setError(tx.auth.invalidEmail);return false}
    if(mode!=='reset'&&password.length<6){setError(tx.auth.invalidPass);return false}
    return true
  }

  const handleSubmit = async () => {
    setError('');if(!validate())return;setLoading(true)
    try {
      if(mode==='login'){
        const r=await signIn(email,password)
        if(!r.success){setError(tx.auth.invalid);setLoading(false);return}
        router.push('/')
      } else if(mode==='signup'){
        const r=await signUp(email,password,name,phone)
        if(!r.success){setError(r.error||'Signup failed');setLoading(false);return}
        router.push('/')
      } else {
        const r=await resetPassword(email)
        if(!r.success){setError(r.error||'Reset failed');setLoading(false);return}
        setSuccess(tx.auth.resetSent)
        setLoading(false)
      }
    } catch {
      setError(language==='bn'?'সংযোগ ব্যর্থ':'Connection failed')
      setLoading(false)
    }
  }

  const inp: React.CSSProperties = {
    width:'100%',minHeight:52,padding:'0 16px',
    background:'rgba(10,45,77,0.5)',
    border:'1px solid rgba(14,165,233,0.2)',
    borderRadius:12,color:'#f0f9ff',fontSize:15,
    fontFamily:"'Noto Sans Bengali','Inter',sans-serif",
    outline:'none',transition:'border-color .15s, box-shadow .15s',
  }
  const onFocus = (e: any) => { e.target.style.borderColor='rgba(14,165,233,0.5)'; e.target.style.boxShadow='0 0 0 3px rgba(14,165,233,0.1)' }
  const onBlur  = (e: any) => { e.target.style.borderColor='rgba(14,165,233,0.2)'; e.target.style.boxShadow='none' }

  return (
    <div style={{minHeight:'100dvh',background:'#020d1a',display:'flex',flexDirection:'column'}}>
      {/* BG */}
      <div style={{position:'fixed',inset:0,pointerEvents:'none',opacity:.12}}>
        <svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <path d="M0 450 Q300 380 600 480 Q900 580 1200 440 Q1440 420 1440 420" fill="none" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="8 4" style={{animation:'river 4s linear infinite'}}/>
          <path d="M0 700 Q350 640 700 720 Q1050 800 1440 680" fill="none" stroke="#0ea5e9" strokeWidth="1.5" strokeDasharray="6 4" style={{animation:'river 5.5s linear infinite'}}/>
        </svg>
        <style>{`@keyframes river{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-100}}`}</style>
      </div>
      {/* Top bar */}
      <div style={{position:'relative',zIndex:1,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'16px 20px',paddingTop:'calc(16px + env(safe-area-inset-top,0px))'}}>
        <Link href="/" style={{display:'flex',alignItems:'center',gap:8,textDecoration:'none'}}>
          <div style={{width:32,height:32,borderRadius:8,background:'linear-gradient(135deg,#0284c7,#0ea5e9)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,color:'white',fontSize:14,boxShadow:'0 0 14px rgba(14,165,233,0.4)'}}>H</div>
          <span className="text-river" style={{fontWeight:900,fontSize:14}}>HYDRONOVA</span>
        </Link>
        <div style={{display:'flex',borderRadius:8,overflow:'hidden',border:'1px solid rgba(14,165,233,0.25)',background:'rgba(10,45,77,0.8)'}}>
          {(['bn','en'] as const).map(l=>(
            <button key={l} onClick={()=>setLanguage(l)} style={{padding:'5px 10px',fontSize:10,fontWeight:700,border:'none',cursor:'pointer',fontFamily:'inherit',background:language===l?'#0ea5e9':'transparent',color:language===l?'white':'#64748b'}}>
              {l==='bn'?'বাং':'EN'}
            </button>
          ))}
        </div>
      </div>
      {/* Main */}
      <div style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',padding:'16px 20px',position:'relative',zIndex:1}}>
        <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} style={{width:'100%',maxWidth:380}}>
          {/* Logo + heading */}
          <div style={{textAlign:'center',marginBottom:24}}>
            <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type:'spring',delay:.1}}
              style={{width:60,height:60,borderRadius:16,background:'linear-gradient(135deg,#0284c7,#0ea5e9)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,color:'white',fontSize:24,margin:'0 auto 14px',boxShadow:'0 0 32px rgba(14,165,233,0.4)'}}>
              H
            </motion.div>
            <h1 style={{fontSize:22,fontWeight:900,color:'#f0f9ff',marginBottom:4}}>
              {mode==='login'?tx.auth.welcome:mode==='signup'?tx.auth.create:tx.auth.reset}
            </h1>
            <p style={{fontSize:11,color:'#475569'}}>
              {language==='bn'?'হাইড্রোনোভা — বাংলাদেশের বন্যা বুদ্ধিমত্তা':"Hydronova — Bangladesh's Flood Intelligence"}
            </p>
          </div>
          {/* Card */}
          <div className="card" style={{padding:'22px 20px',boxShadow:'0 8px 48px rgba(0,0,0,0.5)'}}>
            <AnimatePresence mode="wait">
              <motion.div key={mode} initial={{opacity:0,x:10}} animate={{opacity:1,x:0}} exit={{opacity:0,x:-10}} style={{display:'flex',flexDirection:'column',gap:14}}>
                {mode==='signup'&&(
                  <div>
                    <label style={{display:'block',fontSize:10,fontWeight:700,color:'#38bdf8',marginBottom:6,letterSpacing:1}}>{tx.auth.name.toUpperCase()}</label>
                    <input value={name} onChange={e=>setName(e.target.value)} placeholder={language==='bn'?'আপনার পুরো নাম':'Your full name'} style={inp} onFocus={onFocus} onBlur={onBlur}/>
                  </div>
                )}
                <div>
                  <label style={{display:'block',fontSize:10,fontWeight:700,color:'#38bdf8',marginBottom:6,letterSpacing:1}}>{tx.auth.email.toUpperCase()}</label>
                  <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="example@email.com" autoComplete="email" inputMode="email" style={inp} onFocus={onFocus} onBlur={onBlur} onKeyDown={e=>e.key==='Enter'&&handleSubmit()}/>
                </div>
                {mode!=='reset'&&(
                  <div>
                    <div style={{display:'flex',justifyContent:'space-between',marginBottom:6}}>
                      <label style={{fontSize:10,fontWeight:700,color:'#38bdf8',letterSpacing:1}}>{tx.auth.password.toUpperCase()}</label>
                      {mode==='login'&&<button onClick={()=>{setMode('reset');setError('')}} style={{fontSize:10,color:'#0ea5e9',background:'none',border:'none',cursor:'pointer',fontFamily:'inherit'}}>{tx.auth.forgot}</button>}
                    </div>
                    <div style={{position:'relative'}}>
                      <input type={showPass?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder={language==='bn'?'কমপক্ষে ৬ অক্ষর':'Min. 6 characters'} style={{...inp,paddingRight:48}} autoComplete={mode==='login'?'current-password':'new-password'} onFocus={onFocus} onBlur={onBlur} onKeyDown={e=>e.key==='Enter'&&handleSubmit()}/>
                      <button onClick={()=>setShowPass(!showPass)} type="button" style={{position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'none',border:'none',cursor:'pointer',fontSize:16,color:'#64748b'}}>{showPass?'🙈':'👁'}</button>
                    </div>
                  </div>
                )}
                {mode==='signup'&&(
                  <div>
                    <label style={{display:'block',fontSize:10,fontWeight:700,color:'#38bdf8',marginBottom:6,letterSpacing:1}}>{tx.auth.phone.toUpperCase()}</label>
                    <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+880 1700 000000" type="tel" inputMode="tel" style={inp} onFocus={onFocus} onBlur={onBlur}/>
                  </div>
                )}
                {error&&(
                  <motion.div initial={{opacity:0,y:-4}} animate={{opacity:1,y:0}} style={{padding:'10px 12px',borderRadius:10,background:'rgba(239,68,68,0.08)',border:'1px solid rgba(239,68,68,0.25)',fontSize:12,color:'#fca5a5'}}>
                    ⚠️ {error}
                  </motion.div>
                )}
                {success&&(
                  <motion.div initial={{opacity:0,y:-4}} animate={{opacity:1,y:0}} style={{padding:'10px 12px',borderRadius:10,background:'rgba(34,197,94,0.08)',border:'1px solid rgba(34,197,94,0.25)',fontSize:12,color:'#86efac'}}>
                    ✅ {success}
                  </motion.div>
                )}
                <button onClick={handleSubmit} disabled={loading} className="btn-primary" style={{width:'100%'}}>
                  {loading
                    ? <div className="spin" style={{width:20,height:20,border:'2px solid rgba(255,255,255,.3)',borderTopColor:'white',borderRadius:'50%'}}/>
                    : mode==='login'?tx.auth.signin:mode==='signup'?tx.auth.signup:tx.auth.resetBtn}
                </button>
                {mode==='signup'&&<p style={{fontSize:9,color:'#334155',textAlign:'center'}}>{tx.auth.terms}</p>}
                <div style={{display:'flex',alignItems:'center',gap:10}}>
                  <div style={{flex:1,height:1,background:'rgba(14,165,233,0.1)'}}/>
                  <span style={{fontSize:10,color:'#334155'}}>{tx.auth.or}</span>
                  <div style={{flex:1,height:1,background:'rgba(14,165,233,0.1)'}}/>
                </div>
                <Link href="/" style={{textDecoration:'none',display:'flex',alignItems:'center',justifyContent:'center',gap:6,minHeight:48,borderRadius:12,border:'1px solid rgba(14,165,233,0.18)',color:'#64748b',fontSize:13,fontWeight:600}}>
                  👤 {tx.auth.guest}
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
          {/* Switch mode */}
          <div style={{textAlign:'center',marginTop:16,fontSize:13,color:'#475569'}}>
            {mode==='reset'
              ? <button onClick={()=>{setMode('login');setError('');setSuccess('')}} style={{color:'#38bdf8',fontWeight:700,background:'none',border:'none',cursor:'pointer',fontFamily:'inherit'}}>← {tx.auth.back}</button>
              : mode==='login'
              ? <>{tx.auth.noAccount} <button onClick={()=>{setMode('signup');setError('')}} style={{color:'#38bdf8',fontWeight:700,background:'none',border:'none',cursor:'pointer',fontFamily:'inherit'}}>{tx.auth.signup}</button></>
              : <>{tx.auth.hasAccount} <button onClick={()=>{setMode('login');setError('')}} style={{color:'#38bdf8',fontWeight:700,background:'none',border:'none',cursor:'pointer',fontFamily:'inherit'}}>{tx.auth.signin}</button></>}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
