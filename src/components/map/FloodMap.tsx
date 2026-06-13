'use client'
import { useEffect, useRef } from 'react'
import { useStore } from '@/store/hydronova'

const ZONES = [
  { name:'Sylhet Haor', nameBn:'সিলেট হাওর', lat:24.89, lng:91.87, risk:'high', r:35000 },
  { name:'Sunamganj', nameBn:'সুনামগঞ্জ', lat:24.88, lng:91.40, risk:'high', r:28000 },
  { name:'Netrokona', nameBn:'নেত্রকোণা', lat:24.87, lng:90.77, risk:'moderate', r:22000 },
  { name:'Mymensingh', nameBn:'ময়মনসিংহ', lat:24.75, lng:90.40, risk:'moderate', r:18000 },
  { name:'Sirajganj', nameBn:'সিরাজগঞ্জ', lat:24.45, lng:89.71, risk:'moderate', r:16000 },
  { name:'Dhaka', nameBn:'ঢাকা', lat:23.81, lng:90.41, risk:'safe', r:14000 },
  { name:'Chittagong', nameBn:'চট্টগ্রাম', lat:22.33, lng:91.83, risk:'safe', r:12000 },
]
const RIVERS = [
  { name:'Brahmaputra', nameBn:'ব্রহ্মপুত্র', level:8.2, danger:8.5, color:'#0ea5e9', pts:[[25.2,89.8],[24.8,89.9],[24.2,90.0],[23.7,90.1]] as [number,number][] },
  { name:'Padma', nameBn:'পদ্মা', level:7.1, danger:9.0, color:'#38bdf8', pts:[[24.4,88.6],[23.8,89.2],[23.5,90.0],[23.2,90.5]] as [number,number][] },
  { name:'Meghna', nameBn:'মেঘনা', level:5.8, danger:8.0, color:'#7dd3fc', pts:[[24.8,91.0],[24.2,91.0],[23.5,90.8],[22.9,90.9]] as [number,number][] },
  { name:'Surma', nameBn:'সুরমা', level:6.4, danger:7.0, color:'#0ea5e9', pts:[[24.9,91.6],[24.9,91.9],[24.8,92.1]] as [number,number][] },
]
const SHELTERS = [
  { name:'Sylhet Govt School', nameBn:'সিলেট সরকারি স্কুল', lat:24.899, lng:91.871, cap:850, open:true },
  { name:'Sunamganj Cyclone Center', nameBn:'সুনামগঞ্জ ঘূর্ণিঝড় কেন্দ্র', lat:24.878, lng:91.399, cap:1200, open:true },
  { name:'Netrokona Shelter', nameBn:'নেত্রকোণা বন্যা আশ্রয়', lat:24.870, lng:90.727, cap:900, open:true },
]
const RC: Record<string,string> = { high:'#ef4444', moderate:'#f59e0b', safe:'#22c55e' }

export default function FloodMap({ fullscreen=false }: { fullscreen?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const inst = useRef<any>(null)
  const { language } = useStore()

  useEffect(() => {
    if (typeof window === 'undefined' || !ref.current || inst.current) return

    // Load leaflet from CDN (already in layout head)
    const init = () => {
      const L = (window as any).L
      if (!L) { setTimeout(init, 200); return }

      try {
        delete L.Icon.Default.prototype._getIconUrl
        L.Icon.Default.mergeOptions({
          iconRetinaUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
          iconUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
          shadowUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        })
        const map = L.map(ref.current, { center:[23.9,90.4], zoom:7, zoomControl:true, attributionControl:false })
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution:'© OpenStreetMap', maxZoom:19 }).addTo(map)

        ZONES.forEach(z => {
          const c = RC[z.risk]
          L.circle([z.lat,z.lng], { radius:z.r, color:c, fillColor:c, fillOpacity:z.risk==='high'?0.22:z.risk==='moderate'?0.13:0.07, weight:1.5 })
            .addTo(map).bindPopup(`<div style="font-family:sans-serif;padding:2px"><b style="font-size:13px">${language==='bn'?z.nameBn:z.name}</b><br><span style="font-size:11px;color:#94a3b8">Risk: <span style="color:${c};font-weight:700">${z.risk.toUpperCase()}</span></span></div>`)
        })

        RIVERS.forEach(r => {
          L.polyline(r.pts, { color:r.color, weight:r.level/r.danger>0.9?4:3, opacity:0.85 })
            .addTo(map).bindPopup(`<div style="font-family:sans-serif;padding:2px"><b style="font-size:13px">${language==='bn'?r.nameBn:r.name}</b><br><span style="font-size:11px;color:#94a3b8">${r.level}m / Danger: ${r.danger}m</span></div>`)
        })

        SHELTERS.forEach(s => {
          const icon = L.divIcon({ className:'', html:`<div style="width:24px;height:24px;border-radius:50%;background:${s.open?'#22c55e':'#64748b'};border:2px solid white;display:flex;align-items:center;justify-content:center;font-size:12px;box-shadow:0 2px 8px rgba(0,0,0,.3)">🏫</div>`, iconSize:[24,24], iconAnchor:[12,12] })
          L.marker([s.lat,s.lng], { icon })
            .addTo(map).bindPopup(`<div style="font-family:sans-serif;padding:2px"><b style="font-size:13px">${language==='bn'?s.nameBn:s.name}</b><br><span style="font-size:11px;color:#94a3b8">Capacity: ${s.cap.toLocaleString()}</span><br><span style="font-size:11px;font-weight:700;color:${s.open?'#22c55e':'#64748b'}">${s.open?'✓ Open':'✗ Closed'}</span></div>`)
        })

        inst.current = map
      } catch (e) {
        console.error('Map init error:', e)
      }
    }

    // Small delay so DOM is ready
    setTimeout(init, 100)

    return () => {
      if (inst.current) { try { inst.current.remove() } catch {} inst.current = null }
    }
  }, [])

  return (
    <div ref={ref} style={{
      width: '100%',
      height: fullscreen ? 'calc(100dvh - 112px)' : '100%',
      minHeight: 220,
      borderRadius: 12,
      background: '#020d1a',
    }} />
  )
}
