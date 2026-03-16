const services = [
  { icon:'🏠', title:'Residential Wiring', desc:'New home wiring and upgrades' },
  { icon:'🏭', title:'Industrial Work', desc:'Factory electrical installation' },
  { icon:'🔌', title:'Panel Upgrades', desc:'Switchboard and panel upgrades' },
  { icon:'🌞', title:'Solar Installation', desc:'Solar panel and grid connection' },
  { icon:'🚨', title:'Emergency Repairs', desc:'24/7 fault detection & repair' },
  { icon:'💡', title:'Lighting Solutions', desc:'LED and smart lighting setup' },
]

function Services() {
  return (
    <section id="services" style={{padding:'60px 32px', textAlign:'center'}}>
      <h2 style={{fontSize:'30px', marginBottom:'8px'}}>Our Services</h2>
      <p style={{color:'#888', marginBottom:'36px'}}>Complete electrical solutions for every need</p>
      <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(180px, 1fr))', gap:'20px', maxWidth:'900px', margin:'0 auto'}}>
        {services.map((s,i) => (
          <div key={i} style={{background:'white', border:'1px solid #eee', borderRadius:'10px', padding:'24px', boxShadow:'0 2px 8px rgba(0,0,0,0.05)'}}>
            <div style={{fontSize:'32px', marginBottom:'12px'}}>{s.icon}</div>
            <h3 style={{marginBottom:'8px'}}>{s.title}</h3>
            <p style={{fontSize:'13px', color:'#666'}}>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
export default Services