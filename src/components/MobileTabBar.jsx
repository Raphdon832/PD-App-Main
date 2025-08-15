
import React from 'react'
import { NavLink } from 'react-router-dom'

const Icon = ({d}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d={d} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

export default function MobileTabBar(){
  const items = [
    { to:'/', label:'Home', d:'M3 12l9-9 9 9v8a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V13H9v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8z' },
    { to:'/shop', label:'Shop', d:'M3 7h18l-2 10H5L3 7zm3 0V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2' },
    { to:'/cart', label:'Cart', d:'M3 3h2l.4 2M7 13h10l2-7H6.4M7 13l-2 6h12m-9-6v6m6-6v6' },
    { to:'/orders', label:'Orders', d:'M7 8h10M7 12h10M7 16h6M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z' },
    { to:'/login', label:'Account', d:'M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4 0-8 2-8 5v1h16v-1c0-3-4-5-8-5z' }
  ]
  return (
    <nav className="tabbar">
      {items.map(it=> (
        <NavLink key={it.to} to={it.to} className={({isActive})=> 'tabitem '+(isActive?'active':'')}>
          <Icon d={it.d} />
          <span>{it.label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
