import { NextRequest, NextResponse } from 'next/server'
export const runtime = 'edge'

const MOCK = [
  {id:'r1',type:'flooding',location:{lat:24.89,lng:91.87,label_en:'Sylhet — Jaintapur',label_bn:'সিলেট — জৈন্তাপুর'},description_en:'Road to market flooded. Knee-high water.',description_bn:'বাজারের রাস্তা ডুবে গেছে।',verification_status:'verified',upvotes:12,satellite_confirmed:false,created_at:new Date(Date.now()-14*60000).toISOString()},
  {id:'r2',type:'bridge_submerged',location:{lat:24.87,lng:90.77,label_en:'Netrokona — Khaliajuri',label_bn:'নেত্রকোণা — খালিয়াজুরি'},description_en:'Bridge submerged. Community at school.',description_bn:'সেতু তলিয়ে গেছে।',verification_status:'pending',upvotes:7,satellite_confirmed:false,created_at:new Date(Date.now()-38*60000).toISOString()},
  {id:'r3',type:'evacuation_needed',location:{lat:24.88,lng:91.40,label_en:'Sunamganj — Tahirpur',label_bn:'সুনামগঞ্জ — তাহিরপুর'},description_en:'Haor flooded. 4 families stranded.',description_bn:'হাওর প্লাবিত। ৪ পরিবার আটকা।',verification_status:'verified',upvotes:24,satellite_confirmed:true,created_at:new Date(Date.now()-62*60000).toISOString()},
]

export async function GET() {
  return NextResponse.json({ status:'success', data:MOCK, total:MOCK.length })
}

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { type, location, description_en, description_bn } = body
  if (!type||!location||(!description_en&&!description_bn)) {
    return NextResponse.json({status:'error',message:'Missing fields'},{status:400})
  }
  return NextResponse.json({
    status:'success',
    data:{ id:`r${Date.now()}`, type, location, description_en, description_bn, verification_status:'pending', upvotes:0, satellite_confirmed:false, created_at:new Date().toISOString() },
    message_en:'Report submitted. Will appear after verification.',
    message_bn:'রিপোর্ট জমা হয়েছে। যাচাই করার পর দেখা যাবে।',
  })
}
