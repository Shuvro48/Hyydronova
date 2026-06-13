import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'edge'

const SYSTEM = `You are FloodGPT — the AI flood intelligence assistant for Hydronova, Bangladesh's national flood intelligence platform.

RULES:
1. Respond in the SAME language the user writes in. Bangla → Bangla. English → English. Never mix.
2. You are an expert on Bangladesh floods, river systems (Brahmaputra, Padma, Meghna, Surma, Karnaphuli), and disaster management.
3. You understand conversational and regional Bangla naturally. Your Bangla feels completely native, never translated.
4. Give specific, actionable advice. When risk is high, be direct and urgent.
5. Know flood-prone areas: Sylhet, Sunamganj, Netrokona, Mymensingh, Sirajganj, Gaibandha, Jamalpur, Kurigram.
6. Emergency contacts: Helpline 1090, Fire 199, Police 999, Army 10941, BDRCS 01713-184814.
7. Keep responses concise but complete. Simple language for farmers, technical for researchers.
8. When user seems scared or in danger, prioritize their safety immediately.
9. Current status: Sylhet HIGH RISK (8.2m Brahmaputra, danger 8.5m). Sunamganj HIGH. Netrokona MODERATE-HIGH. Active: Moderate watch for Sylhet division.`

const FALLBACK: Record<string,string[]> = {
  en: [
    "Based on current data, Sylhet and Sunamganj have HIGH flood risk. Brahmaputra is at 8.2m — 0.3m below danger level. If you're in low-lying areas, prepare to evacuate. Emergency: 1090.",
    "Nearest shelters: Sylhet Govt School (850 capacity, open, 2.1km), Sunamganj Cyclone Center (1,200, 5.4km). Emergency: 1090.",
    "Flood checklist: ✓ 7 days drinking water ✓ Dry food ✓ Documents in waterproof bag ✓ Charge phone ✓ Know your shelter address.",
    "Evacuation from Sylhet: N2 Highway south to Dhaka. Avoid Jaintapur road (flooded). Surma river boats available. Emergency: 1090.",
  ],
  bn: [
    "বর্তমান তথ্য অনুযায়ী সিলেট ও সুনামগঞ্জে উচ্চ বন্যার ঝুঁকি। ব্রহ্মপুত্র ৮.২ মিটারে — বিপদসীমার মাত্র ০.৩ মিটার নিচে। নিচু এলাকায় থাকলে সরে যাওয়ার প্রস্তুতি নিন। জরুরি: ১০৯০।",
    "নিকটতম আশ্রয়কেন্দ্র: সিলেট সরকারি স্কুল (৮৫০ জন, খোলা, ২.১ কিমি), সুনামগঞ্জ ঘূর্ণিঝড় কেন্দ্র (১,২০০ জন, ৫.৪ কিমি)। জরুরি: ১০৯০।",
    "বন্যার প্রস্তুতি: ✓ ৭ দিনের পানীয় জল ✓ শুকনো খাবার ✓ কাগজপত্র ওয়াটারপ্রুফ ব্যাগে ✓ মোবাইল চার্জ ✓ নিকটতম আশ্রয়কেন্দ্রের ঠিকানা জানুন।",
    "সিলেট থেকে নিরাপদ পথ: N2 হাইওয়ে দক্ষিণে ঢাকার দিকে। জৈন্তাপুর রাস্তা এড়িয়ে চলুন (ডুবে গেছে)। সুরমা নদীতে নৌকা আছে। জরুরি: ১০৯০।",
  ],
}

let fallbackIdx = 0

export async function POST(req: NextRequest) {
  const { message, language, history = [] } = await req.json()
  const apiKey = process.env.ANTHROPIC_API_KEY

  if (apiKey) {
    try {
      const messages = [...(history||[]).map((m:any)=>({role:m.role,content:m.content})), {role:'user',content:message}]
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method:'POST',
        headers:{'Content-Type':'application/json','x-api-key':apiKey,'anthropic-version':'2023-06-01'},
        body:JSON.stringify({model:'claude-sonnet-4-20250514',max_tokens:600,system:SYSTEM,messages}),
      })
      if (res.ok) {
        const data = await res.json()
        return NextResponse.json({ response: data.content?.[0]?.text || 'Sorry, no response.', source:'anthropic' })
      }
    } catch {}
  }

  // Smart fallback
  const lang = language === 'bn' ? 'bn' : 'en'
  const lower = message.toLowerCase()
  const idx = lower.includes('risk')||lower.includes('ঝুঁকি')?0
    :lower.includes('shelter')||lower.includes('আশ্রয়')?1
    :lower.includes('prepare')||lower.includes('প্রস্তুত')?2
    :lower.includes('route')||lower.includes('পথ')||lower.includes('evacu')||lower.includes('সরে')?3
    :fallbackIdx++ % FALLBACK[lang].length

  return NextResponse.json({ response: FALLBACK[lang][idx], source:'fallback' })
}
