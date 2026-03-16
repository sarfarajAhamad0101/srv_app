export default function Footer() {
  const cats = ['MCB Distribution Box','Module Box','Concealed Box','LED Downlighters','LED Flood Lights','Door Bell','Junction Box','Kitkat Fuses']
  const info = ['About Us','Contact Us','Terms & Conditions','Return Policy','Privacy Policy','Shipping Policy']

  return (
    <footer style={{background:'#111',color:'#aaa'}}>
      <div style={{display:'grid',gridTemplateColumns:'2fr 1fr 1fr 1fr',gap:36,padding:'48px 32px 36px',borderBottom:'1px solid #222'}}>
        <div>
          <div style={{color:'#c0392b',fontSize:20,fontWeight:700,marginBottom:12}}>SRV Electricals</div>
          <p style={{fontSize:13,lineHeight:1.8,marginBottom:16}}>SRV Electricals delivers top-quality electrical products trusted by businesses across India.</p>
          <div style={{fontSize:13,lineHeight:2}}>
            <div><strong style={{color:'white'}}>Address:</strong> Nangal Kalan Road, Village Jawaharke, Mansa, Punjab – 151505</div>
            <div><strong style={{color:'white'}}>Phone:</strong> +91-70095-24322</div>
            <div><strong style={{color:'white'}}>Email:</strong> munish.srv163@gmail.com</div>
          </div>
        </div>
        <div>
          <h4 style={{color:'white',fontSize:13,fontWeight:600,textTransform:'uppercase',letterSpacing:1,marginBottom:16}}>Categories</h4>
          <ul style={{listStyle:'none'}}>
            {cats.map((c,i) => <li key={i} style={{fontSize:13,padding:'4px 0',cursor:'pointer'}}>{c}</li>)}
          </ul>
        </div>
        <div>
          <h4 style={{color:'white',fontSize:13,fontWeight:600,textTransform:'uppercase',letterSpacing:1,marginBottom:16}}>Information</h4>
          <ul style={{listStyle:'none'}}>
            {info.map((c,i) => <li key={i} style={{fontSize:13,padding:'4px 0',cursor:'pointer'}}>{c}</li>)}
          </ul>
        </div>
        <div>
          <h4 style={{color:'white',fontSize:13,fontWeight:600,textTransform:'uppercase',letterSpacing:1,marginBottom:16}}>Follow Us</h4>
          <ul style={{listStyle:'none'}}>
            <li style={{fontSize:13,padding:'4px 0',cursor:'pointer'}}>📷 Instagram</li>
            <li style={{fontSize:13,padding:'4px 0',cursor:'pointer'}}>👍 Facebook</li>
            <li style={{fontSize:13,padding:'4px 0',cursor:'pointer'}}>▶️ YouTube</li>
          </ul>
          <div style={{marginTop:20}}>
            <h4 style={{color:'white',fontSize:13,fontWeight:600,textTransform:'uppercase',letterSpacing:1,marginBottom:10}}>Newsletter</h4>
            <div style={{display:'flex',gap:8}}>
              <input type="email" placeholder="Your email" style={{flex:1,padding:'8px 10px',border:'1px solid #333',background:'#1a1a1a',color:'white',fontSize:12,borderRadius:4,outline:'none'}}/>
              <button style={{background:'#c0392b',color:'white',border:'none',padding:'8px 12px',borderRadius:4,cursor:'pointer',fontSize:12}}>Go</button>
            </div>
          </div>
        </div>
      </div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 32px',fontSize:12,color:'#444'}}>
        <span>© 2026 SRV Electricals, Mansa. All Rights Reserved.</span>
        <div style={{display:'flex',gap:8}}>
          {['VISA','MC','AMEX'].map(p => <div key={p} style={{background:'#222',padding:'4px 10px',borderRadius:4,fontSize:11,color:'#888'}}>{p}</div>)}
        </div>
      </div>
    </footer>
  )
}