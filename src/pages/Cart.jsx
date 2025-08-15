
import React from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../store'

export default function Cart(){
  const cart = useStore(s=>s.cart)
  const changeQty = useStore(s=>s.changeQty)
  const removeFromCart = useStore(s=>s.removeFromCart)
  const total = cart.reduce((s,c)=> s + c.qty * Number(c.product.price), 0)
  return (
    <div className="card">
      <h2>Cart</h2>
      <div className="table-wrap"><table className="table">
        <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Subtotal</th><th></th></tr></thead>
        <tbody>
          {cart.map(c=>(
            <tr key={c.product.id}>
              <td>{c.product.name}</td>
              <td>
                <input className="input" type="number" style={{width:80}} value={c.qty} onChange={e=>changeQty(c.product.id, parseInt(e.target.value)||1)} />
              </td>
              <td>₦{c.product.price}</td>
              <td>₦{c.qty * Number(c.product.price)}</td>
              <td><button className="btn secondary" onClick={()=>removeFromCart(c.product.id)}>Remove</button></td>
            </tr>
          ))}
          {cart.length===0 && <tr><td colSpan="5">Your cart is empty</td></tr>}
        </tbody>
      </table></div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:12}}>
        <div className="price">Total: ₦{total}</div>
        <div style={{display:'flex',gap:8}}>
          <Link className="btn secondary" to="/shop">Continue shopping</Link>
          <Link className="btn" to="/checkout">Checkout</Link>
        </div>
      </div>
    </div>
  )
}
