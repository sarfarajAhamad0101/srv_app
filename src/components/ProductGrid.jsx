export default function ProductGrid({ title, subtitle, products }) {
  return (
    <section style={{padding:'48px 32px',background:'white'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:28}}>
        <div>
          <h2 style={{fontSize:22,fontWeight:700,color:'#1a1a1a'}}>{title}</h2>
          <p style={{color:'#888',fontSize:14,marginTop:4}}>{subtitle}</p>
        </div>
        <a href="#" style={{color:'#c0392b',fontSize:13,fontWeight:600}}>View All →</a>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:20}}>
        {products.map(p => (
          <div key={p.id} style={{background:'white',borderRadius:10,overflow:'hidden',border:'1.5px solid #eee',transition:'all 0.25s',cursor:'pointer'}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor='#c0392b';e.currentTarget.style.transform='translateY(-3px)'}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor='#eee';e.currentTarget.style.transform='none'}}>
            <div style={{background:'#f9f9f9',height:180,display:'flex',alignItems:'center',justifyContent:'center',fontSize:54,position:'relative'}}>
              {p.icon}
              {p.badge && <div style={{position:'absolute',top:10,left:10,background:'#c0392b',color:'white',fontSize:10,fontWeight:700,padding:'3px 8px',borderRadius:3}}>{p.badge}</div>}
            </div>
            <div style={{padding:14}}>
              <h4 style={{fontSize:13,fontWeight:600,color:'#222',marginBottom:6,lineHeight:1.4}}>{p.name}</h4>
              <div style={{fontSize:16,fontWeight:700,color:'#c0392b',marginBottom:10}}>{p.price}</div>
              <button style={{width:'100%',background:'#1a1a1a',color:'white',border:'none',padding:9,fontSize:12,fontWeight:600,cursor:'pointer',borderRadius:4}}
                onMouseEnter={e=>e.target.style.background='#c0392b'}
                onMouseLeave={e=>e.target.style.background='#1a1a1a'}>
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}