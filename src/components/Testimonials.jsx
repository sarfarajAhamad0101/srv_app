const reviews = [
  { initial:'A', name:'Amit Sons', loc:'Ganganagar, Proprietor', text:'SRV Electricals has been our go-to partner for over 3 years. Quality products, timely delivery, and excellent support. Highly recommended!' },
  { initial:'U', name:'United Electric Store', loc:'Jalandhar, Proprietor', text:'Their product quality and professional approach make them stand out. Deliveries are always on time. We truly value this partnership.' },
  { initial:'M', name:'Mahadevi Enterprises', loc:'Jaipur, Director', text:'Wide product range, competitive pricing, and excellent customer service. SRV Electricals has consistently met our expectations.' },
]

export default function Testimonials() {
  return (
    <section style={{background:'#1a1a1a',padding:'48px 32px'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:28}}>
        <div>
          <h2 style={{fontSize:22,fontWeight:700,color:'white'}}>Trusted by Businesses Across India</h2>
          <p style={{color:'#666',fontSize:14,marginTop:4}}>What our customers say about us</p>
        </div>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:20}}>
        {reviews.map((r,i) => (
          <div key={i} style={{background:'#252525',borderRadius:10,padding:24,border:'1px solid #333'}}>
            <div style={{color:'#f5a623',fontSize:14,marginBottom:12}}>★★★★★</div>
            <p style={{color:'#bbb',fontSize:14,lineHeight:1.7,marginBottom:18,fontStyle:'italic'}}>"{r.text}"</p>
            <div style={{display:'flex',alignItems:'center',gap:12}}>
              <div style={{width:40,height:40,background:'#c0392b',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',color:'white',fontWeight:700,fontSize:14}}>{r.initial}</div>
              <div>
                <div style={{fontWeight:600,fontSize:14,color:'white'}}>{r.name}</div>
                <div style={{fontSize:12,color:'#666'}}>{r.loc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}