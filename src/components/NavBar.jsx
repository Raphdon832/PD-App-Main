
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../store'

export default function NavBar(){
  const user = useStore(s=>s.user)
  const logout = useStore(s=>s.logout)
  const navigate = useNavigate()
  return (
    <div className="nav">
      <div className="nav-inner">
        <div className="brand">
          <span className="dot"></span> PD App
        </div>
        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <Link to="/shop">Shop</Link>
          {user?.role==='pharmacy' && <Link to="/pharmacy">Dashboard</Link>}
          {user && <Link to="/orders">Orders</Link>}
          <Link to="/cart">Cart</Link>
          {!user ? (<>
              <Link to="/login">Login</Link>
              <Link to="/register" className="btn">Create account</Link>
            </>)
            : (<button className="btn secondary" onClick={()=>{logout(); navigate('/')}}>Logout</button>)
          }
        </div>
      </div>
    </div>
  )
}
