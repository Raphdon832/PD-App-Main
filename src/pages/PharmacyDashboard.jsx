
import React, { useState } from 'react'
import { useStore } from '../store'

export default function PharmacyDashboard(){
  const addProduct = useStore(s=>s.addProduct)
  const products = useStore(s=>s.products)
  const user = useStore(s=>s.user)
  const [form,setForm] = useState({ name:'', price:0, stock:0, description:'' })
  const myProducts = products.filter(p=>p.pharmacyId===user?.email)
  return (
    <div className="grid cols-2">
      <div className="card">
        <h2>Upload a product</h2>
        <div className="grid cols-2">
          <div>
            <label className="label">Name</label>
            <input className="input" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
          </div>
          <div>
            <label className="label">Price (₦)</label>
            <input className="input" type="number" value={form.price} onChange={e=>setForm({...form,price:parseFloat(e.target.value)})} />
          </div>
          <div>
            <label className="label">Stock</label>
            <input className="input" type="number" value={form.stock} onChange={e=>setForm({...form,stock:parseInt(e.target.value)})} />
          </div>
          <div>
            <label className="label">Description</label>
            <input className="input" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
          </div>
        </div>
        <button className="btn" style={{marginTop:12}} onClick={()=>{
          if(!form.name || !form.price) return alert('Enter name and price')
          addProduct({ ...form, pharmacyId: user.email })
          setForm({ name:'', price:0, stock:0, description:'' })
        }}>Add Product</button>
      </div>
      <div className="card">
        <h2>My products</h2>
        <table className="table">
          <thead><tr><th>Name</th><th>Price</th><th>Stock</th><th></th></tr></thead>
          <tbody>
            {myProducts.map(p=>(
              <tr key={p.id}>
                <td>{p.name}</td>
                <td className="price">₦{p.price}</td>
                <td>{p.stock}</td>
                <td className="small">{p.description}</td>
              </tr>
            ))}
            {myProducts.length===0 && <tr><td colSpan="4">No products yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  )
}
