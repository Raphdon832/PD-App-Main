
import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <div>
      <div className="hero">
        <div className="container">
          <h1>Pharmacy-to-Doorstep, Simplified 💊</h1>
          <p>Register a pharmacy, upload products, users buy, and riders deliver. This MVP keeps only what matters.</p>
          <div className="cta">
            <Link className="btn" to="/register">Get started</Link>
            <Link className="btn secondary" to="/shop">Browse products</Link>
          </div>
          <p className="small">MVP flow: Pharmacy registers → Uploads products → User buys → Contact driver → Rider delivers.</p>
        </div>
      </div>
      <div className="container grid cols-3" style={{marginTop:24}}>
        <div className="card"><h3>For Pharmacies</h3><p>Add your products with price and stock. Manage them easily.</p></div>
        <div className="card"><h3>For Users</h3><p>Search and purchase essential meds from verified pharmacies.</p></div>
        <div className="card"><h3>Delivery</h3><p>Generate a WhatsApp link with order details to contact a rider fast.</p></div>
      </div>
    </div>
  )
}
