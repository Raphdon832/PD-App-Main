
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'

export default function Register(){
  const [role,setRole] = useState('user')
  const [displayName,setDisplayName] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [address,setAddress] = useState('')
  const [err,setErr] = useState('')
  const register = useStore(s=>s.register)
  const navigate = useNavigate()
  return (
    <div className="card">
      <h2>Create account</h2>
      {err && <p style={{color:'crimson'}}>{err}</p>}
      <div className="grid cols-3">
        <div>
          <label className="label">Role</label>
          <select className="input" value={role} onChange={e=>setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="pharmacy">Pharmacy</option>
          </select>
        </div>
        <div>
          <label className="label">Display Name</label>
          <input className="input" value={displayName} onChange={e=>setDisplayName(e.target.value)} />
        </div>
        <div>
          <label className="label">Email</label>
          <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label">Password</label>
          <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        {role==='pharmacy' && (
          <div>
            <label className="label">Pharmacy Address</label>
            <input className="input" value={address} onChange={e=>setAddress(e.target.value)} />
          </div>
        )}
      </div>
      <div style={{marginTop:12}}>
        <button className="btn" onClick={()=>{
          try{
            register({ role, displayName, email, password, address })
            if(role==='pharmacy') navigate('/pharmacy'); else navigate('/')
          }catch(e){ setErr(e.message) }
        }}>Register</button>
      </div>
    </div>
  )
}
