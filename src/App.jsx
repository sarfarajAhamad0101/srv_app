import { useState, useEffect } from 'react'
import './App.css'

const NAV_LINKS = [
  'Home','About Us','Fan Box','Concealed Box','Modular Box',
  'Junction Box','MCB Distribution Box','Change Over Switch',
  'Appliances','Door Bell'
]

const OTHER_PRODUCTS = [
  'Room Heater','Accessories','Bus Bar Distribution Box',
  'CFL Downlighters','Domestic Water Pump Starter','Door Bell',
  'Enshield Block Set','Kitkat Fuses','LED Downlighters',
  'LED Flood Lights','Main Switch Rewirable','PVC Casing Batten',
  'Reversing Switch','Ventoguard','Outdoor Lights'
]

const SLIDES = [
  'https://srvelectricals.com/cdn/shop/files/final_VS_Website_Poster_jpg.jpg?v=1773482042&width=1600',
  'https://srvelectricals.com/cdn/shop/files/Website_Poster_3_73fa5f99-860c-4f0c-8281-f7b3db9b3ecb.jpg?v=1744289224&width=1600',
  'https://srvelectricals.com/cdn/shop/files/Website_Poster_4_bb64058b-ed4a-4459-8693-bbd28e5fe6c7.jpg?v=1744289248&width=1600',
  'https://srvelectricals.com/cdn/shop/files/VENT_-_Website_Poster_jpg.jpg?v=1773474338&width=1600',
  'https://srvelectricals.com/cdn/shop/files/Website_Poster_5_0d535bef-01c0-479e-aef3-8ab3053ed7aa.jpg?v=1744289282&width=1600',
  'https://srvelectricals.com/cdn/shop/files/Website_Poster_2_fb698e10-3808-44f0-817b-233884bdb8c7.jpg?v=1744289307&width=1600',
]

const CATEGORIES = [
  { img:'https://srvelectricals.com/cdn/shop/files/LED-Combo-7w_0ea241ea-e597-4f4a-a3b2-dd72373eb0a6.png?v=1756461332&width=300', name:'LED Downlighters', count:1 },
  { img:'https://srvelectricals.com/cdn/shop/files/F8_3_18-40.png?v=1757426631&width=300', name:'Fan Box', count:3 },
  { img:'https://srvelectricals.com/cdn/shop/files/HeatBlowerM2_04f122c9-0cc4-4df8-a422-cd731205da85.png?v=1772694634&width=300', name:'Appliances', count:14 },
  { img:'https://srvelectricals.com/cdn/shop/files/Bus-Bar-200A.png?v=1741847096&width=300', name:'Bus Bar Distribution Box', count:7 },
  { img:'https://srvelectricals.com/cdn/shop/files/Junction_Box_CNG.png?v=1757426491&width=300', name:'Junction Box', count:2 },
  { img:'https://srvelectricals.com/cdn/shop/files/Reversing-Switch-16A.png?v=1741847109&width=300', name:'Reversing Switch', count:1 },
  { img:'https://srvelectricals.com/cdn/shop/files/KIT-KAT-500A-Handle-T.png?v=1741846835&width=300', name:'Kitkat Fuses', count:10 },
  { img:'https://srvelectricals.com/cdn/shop/files/LED-Flood-Sleek-Group-50-100w.png?v=1741846636&width=300', name:'LED Flood Lights', count:2 },
  { img:'https://srvelectricals.com/cdn/shop/files/draw-mb.png?v=1741846331&width=300', name:'Modular Box', count:6 },
  { img:'https://srvelectricals.com/cdn/shop/files/Conc_Box_Jumbo_3.png?v=1757426570&width=300', name:'Concealed Box', count:4 },
]

const BEST_SELLERS = [
  { img:'https://srvelectricals.com/cdn/shop/files/FloodLightLense_533x.png?v=1757426472', name:'LED FLOOD LIGHT LENSE', price:'From Rs. 1,210.00', btn:'Select options' },
  { img:'https://srvelectricals.com/cdn/shop/files/AP-Turtle-Fan_533x.webp?v=1747938680', name:'KITCHEN FAN TURTLE', price:'Rs. 1,610.00', btn:'Add to cart' },
  { img:'https://srvelectricals.com/cdn/shop/files/ABS-Pump-Starter_533x.png?v=1741846666', name:'DOMESTIC SUBMERSIBLE PUMP STARTER', price:'From Rs. 455.00', btn:'Select options' },
  { img:'https://srvelectricals.com/cdn/shop/files/CO_100A_415V_533x.png?v=1757426520', name:'CHANGE OVER 100A FP', price:'Rs. 8,850.00', btn:'Add to cart' },
  { img:'https://srvelectricals.com/cdn/shop/files/ACO_100A_FP_533x.png?v=1757426480', name:'AUTOMATIC CHANGE OVER 100A TP', price:'Rs. 23,755.00', btn:'Add to cart' },
]

const FEATURED = [
  { img:'https://srvelectricals.com/cdn/shop/files/3x3_021c11f8-0018-42c5-b784-66aee90b7469_533x.png?v=1757426338', name:'MODULE BOX DRAWN RANGE', price:'From Rs. 52.00', btn:'Select options' },
  { img:'https://srvelectricals.com/cdn/shop/files/3x3_533x.png?v=1757426357', name:'MODULE BOX SUPER RANGE', price:'From Rs. 59.00', btn:'Select options' },
  { img:'https://srvelectricals.com/cdn/shop/files/FC_4_17-30_533x.png?v=1757426626', name:'FAN BOX 4" RANGE', price:'From Rs. 110.00', btn:'Select options' },
  { img:'https://srvelectricals.com/cdn/shop/files/Vento-Fresh_533x.png?v=1741846446', name:'VENTO FRESH EXHAUST FAN', price:'From Rs. 1,460.00', btn:'Select options' },
  { img:'https://srvelectricals.com/cdn/shop/files/Plasto-Fresh_533x.png?v=1741846438', name:'PLASTO FRESH EXHAUST FAN', price:'From Rs. 826.00', btn:'Select options' },
]

const TESTIMONIALS = [
  { title:'Why We Rely on SRV Electricals', name:'Amit Sons, Ganganagar', role:'Proprietor', text:"We've been working with SRV Electricals for over 3 years now, and their commitment to quality and timely delivery has always impressed us. Their range of electrical products is reliable, and the customer support is always prompt and helpful. Highly recommended!" },
  { title:'A Reliable Name in the Industry', name:'United Electric Store, Jalandhar', role:'Proprietor', text:"Working with SRV Electricals has been a great experience. Their product quality, consistency, and professional approach make them stand out in the market. Deliveries are always on time, and the team is supportive and responsive to our needs." },
  { title:'Reliable, Professional, and Efficient', name:'Mahadevi Enterprises, Jaipur', role:'Director', text:"SRV Electricals has been a dependable partner for our business. Their wide product range, competitive pricing, and excellent customer service have consistently met our expectations. Highly trustworthy and efficient!" },
  { title:'Consistency and Commitment That Stand Out', name:'Shree Balaji Enterprises, Sikar', role:'Director', text:"SRV Electricals has consistently delivered high-quality electrical products that meet our standards. Their timely deliveries, fair pricing, and supportive team make them a valuable partner in our business growth." },
]

const FOOTER_CATS = ['MCB Distribution Box','Module Box','Concealed Box','LED Downlighters','LED Flood Lights','Door Bell','Junction Box','Kitkat Fuses']
const FOOTER_INFO = ['About Us','Contact Us','Terms And Condition','Return Policy','Privacy Policy','Shipping Policy']

const RED = '#e63022'
const DARK = '#1a1a1a'
const GREY = '#f5f5f5'

export default function App() {
  const [slide, setSlide] = useState(0)
  const [cartCount] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [otherOpen, setOtherOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [email, setEmail] = useState('')

  useEffect(() => {
    const t = setInterval(() => setSlide(s => (s + 1) % SLIDES.length), 4000)
    return () => clearInterval(t)
  }, [])

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#fff', color: DARK }}>

      {/* ── ANNOUNCEMENT BAR ── */}
      <div style={{ background: RED, color: '#fff', textAlign: 'center', padding: '8px', fontSize: '13px' }}>
        🚚 Free Shipping on orders above ₹999 &nbsp;|&nbsp; Pan India Delivery &nbsp;|&nbsp; Call: +91-70095-24322
      </div>

      {/* ── HEADER ── */}
      <header style={{ background: '#fff', borderBottom: '1px solid #e0e0e0', position: 'sticky', top: 0, zIndex: 999 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '12px 24px' }}>

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: 'none', border: 'none', fontSize: '22px', cursor: 'pointer' }}>
            ☰
          </button>

          {/* ── LOGO (bilkul SRV jaisa) ── */}
          <a href="#" style={{ textDecoration: 'none', flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: '1' }}>
            {/* SRV-electricals text */}
            <div style={{ fontSize: '22px', fontWeight: '800', letterSpacing: '0.5px', lineHeight: '1.15' }}>
              <span style={{ color: RED }}>SRV</span>
              <span style={{ color: DARK }}>-electricals</span>
            </div>
            {/* Tagline neeche */}
            <div style={{
              fontSize: '8.5px',
              color: '#888',
              letterSpacing: '2px',
              textTransform: 'uppercase',
              fontWeight: '400',
              marginTop: '3px',
              whiteSpace: 'nowrap'
            }}>
              Always Improving Since 2000
            </div>
          </a>

          {/* Search */}
          <div style={{ flex: 1, display: 'flex', border: '1px solid #ccc', borderRadius: '4px', overflow: 'hidden', maxWidth: '520px' }}>
            <input placeholder="Search our store"
              style={{ flex: 1, padding: '9px 14px', border: 'none', outline: 'none', fontSize: '14px' }} />
            <button style={{ background: RED, color: '#fff', border: 'none', padding: '9px 16px', cursor: 'pointer', fontSize: '16px' }}>🔍</button>
          </div>

          {/* Cart */}
          <button onClick={() => setCartOpen(!cartOpen)}
            style={{ marginLeft: 'auto', background: 'none', border: '1px solid #ccc', borderRadius: '4px', padding: '8px 16px', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            🛒 {cartCount < 10 ? `0${cartCount}` : cartCount} items
          </button>
          <a href="#" style={{ fontSize: '13px', color: DARK }}>Log in</a>
        </div>

        {/* NAV MENU */}
        <nav style={{ background: '#fff', borderTop: '1px solid #eee', display: menuOpen ? 'block' : 'flex', flexWrap: 'wrap', padding: '0 16px' }}>
          {NAV_LINKS.map(l => (
            <a key={l} href="#"
              style={{ display: 'block', padding: '10px 14px', fontSize: '13px', color: DARK, fontWeight: '500', borderBottom: menuOpen ? '1px solid #eee' : 'none', textDecoration: 'none' }}>
              {l}
            </a>
          ))}
          <div style={{ position: 'relative' }}>
            <button onClick={() => setOtherOpen(!otherOpen)}
              style={{ background: 'none', border: 'none', padding: '10px 14px', fontSize: '13px', cursor: 'pointer', fontWeight: '500' }}>
              Other Product ▾
            </button>
            {otherOpen && (
              <div style={{ position: 'absolute', top: '100%', left: 0, background: '#fff', border: '1px solid #ddd', minWidth: '220px', zIndex: 999, boxShadow: '0 4px 16px rgba(0,0,0,0.1)' }}>
                {OTHER_PRODUCTS.map(p => (
                  <a key={p} href="#"
                    style={{ display: 'block', padding: '9px 16px', fontSize: '13px', color: DARK, borderBottom: '1px solid #f0f0f0', textDecoration: 'none' }}
                    onMouseEnter={e => e.target.style.background = '#f9f9f9'}
                    onMouseLeave={e => e.target.style.background = '#fff'}>
                    {p}
                  </a>
                ))}
              </div>
            )}
          </div>
        </nav>
      </header>

      {/* ── HERO SLIDER (Real SRV Banner Images) ── */}
      <div style={{ position: 'relative', background: '#000', lineHeight: 0, userSelect: 'none' }}>
        <img
          key={slide}
          src={SLIDES[slide]}
          alt={`Banner ${slide + 1}`}
          style={{ width: '100%', maxHeight: '540px', objectFit: 'cover', display: 'block' }}
          onError={e => { e.target.style.minHeight = '300px'; e.target.style.background = '#222' }}
        />

        {/* Left Arrow */}
        <button
          onClick={() => setSlide(s => (s - 1 + SLIDES.length) % SLIDES.length)}
          style={{
            position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(0,0,0,0.45)', color: '#fff', border: 'none',
            width: '40px', height: '40px', borderRadius: '50%',
            fontSize: '22px', cursor: 'pointer', lineHeight: '1', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
          ‹
        </button>

        {/* Right Arrow */}
        <button
          onClick={() => setSlide(s => (s + 1) % SLIDES.length)}
          style={{
            position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
            background: 'rgba(0,0,0,0.45)', color: '#fff', border: 'none',
            width: '40px', height: '40px', borderRadius: '50%',
            fontSize: '22px', cursor: 'pointer', lineHeight: '1', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
          ›
        </button>

        {/* Dots */}
        <div style={{ position: 'absolute', bottom: '14px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px' }}>
          {SLIDES.map((_, i) => (
            <span key={i} onClick={() => setSlide(i)}
              style={{
                width: '10px', height: '10px', borderRadius: '50%',
                background: i === slide ? '#fff' : 'rgba(255,255,255,0.4)',
                cursor: 'pointer', display: 'inline-block',
                border: '1.5px solid rgba(255,255,255,0.7)',
                transition: 'background 0.3s'
              }} />
          ))}
        </div>
      </div>

      {/* ── POPULAR CATEGORIES ── */}
      <div style={{ padding: '48px 32px', background: '#fff' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '700' }}>Popular Categories</h2>
          <a href="#" style={{ color: RED, fontSize: '13px', fontWeight: '600' }}>View all →</a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '16px' }}>
          {CATEGORIES.map((c, i) => (
            <a key={i} href="#"
              style={{ textAlign: 'center', border: '1px solid #eee', borderRadius: '8px', padding: '20px 12px', cursor: 'pointer', textDecoration: 'none', color: DARK }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 18px rgba(0,0,0,0.1)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
              <img src={c.img} alt={c.name}
                style={{ width: '80px', height: '80px', objectFit: 'contain', marginBottom: '10px' }}
                onError={e => { e.target.style.display = 'none' }} />
              <div style={{ fontWeight: '600', fontSize: '13px', marginBottom: '4px' }}>{c.name}</div>
              <div style={{ fontSize: '11px', color: '#888' }}>{c.count} Items</div>
            </a>
          ))}
        </div>
      </div>

      {/* ── BEST SELLERS ── */}
      <ProductSection title="Best Sellers" products={BEST_SELLERS} bg="#fff" />

      {/* ── PROMO BANNER ── */}
      <div style={{ lineHeight: 0 }}>
        <img
          src="https://srvelectricals.com/cdn/shop/files/Website_Poster_2.jpg?v=1742459365&width=1600"
          alt="Promo Banner"
          style={{ width: '100%', maxHeight: '280px', objectFit: 'cover', display: 'block' }}
          onError={e => { e.target.style.display = 'none' }}
        />
      </div>

      {/* ── FEATURED PRODUCTS ── */}
      <ProductSection title="Featured Products" products={FEATURED} bg={GREY} />

      {/* ── TAGLINE ── */}
      <div style={{ textAlign: 'center', padding: '32px', background: '#fff', fontSize: '15px', color: '#555', maxWidth: '700px', margin: '0 auto' }}>
        SRV Electricals delivers top-quality electronic products that consistently drive innovation and enhance the way we live, work, and connect with our surroundings.
      </div>

      {/* ── TESTIMONIALS ── */}
      <div style={{ background: GREY, padding: '48px 32px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: '700', textAlign: 'center', marginBottom: '32px' }}>
          Trusted by Businesses Across India
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', maxWidth: '900px', margin: '0 auto' }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: '8px', padding: '24px', border: '1px solid #eee' }}>
              <div style={{ fontWeight: '700', fontSize: '15px', marginBottom: '10px', color: RED }}>{t.title}</div>
              <p style={{ fontSize: '14px', color: '#555', lineHeight: '1.75', marginBottom: '16px', fontStyle: 'italic' }}>"{t.text}"</p>
              <div style={{ fontWeight: '700', fontSize: '13px' }}>{t.name}</div>
              <div style={{ fontSize: '12px', color: '#888' }}>{t.role}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── NEWSLETTER ── */}
      <div style={{ background: RED, padding: '36px 32px', textAlign: 'center' }}>
        <h3 style={{ color: '#fff', fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>Newsletter</h3>
        <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '14px', marginBottom: '20px' }}>
          Get regular updates on product additions and top picks.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <input value={email} onChange={e => setEmail(e.target.value)}
            placeholder="Enter your email"
            style={{ padding: '11px 18px', fontSize: '14px', border: 'none', outline: 'none', width: '280px', borderRadius: '4px 0 0 4px' }} />
          <button style={{ background: DARK, color: '#fff', border: 'none', padding: '11px 22px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', borderRadius: '0 4px 4px 0' }}>
            Subscribe
          </button>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer style={{ background: DARK, color: '#aaa', padding: '40px 32px 0' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '32px', maxWidth: '1100px', margin: '0 auto', paddingBottom: '36px', borderBottom: '1px solid #333' }}>

          {/* Brand */}
          <div>
            {/* Footer Logo — same style */}
            <div style={{ marginBottom: '14px' }}>
              <div style={{ fontWeight: '800', fontSize: '20px', lineHeight: '1.2' }}>
                <span style={{ color: RED }}>SRV</span>
                <span style={{ color: '#fff' }}>-electricals</span>
              </div>
              <div style={{ fontSize: '8.5px', color: '#666', letterSpacing: '2px', textTransform: 'uppercase', marginTop: '3px' }}>
                Always Improving Since 2000
              </div>
            </div>
            <p style={{ fontSize: '13px', lineHeight: '1.8', marginBottom: '16px' }}>
              SRV Electricals delivers top-quality electronic products. Trusted by businesses across India.
            </p>
            <div style={{ fontSize: '13px', lineHeight: '2.1' }}>
              <div><b style={{ color: '#fff' }}>Paul Electricals</b></div>
              <div>Nangal kalan road, Village Jawaharke, Mansa, Punjab - 151505</div>
              <div>Email: munish.srv163@gmail.com</div>
              <div>Phone: 91-70095-24322</div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              {[['📷','https://www.instagram.com/srvelectricals_11'],['👍','https://www.facebook.com/people/SRV-Electricals/61575756084140/'],['▶️','https://www.youtube.com/@SRVELECTRICALS-q6w']].map(([icon,href]) => (
                <a key={icon} href={href} target="_blank" rel="noreferrer"
                  style={{ background: '#333', width: '34px', height: '34px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px' }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: '700', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Categories</h4>
            <ul style={{ listStyle: 'none' }}>
              {FOOTER_CATS.map(c => (
                <li key={c} style={{ fontSize: '13px', padding: '4px 0', cursor: 'pointer' }}
                  onMouseEnter={e => e.target.style.color = '#fff'}
                  onMouseLeave={e => e.target.style.color = '#aaa'}>{c}</li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: '700', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Information</h4>
            <ul style={{ listStyle: 'none' }}>
              {FOOTER_INFO.map(c => (
                <li key={c} style={{ fontSize: '13px', padding: '4px 0', cursor: 'pointer' }}
                  onMouseEnter={e => e.target.style.color = '#fff'}
                  onMouseLeave={e => e.target.style.color = '#aaa'}>{c}</li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 style={{ color: '#fff', fontSize: '14px', fontWeight: '700', marginBottom: '16px', textTransform: 'uppercase', letterSpacing: '1px' }}>Newsletter</h4>
            <p style={{ fontSize: '13px', marginBottom: '12px' }}>Get regular updates on product additions and top picks.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input placeholder="Enter your email"
                style={{ padding: '9px 12px', fontSize: '13px', border: '1px solid #444', background: '#222', color: '#fff', outline: 'none', borderRadius: '3px' }} />
              <button style={{ background: RED, color: '#fff', border: 'none', padding: '9px', fontSize: '13px', fontWeight: '700', cursor: 'pointer', borderRadius: '3px' }}>Subscribe</button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ fontSize: '12px', color: '#555' }}>© 2026, SRV Electricals, Mansa</div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['American Express', 'Mastercard', 'Visa'].map(p => (
              <div key={p} style={{ background: '#fff', color: DARK, fontSize: '10px', fontWeight: '700', padding: '4px 8px', borderRadius: '3px' }}>{p}</div>
            ))}
          </div>
        </div>
      </footer>

      {/* ── CART DRAWER ── */}
      {cartOpen && (
        <div style={{ position: 'fixed', top: 0, right: 0, width: '360px', height: '100vh', background: '#fff', zIndex: 9999, boxShadow: '-4px 0 24px rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', borderBottom: '1px solid #eee' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Shopping Cart</h3>
            <button onClick={() => setCartOpen(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer' }}>✕</button>
          </div>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#888' }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>🛒</div>
            <p style={{ fontSize: '15px', fontWeight: '600', marginBottom: '6px' }}>Your cart is empty</p>
            <a href="#" onClick={() => setCartOpen(false)}
              style={{ color: RED, fontSize: '13px', marginTop: '10px', textDecoration: 'underline' }}>Continue shopping</a>
          </div>
          <div style={{ padding: '20px', borderTop: '1px solid #eee' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '14px' }}>
              <span style={{ fontWeight: '600' }}>Subtotal</span>
              <span style={{ fontWeight: '700' }}>Rs. 0.00</span>
            </div>
            <button style={{ width: '100%', background: RED, color: '#fff', border: 'none', padding: '13px', fontSize: '15px', fontWeight: '700', cursor: 'pointer', borderRadius: '4px' }}>
              Check out
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

/* ─── PRODUCT SECTION ── */
function ProductSection({ title, products, bg }) {
  return (
    <div style={{ padding: '48px 32px', background: bg }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: '700' }}>{title}</h2>
        <a href="#" style={{ color: RED, fontSize: '13px', fontWeight: '600' }}>View all →</a>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
        {products.map((p, i) => (
          <div key={i}
            style={{ background: '#fff', border: '1px solid #eee', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer' }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.09)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
            <div style={{ background: '#f9f9f9', height: '180px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
              <img src={p.img} alt={p.name}
                style={{ maxHeight: '140px', maxWidth: '100%', objectFit: 'contain' }}
                onError={e => { e.target.style.display = 'none' }} />
            </div>
            <div style={{ padding: '14px' }}>
              <h4 style={{ fontSize: '12px', fontWeight: '700', color: DARK, marginBottom: '8px', lineHeight: '1.4' }}>{p.name}</h4>
              <div style={{ fontSize: '14px', fontWeight: '700', color: DARK, marginBottom: '10px' }}>
                Sale price: <span style={{ color: RED }}>{p.price}</span>
              </div>
              <button style={{ width: '100%', background: RED, color: '#fff', border: 'none', padding: '9px', fontSize: '12px', fontWeight: '700', cursor: 'pointer', borderRadius: '3px' }}>
                {p.btn}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}