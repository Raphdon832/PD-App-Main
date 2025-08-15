
import React from 'react'
import { useLocation } from 'react-router-dom'
import { useStore } from '../store'

export default function DriverContact(){
  const { state } = useLocation()
  const orders = useStore(s=>s.orders)
  const order = orders.find(o=>o.id===state?.orderId)
  const items = order?.items || []
  const text = encodeURIComponent(`New PD App order: ${order?.id}
Address: ${state?.address}
Items:
${items.map(i=>`• ${i.qty} x ${i.productId} @ ₦${i.price}`).join('\n')}`)
  const whatsappUrl = `https://wa.me/?text=${text}`
  return (
    <div className="card">
      <h2>Contact Driver</h2>
      <p>Share this order quickly via WhatsApp (or copy details below):</p>
      <a className="btn" href={whatsappUrl} target="_blank">Open WhatsApp</a>
      <pre style={{whiteSpace:'pre-wrap',background:'#11182708',padding:12,borderRadius:8,marginTop:12}}>{decodeURIComponent(text)}</pre>
      <p className="small">In production, this would integrate a dedicated Driver app or dispatch system.</p>
    </div>
  )
}
