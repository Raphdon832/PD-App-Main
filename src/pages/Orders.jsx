
import React from 'react'
import { useStore } from '../store'

export default function Orders(){
  const orders = useStore(s=>s.orders)
  return (
    <div className="card">
      <h2>My Orders</h2>
      <div className="table-wrap"><table className="table">
        <thead><tr><th>ID</th><th>Date</th><th>Items</th><th>Status</th></tr></thead>
        <tbody>
          {orders.map(o=>(
            <tr key={o.id}>
              <td>{o.id.slice(0,8)}</td>
              <td>{new Date(o.createdAt).toLocaleString()}</td>
              <td>{o.items.map(i=>`${i.qty}x ₦${i.price}`).join(', ')}</td>
              <td><span className="badge">{o.status}</span></td>
            </tr>
          ))}
          {orders.length===0 && <tr><td colSpan="4">No orders yet.</td></tr>}
        </tbody>
      </table></div>
    </div>
  )
}
