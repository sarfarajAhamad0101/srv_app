import { useState, useEffect } from 'react'

const slides = [
  { tag:'Best Seller', title:'Premium Fan Box & Junction Boxes', titleSpan:'Fan Box', desc:'High-quality electrical boxes for residential and commercial use. IS-certified, durable, multiple sizes.' },
  { tag:'New Arrival', title:'Change Over Switches — 100A FP', titleSpan:'Change Over', desc:'Reliable change over switches for smooth power transfer. Manual and automatic variants available.' },
  { tag:'Popular', title:'LED Flood Lights & Downlighters', titleSpan:'Downlighters', desc:'Energy-efficient LED lighting solutions for homes, factories and outdoor spaces.' },
]

export default function HeroSlider() {
  const [cur, setCur] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCur(c => (c+1) % slides.length), 3500)
    return () => clearInterval(t)
  }, [])

  const s = slides[cur]

  return (
    <div style={{background:'linear-gradient(120deg,#1a1a1a,#2c2c2c,#1a1a1a)',minHeight:360,display:'flex',alignItems:'center',padding:'50px 40px',position:'relative'}}>
      <div style={{maxWidth:520}}>
        <div style={{background:'#c0392b',color:'white',fontSize:11,fontWeight:700,padding:'4px 12px',letterSpacing:2,textTransform:'uppercase',display:'inline-block',marginBottom:16}}>
          {s.tag}
        </div>
        <h1 style={{fontSize:44,fontWeight:800,color:'white',lineHeight:1.1,marginBottom:14}}>
          {s.title.split(s.titleSpan).map((part, i) => (
            <span key={i}>{part}{i===0 && <span style={{color:'#f5a623'}}>{s.titleSpan}</span>}</span>
          ))}
        </h1>
        <p style={{color:'#aaa',fontSize:15,lineHeight:1.7,marginBottom:28}}>{s.desc}</p>
        <div style={{display:'flex',gap:12}}>
          <button style={{background:'#c0392b',color:'white',border:'none',padding:'12px 28px',fontWeight:700,fontSize:14,cursor:'pointer',borderRadius:4}}>Shop Now</button>
          <button style={{background:'transparent',color:'white',border:'2px solid rgba(255,255,255,0.3)',padding:'12px 28px',fontWeight:600,fontSize:14,cursor:'pointer',borderRadius:4}}>View Catalogue</button>
        </div>
      </div>
      {/* Dots */}
      <div style={{position:'absolute',bottom:16,left:'50%',transform:'translateX(-50%)',display:'flex',gap:8}}>
        {slides.map((_,i) => (
          <div key={i} onClick={()=>setCur(i)}
            style={{width:8,height:8,borderRadius:'50%',background: i===cur ? '#f5a623' : 'rgba(255,255,255,0.3)',cursor:'pointer'}}/>
        ))}
      </div>
    </div>
  )
}