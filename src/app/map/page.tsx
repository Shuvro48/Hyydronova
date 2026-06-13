'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useStore } from '@/store/hydronova'
import { tr } from '@/lib/i18n/translations'
import Link from 'next/link'
import dynamic from 'next/dynamic'
const FloodMap = dynamic(()=>import('@/components/map/FloodMap'),{ssr:false,loading:()=><div style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',fontSize:12,color:'#0ea5e9'}} className="pulse">Loading map…</div>})

export default function MapPage() {
  const { language, setLanguage } = useStore()
  const tx = tr(language)
  const [search, setSearch] = useState('')
  const [searched, setSearched] = useState(false)
  const [activeLayers, setActiveLayers] = useState(['rivers','zones','shelters'])
  const layers = [{id:'rivers',en:'Rivers',bn:'নদী'},{id:'zones',en:'Flood Zones',bn:'বন্যা এলাকা'},{id:'shelters',en:'Shelters',bn:'আশ্রয়'}]
  const toggle = (id:string) => setActiveLayers(p=>p.includes(id)?p.filter(x=>x!==id):[...p,id])
  const doSearch = () => { if(!search.trim())return; setSearched(true); setTimeout(()=>setSearched(false),2500) }
  return (
    <div style={{height:'100dvh',display:'flex',flexDirection:'column',background:'#020d1a',overflow:'hidden'}}>
      <nav className="nav" style={{flexShrink:0}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <Link href="/" style={{display:'flex',alignItems:'center',gap:8,textDecoration:'none'}}>
            <div style={{width:28,height:28,borderRadius:7,background:'linear-gradient(135deg,#0284c7,#0ea5e9)',display:'flex',alignItems:'center',justifyContent:'center',fontWeight:900,color:'white',fontSize:13}}>H</div>
          </Link>
          <span style={{color:'#334155'}}>/</span>
          <span style={{fontSize:12,color:'#64748b'}}>{tx.map.title}</span>
        </div>
        <div style={{display:'flex',borderRadius:7,overflow:'hidden',border:'1px solid rgba(14,165,233,0.25)',background:'rgba(10,45,77,0.8)'}}>
          {(['bn','en'] as const).map(l=><button key={l} onClick={()=>setLanguage(l)} style={{padding:'4px 9px',fontSize:10,fontWeight:700,border:'none',cursor:'pointer',fontFamily:'inherit',background:language===l?'#0ea5e9':'transparent',color:language===l?'white':'#64748b'}}>{l==='bn'?'বাং':'EN'}</button>)}
        </div>
      </nav>
      {/* Search */}
      <div style={{display:'flex',gap:8,padding:'8px 14px',background:'rgba(2,13,26,0.9)',borderBottom:'1px solid rgba(14,165,233,0.1)',flexShrink:0}}>
        <input value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>e.key==='Enter'&&doSearch()} placeholder={tx.map.search} className="input" style={{minHeight:40,fontSize:13}}/>
        <motion.button whileTap={{scale:.96}} onClick={doSearch} className="btn-primary" style={{minHeight:40,padding:'0 16px',fontSize:12,flexShrink:0}}>{language==='bn'?'খুঁজুন':'Search'}</motion.button>
      </div>
      {/* Layer toggles */}
      <div style={{display:'flex',gap:6,padding:'6px 14px',overflowX:'auto',flexShrink:0,scrollbarWidth:'none'}}>
        {layers.map(l=>(
          <button key={l.id} onClick={()=>toggle(l.id)} style={{flexShrink:0,padding:'4px 12px',borderRadius:99,fontSize:10,fontWeight:700,border:`1px solid ${activeLayers.includes(l.id)?'rgba(14,165,233,0.4)':'rgba(14,165,233,0.12)'}`,background:activeLayers.includes(l.id)?'rgba(14,165,233,0.12)':'transparent',color:activeLayers.includes(l.id)?'#38bdf8':'#64748b',cursor:'pointer',fontFamily:'inherit'}}>
            {language==='bn'?l.bn:l.en}
          </button>
        ))}
        <div style={{display:'flex',alignItems:'center',gap:5,padding:'4px 10px',borderRadius:99,background:'rgba(34,197,94,0.08)',border:'1px solid rgba(34,197,94,0.2)',fontSize:9,color:'#4ade80',fontWeight:700,flexShrink:0}}>
          <div className="pulse" style={{width:6,height:6,borderRadius:'50%',background:'#22c55e'}}/>LIVE
        </div>
      </div>
      {searched&&(
        <motion.div initial={{opacity:0,y:-6}} animate={{opacity:1,y:0}} style={{margin:'0 14px 4px',padding:'8px 12px',borderRadius:10,background:'rgba(14,165,233,0.06)',border:'1px solid rgba(14,165,233,0.2)',fontSize:11,color:'#38bdf8'}}>
          🔍 {language==='bn'?`"${search}" এর তথ্য লোড হচ্ছে…`:`Loading data for "${search}"…`}
        </motion.div>
      )}
      {/* Legend */}
      <div style={{display:'flex',gap:12,padding:'4px 14px',flexShrink:0}}>
        {[['#ef4444',language==='bn'?'উচ্চ ঝুঁকি':'High Risk'],['#f59e0b',language==='bn'?'মাঝারি':'Moderate'],['#22c55e',language==='bn'?'নিরাপদ':'Safe']].map(([c,l])=>(
          <div key={l} style={{display:'flex',alignItems:'center',gap:5,fontSize:9,color:'#64748b'}}>
            <div style={{width:8,height:8,borderRadius:'50%',background:c as string}}/>
            {l}
          </div>
        ))}
      </div>
      {/* Map */}
      <div style={{flex:1,padding:'0 14px 14px',minHeight:0}}>
        <div style={{height:'100%',borderRadius:14,overflow:'hidden',border:'1px solid rgba(14,165,233,0.15)'}}>
          <FloodMap fullscreen/>
        </div>
      </div>
    </div>
  )
}
