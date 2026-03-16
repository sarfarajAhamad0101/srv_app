function About() {
  return (
    <section id="about" style={{padding:'60px 32px', background:'#f9f9f9'}}>
      <h2 style={{textAlign:'center', fontSize:'30px', marginBottom:'36px'}}>About SRV Electrical</h2>
      <div style={{maxWidth:'800px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'40px', alignItems:'center'}}>
        <div style={{background:'#1a1a2e', borderRadius:'10px', height:'240px', display:'flex', alignItems:'center', justifyContent:'center', textAlign:'center', color:'#f5a623'}}>
          <div>
            <div style={{fontSize:'48px'}}>⚡</div>
            <p style={{color:'#aaa', marginTop:'8px'}}>SRV Electrical Team</p>
            <p style={{color:'#666', fontSize:'12px'}}>Ludhiana, Punjab</p>
          </div>
        </div>
        <div>
          <p style={{color:'#555', lineHeight:'1.8', marginBottom:'16px'}}>
            We are a trusted electrical contractor based in Ludhiana, Punjab, serving residential, commercial, and industrial clients with excellence and dedication since 2010.
          </p>
          <ul style={{listStyle:'none', padding:0}}>
            {['Licensed & Certified Electricians','Quality Materials Used','On-time Project Delivery','Free Site Inspection','Competitive Pricing'].map((item,i)=>(
              <li key={i} style={{padding:'4px 0', fontSize:'14px', color:'#555'}}>
                <span style={{color:'#f5a623', marginRight:'8px'}}>✓</span>{item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
export default About