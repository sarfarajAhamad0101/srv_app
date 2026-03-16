import { categories } from '../data/categories'

export default function Categories() {
  return (
    <section style={{padding:'48px 32px',background:'#f5f5f5'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:28}}>
        <div>
          <h2 style={{fontSize:22,fontWeight:700,color:'#1a1a1a'}}>Popular Categories</h2>
          <p style={{color:'#888',fontSize:14,marginTop:4}}>Browse our wide range of electrical product categories</p>
        </div>
        <a href="#" style={{color:'#c0392b',fontSize:13,fontWeight:600}}>View All →</a>
      </div>
      <div style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:16}}>
        {categories.map((c,i) => (
          <div key={i} style={{background:'white',borderRadius:10,padding:'20px 14px',textAlign:'center',cursor:'pointer',border:'1.5px solid #eee',transition:'all 0.25s'}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor='#c0392b';e.currentTarget.style.transform='translateY(-3px)'}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor='#eee';e.currentTarget.style.transform='none'}}>
            <div style={{width:64,height:64,margin:'0 auto 12px',background:'#fff5f5',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:28}}>{c.icon}</div>
            <h4 style={{fontSize:13,fontWeight:600,color:'#222',marginBottom:4}}>{c.name}</h4>
            <span style={{fontSize:11,color:'#999'}}>{c.count} Items</span>
          </div>
        ))}
      </div>
    </section>
  )
}