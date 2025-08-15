
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store'

export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [err,setErr] = useState('')
  const login = useStore(s=>s.login)
  const navigate = useNavigate()
  return (
    <div className="grid cols-2">
      <div className="card">
        <h2>Sign in</h2>
        {err && <p style={{color:'crimson'}}>{err}</p>}
        <label className="label">Email</label>
        <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        <label className="label">Password</label>
        <input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <div style={{marginTop:12,display:'flex',gap:8}}>
          <button className="btn" onClick={()=>{
            try{ login(email,password); navigate('/') }catch(e){ setErr(e.message) }
          }}>Login</button>
          <button className="btn secondary" onClick={()=>navigate('/register')}>Create account</button>
        </div>
      </div>
      <div className="card">
        <h3>Demo Accounts</h3>
        <p className="small">You can register a new account as <b>pharmacy</b> or <b>user</b>. Data is stored locally for demo purposes.</p>
      </div>
    </div>
  )
}
