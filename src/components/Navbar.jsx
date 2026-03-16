import { useState } from 'react'

const navLinks = ['Home','Fan Box','Concealed Box','Modular Box','Junction Box',
  'MCB Distribution Box','Kitkat Fuses','LED Lights','Appliances','Change Over Switch','About Us']

export default function Navbar() {
  const [active, setActive] = useState('Home')
  const [cart] = useState(0)

  return (
    <nav style={{background:'#fff',borderBottom:'2px solid #e8e8e8',position:'sticky',top:0,zIndex:100}}>
      {/* Top Row */}
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 32px',gap:16}}>
        {/* Logo */}
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <div style={{background:'#c0392b',color:'white',width:40,height:40,display:'flex',alignItems:'center',justifyContent:'center',fontSize:18,fontWeight:800,borderRadius:6}}>S</div>
          <div>
            <div style={{fontSize:18,fontWeight:700,color:'#c0392b'}}>SRV Electricals</div>
            <div style={{fontSize:10,color:'#888',letterSpacing:2}}>QUALITY ELECTRICAL PRODUCTS</div>
          </div>
        </div>
        {/* Search */}
        <div style={{flex:1,maxWidth:480,display:'flex',border:'1.5px solid #ddd',borderRadius:6,overflow:'hidden'}}>
          <input placeholder="Search for Fan Box, Fuses, LED Lights..." style={{flex:1,border:'none',padding:'9px 14px',fontSize:14,outline:'none'}}/>
          <button style={{background:'#c0392b',color:'white',border:'none',padding:'9px 16px',cursor:'pointer'}}>🔍</button>
        </div>
        {/* Actions */}
        <div style={{display:'flex',alignItems:'center',gap:20}}>
          <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:2,cursor:'pointer',fontSize:11,color:'#555'}}>
            <span style={{fontSize:20}}>👤</span>Login
          </div>
          <button style={{background:'#c0392b',color:'white',border:'none',padding:'9px 20px',borderRadius:6,fontSize:13,fontWeight:600,cursor:'pointer'}}>
            🛒 Cart ({cart})
          </button>
        </div>
      </div>
      {/* Menu Bar */}
      <div style={{background:'#1a1a1a',padding:'0 32px',display:'flex',overflowX:'auto'}}>
        {navLinks.map(link => (
          <a key={link} onClick={()=>setActive(link)} href="#"
            style={{color: active===link ? '#f5a623' : '#ddd',textDecoration:'none',fontSize:13,fontWeight:500,padding:'12px 18px',whiteSpace:'nowrap',borderBottom: active===link ? '2px solid #f5a623' : '2px solid transparent'}}>
            {link}
          </a>
        ))}
      </div>
    </nav>
  )
}