export default function Features() {
  const items = [
    { icon: '🚚', title: 'Free Shipping', sub: 'On orders above ₹999' },
    { icon: '✅', title: 'IS Certified Products', sub: 'Quality you can trust' },
    { icon: '🔄', title: 'Easy Returns', sub: '7-day return policy' },
    { icon: '📞', title: '24/7 Support', sub: '+91-70095-24322' },
  ]
  return (
    <div style={{background:'white',display:'grid',gridTemplateColumns:'repeat(4,1fr)',borderBottom:'1px solid #eee'}}>
      {items.map((item, i) => (
        <div key={i} style={{display:'flex',alignItems:'center',gap:14,padding:'16px 20px',borderRight: i<3 ? '1px solid #eee' : 'none'}}>
          <span style={{fontSize:28}}>{item.icon}</span>
          <div>
            <strong style={{display:'block',fontSize:14,fontWeight:600,color:'#222'}}>{item.title}</strong>
            <span style={{fontSize:12,color:'#888'}}>{item.sub}</span>
          </div>
        </div>
      ))}
    </div>
  )
}