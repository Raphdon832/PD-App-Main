
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'

export default function Checkout(){
  const [address,setAddress] = useState('')
  const [note,setNote] = useState('')
  const checkout = useStore(s=>s.checkout)
  const navigate = useNavigate()
  return (
    <div className="card">
      <h2>Checkout</h2>
      <div className="grid cols-2">
        <div>
          <label className="label">Delivery Address</label>
          <input className="input" value={address} onChange={e=>setAddress(e.target.value)} />
        </div>
        <div>
          <label className="label">Note to pharmacy</label>
          <input className="input" value={note} onChange={e=>setNote(e.target.value)} />
        </div>
      </div>
      <button className="btn" style={{marginTop:12}} onClick={()=>{
        try{
          const order = checkout()
          navigate('/driver', { state: { address, note, orderId: order.id } })
        }catch(e){ alert(e.message) }
      }}>Place order</button>
      <p className="small">This creates an order and forwards details to the Driver page.</p>
    </div>
  )
}
