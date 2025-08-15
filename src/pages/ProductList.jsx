
import React, { useState, useMemo } from 'react'
import { useStore } from '../store'

export default function ProductList(){
  const products = useStore(s=>s.products)
  const addToCart = useStore(s=>s.addToCart)
  const [q,setQ] = useState('')
  const filtered = useMemo(()=>products.filter(p=>p.name.toLowerCase().includes(q.toLowerCase())),[products,q])
  return (
    <div className="card">
      <h2>Products</h2>
      <input className="input" placeholder="Search product" value={q} onChange={e=>setQ(e.target.value)} />
      <div className="grid cols-3" style={{marginTop:12}}>
        {filtered.map(p=>(
          <div className="card product" key={p.id}>
            <div className="badge">from {p.pharmacyId}</div>
            <h3>{p.name}</h3>
            <p className="small">{p.description}</p>
            <div className="price">₦{p.price}</div>
            <div style={{display:'flex',gap:8}}><button className="btn" onClick={()=>addToCart(p,1)}>Add</button></div>
          </div>
        ))}
        {filtered.length===0 && <p>No products yet. Pharmacies can add from their dashboard.</p>}
      </div>
    </div>
  )
}
