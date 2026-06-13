'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '@/store/hydronova'
import { tr } from '@/lib/i18n/translations'
import Link from 'next/link'

type Status = 'safe'|'warning'|'danger'|'unknown'
type Member = { id:string; init:string; initE:string; name:string; nameBn:string; loc:string; locBn:string; status:Status; time:string; timeBn:string }
const SC: Record<Status,string> = { safe:'#22c55e', warning:'#f59e0b', danger:'#ef4444', unknown:'#64748b' }
const INIT_MEMBERS: Member[] = [
  {id:'1',init:'রা',initE:'Ra',name:'Rafiq (Dhaka)',nameBn:'রফিক (ঢাকা)',loc:'Dhaka',locBn:'ঢাকা',status:'safe',time:'2 min ago',timeBn:'২ মিনিট আগে'},
  {id:'2',init:'মা',initE:'Ma',name:'Mama (Sylhet)',nameBn:'মামা (সিলেট)',loc:'Sylhet',locBn:'সিলেট',status:'warning',time:'8 min ago',timeBn:'৮ মিনিট আগে'},
  {id:'3',init:'দা',initE:'Da',name:'Dada (Netrokona)',nameBn:'দাদা (নেত্রকোণা)',loc:'Netrokona',locBn:'নেত্রকোণা',status:'danger',time:'15 min ago',timeBn:'১৫ মিনিট আগে'},
  {id:'4',init:'আ',initE:'Ap',name:'Apa (Dhaka)',nameBn:'আপা (ঢাকা)',loc:'Dhaka',locBn:'ঢাকা',status:'safe',time:'1 min ago',timeBn:'১ মিনিট আগে'},
]

export default function FamilyPage() {
  const { language, setLanguage } = useStore()
  const tx = tr(language)
  const [members, setMembers] = useState<Member[]>(INIT_MEMBERS)
  const [showAdd, setShowAdd] = useState(false)
  const [alerted, setAlerted] = useState<string|null>(null)
  const [addName, setAddName] = useState('')
  const [addPhone, setAddPhone] = useState('')
  const [addLoc, setAddLoc] = useState('')
  const sendAlert = (id: string) => { setAlerted(id); setTimeout(()=>setAlerted(null),2500) }
  const addMember = () => {
    if(!addName.trim())return
    setMembers(p=>[...p,{id:Date.now()+'',init:addName.slice(0,2),initE:addName.slice(0,2),name:addName,nameBn:addName,loc:addLoc||'Bangladesh',locBn:addLoc||'বাংলাদেশ',status:'unknown',time:'Just added',timeBn:'এইমাত্র'}])
    setAddName('');setAddPhone('');setAddLoc('');setShowAdd(false)
  }
  const inp: React.CSSProperties={width:'100%',minHeight:48,padding:'0 14px',background:'rgba(10,45,77,0.5)',border:'1px solid rgba(14,165,233,0.2)',borderRadius:12,color:'#f0f9ff',fontSize:14,fontFamily:"'Noto Sans Bengali','Inter',sans-serif",outline:'none'}
  const onF=(e:any)=>{e.target.style.borderColor='rgba(14,165,233,0.5)';e.target.style.boxShadow='0 0 0 3px rgba(14,165,233,0.1)'}
  const onB=(e:any)=>{e.target.style.borderColor='rgba(14,165,233,0.2)';e.target.style.boxShadow='none'}
  const dangerCount = members.filter(m=>m.status==='danger').length
  return (
    <div style={{minHeight:'100dvh',background:'#020d1a'}}>
      <nav className="nav">
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <Link href="/" style={{textDecoration:'none'}}><div style={{width:28,height:28,borderRadius:7,background:'linear-gradient(135deg,#0284c7,#0ea5e9)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,color:'white',fontSize:13}}>H</div></Link>
          <span style={{color:'#334155'}}>/</span>
          <span style={{fontSize:12,color:'#64748b'}}>{tx.family.title}</span>
        </div>
        <div style={{display:'flex',gap:8}}>
          <div style={{display:'flex',borderRadius:7,overflow:'hidden',border:'1px solid rgba(14,165,233,0.25)',background:'rgba(10,45,77,0.8)'}}>
            {(['bn','en'] as const).map(l=><button key={l} onClick={()=>setLanguage(l)} style={{padding:'4px 9px',fontSize:10,fontWeight:700,border:'none',cursor:'pointer',fontFamily:'inherit',background:language===l?'#0ea5e9':'transparent',color:language===l?'white':'#64748b'}}>{l==='bn'?'বাং':'EN'}</button>)}
          </div>
          <button onClick={()=>setShowAdd(true)} className="btn-primary" style={{fontSize:11,minHeight:36,padding:'0 14px'}}>+ {tx.family.add}</button>
        </div>
      </nav>
      <div style={{maxWidth:680,margin:'0 auto',padding:'14px 16px 80px'}}>
        {/* Stats */}
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:8,marginBottom:14}}>
          {[[members.length+'',language==='bn'?'মোট সদস্য':'Total','#38bdf8'],[members.filter(m=>m.status==='safe').length+'',language==='bn'?'নিরাপদ':'Safe','#22c55e'],[dangerCount+'',language==='bn'?'বিপদে':'Danger','#ef4444']].map(([n,l,c])=>(
            <div key={l} className="card" style={{padding:'10px',textAlign:'center'}}>
              <div style={{fontSize:18,fontWeight:900,color:c as string}}>{n}</div>
              <div style={{fontSize:9,color:'#475569',marginTop:2}}>{l}</div>
            </div>
          ))}
        </div>
        {/* Danger banner */}
        {dangerCount>0&&(
          <motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} style={{padding:'12px 14px',borderRadius:12,border:'1px solid rgba(239,68,68,0.3)',background:'rgba(239,68,68,0.06)',marginBottom:12}}>
            <p style={{fontSize:11,fontWeight:700,color:'#f87171',marginBottom:2}}>⚠️ {language==='bn'?'পরিবারের কেউ বিপদ এলাকায়!':'Family member in danger zone!'}</p>
            <p style={{fontSize:10,color:'#94a3b8'}}>{language==='bn'?`${dangerCount} জন সদস্য উচ্চ ঝুঁকি এলাকায়। এখনই যোগাযোগ করুন।`:`${dangerCount} member(s) in high-risk areas. Contact them immediately.`}</p>
          </motion.div>
        )}
        {/* Alert toast */}
        <AnimatePresence>
          {alerted&&<motion.div initial={{opacity:0,y:-8}} animate={{opacity:1,y:0}} exit={{opacity:0}} style={{padding:'10px 12px',borderRadius:10,background:'rgba(34,197,94,0.08)',border:'1px solid rgba(34,197,94,0.25)',fontSize:11,fontWeight:600,color:'#4ade80',marginBottom:10,textAlign:'center'}}>✅ {language==='bn'?'সতর্কতা পাঠানো হয়েছে!':'Alert sent successfully!'}</motion.div>}
        </AnimatePresence>
        {/* Members */}
        <div style={{display:'flex',flexDirection:'column',gap:8}}>
          {members.map((m,i)=>(
            <motion.div key={m.id} initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{delay:i*.06}}
              className="card" style={{padding:'14px',borderColor:m.status==='danger'?'rgba(239,68,68,0.3)':m.status==='warning'?'rgba(245,158,11,0.2)':'rgba(14,165,233,0.13)'}}>
              <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:m.status==='danger'?12:0}}>
                <div style={{position:'relative',width:44,height:44,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:700,fontSize:14,border:`2px solid ${SC[m.status]}`,background:`${SC[m.status]}12`,color:SC[m.status],flexShrink:0}}>
                  {language==='bn'?m.init:m.initE}
                  <div style={{position:'absolute',bottom:0,right:0,width:11,height:11,borderRadius:'50%',background:SC[m.status],border:'2px solid #031525'}} className={m.status==='danger'?'pulse':''}/>
                </div>
                <div style={{flex:1}}>
                  <p style={{fontSize:13,fontWeight:700,color:'#f0f9ff',marginBottom:2}}>{language==='bn'?m.nameBn:m.name}</p>
                  <p style={{fontSize:10,color:'#475569'}}>📍 {language==='bn'?m.locBn:m.loc} · {language==='bn'?m.timeBn:m.time}</p>
                </div>
                <span style={{fontSize:10,fontWeight:700,padding:'3px 10px',borderRadius:99,border:`1px solid ${SC[m.status]}40`,background:`${SC[m.status]}12`,color:SC[m.status],flexShrink:0}}>
                  {m.status==='safe'?tx.family.safe:m.status==='warning'?tx.family.warning:m.status==='danger'?tx.family.danger:language==='bn'?'অজানা':'Unknown'}
                </span>
              </div>
              {m.status==='danger'&&(
                <div style={{padding:'9px 12px',borderRadius:10,background:'rgba(239,68,68,0.06)',border:'1px solid rgba(239,68,68,0.2)',fontSize:10,color:'#94a3b8',marginBottom:10}}>
                  <strong style={{color:'#f87171'}}>{language==='bn'?m.nameBn.split(' ')[0]:m.name.split(' ')[0]}</strong> {language==='bn'?'উচ্চ ঝুঁকি এলাকায়। ৬ ঘণ্টার মধ্যে বন্যা সম্ভব।':'is in HIGH RISK zone. Flood possible within 6 hours.'}
                </div>
              )}
              <div style={{display:'flex',gap:8}}>
                <button onClick={()=>sendAlert(m.id)} style={{flex:1,minHeight:40,borderRadius:10,fontSize:11,fontWeight:700,border:`1px solid ${m.status==='danger'?'rgba(239,68,68,0.4)':'rgba(14,165,233,0.3)'}`,background:m.status==='danger'?'rgba(239,68,68,0.2)':'rgba(14,165,233,0.1)',color:m.status==='danger'?'#f87171':'#38bdf8',cursor:'pointer',fontFamily:'inherit'}}>{tx.family.alert}</button>
                <a href="tel:+8801700000000" style={{flex:1,minHeight:40,borderRadius:10,fontSize:11,fontWeight:700,border:'1px solid rgba(14,165,233,0.2)',background:'transparent',color:'#38bdf8',cursor:'pointer',fontFamily:'inherit',display:'flex',alignItems:'center',justifyContent:'center',textDecoration:'none'}}>{tx.family.call}</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {/* Add modal */}
      <AnimatePresence>
        {showAdd&&(
          <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} style={{position:'fixed',inset:0,zIndex:50,background:'rgba(0,0,0,0.7)',backdropFilter:'blur(8px)',display:'flex',alignItems:'flex-end',justifyContent:'center',padding:16}} onClick={()=>setShowAdd(false)}>
            <motion.div initial={{y:60,opacity:0}} animate={{y:0,opacity:1}} exit={{y:60,opacity:0}} className="card" style={{width:'100%',maxWidth:440,padding:20,paddingBottom:'max(20px,env(safe-area-inset-bottom,0px))'}} onClick={e=>e.stopPropagation()}>
              <div style={{display:'flex',justifyContent:'space-between',marginBottom:14}}>
                <h3 style={{fontWeight:700,color:'#f0f9ff',fontSize:15}}>{tx.family.add}</h3>
                <button onClick={()=>setShowAdd(false)} style={{background:'none',border:'none',color:'#64748b',fontSize:18,cursor:'pointer'}}>✕</button>
              </div>
              <div style={{display:'flex',flexDirection:'column',gap:10}}>
                <input value={addName} onChange={e=>setAddName(e.target.value)} placeholder={language==='bn'?'নাম (যেমন: দাদা, মামা)':'Name (e.g. Dada, Mama)'} style={inp} onFocus={onF} onBlur={onB}/>
                <input value={addPhone} onChange={e=>setAddPhone(e.target.value)} placeholder="+880 1700 000000" type="tel" style={inp} onFocus={onF} onBlur={onB}/>
                <input value={addLoc} onChange={e=>setAddLoc(e.target.value)} placeholder={language==='bn'?'জেলা / উপজেলা':'District / Upazila'} style={inp} onFocus={onF} onBlur={onB}/>
                <div style={{display:'flex',gap:8}}>
                  <button onClick={()=>setShowAdd(false)} className="btn-outline" style={{flex:1,fontSize:13,minHeight:44}}>{language==='bn'?'বাতিল':'Cancel'}</button>
                  <button onClick={addMember} disabled={!addName.trim()} className="btn-primary" style={{flex:1,fontSize:13,minHeight:44}}>{language==='bn'?'যোগ করুন':'Add'}</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <nav className="bottom-nav">
        {[{href:'/',icon:'🏠',en:'Home',bn:'হোম'},{href:'/dashboard',icon:'📊',en:'Dashboard',bn:'ড্যাশবোর্ড'},{href:'/map',icon:'🗺️',en:'Map',bn:'মানচিত্র'},{href:'/floodgpt',icon:'💬',en:'AI',bn:'AI'},{href:'/emergency',icon:'🚨',en:'SOS',bn:'SOS'}].map(item=>(
          <Link key={item.href} href={item.href} className="bottom-nav-item">
            <span className="nav-icon">{item.icon}</span>{language==='bn'?item.bn:item.en}
          </Link>
        ))}
      </nav>
    </div>
  )
}
