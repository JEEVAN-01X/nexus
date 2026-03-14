import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const [form, setForm]       = useState({ email:'', password:'' })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const handle = async (e) => {
    e.preventDefault(); setError(''); setLoading(true)
    try { await login(form.email, form.password) }
    catch(err) { setError(err.message) }
    finally { setLoading(false) }
  }

  return (
    <div style={{minHeight:'100vh', background:'#080808', display:'flex', flexDirection:'column', justifyContent:'flex-end', padding:'0 24px 48px'}}>

      <div style={{marginBottom:'40px'}}>
        <div style={{width:'40px', height:'40px', background:'#fff', borderRadius:'12px',
          display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'32px'}}>
          <span style={{fontSize:'20px', fontWeight:700, color:'#000', fontFamily:'Geist, sans-serif'}}>N</span>
        </div>
        <h1 style={{fontSize:'32px', fontWeight:600, color:'#fff', margin:0, letterSpacing:'-0.03em', lineHeight:1.15}}>
          Welcome back
        </h1>
        <p style={{color:'rgba(255,255,255,0.35)', fontSize:'15px', marginTop:'8px', letterSpacing:'-0.01em'}}>
          Sign in to your campus
        </p>
      </div>

      <form onSubmit={handle} style={{display:'flex', flexDirection:'column', gap:'12px'}}>
        {error && (
          <div style={{background:'rgba(255,68,68,0.08)', border:'1px solid rgba(255,68,68,0.2)',
            borderRadius:'12px', padding:'13px 16px', color:'#FF6B6B', fontSize:'14px', letterSpacing:'-0.01em'}}>
            {error}
          </div>
        )}
        <input className="input" type="email" placeholder="College email"
          value={form.email} onChange={e=>setForm(f=>({...f,email:e.target.value}))} required />
        <input className="input" type="password" placeholder="Password"
          value={form.password} onChange={e=>setForm(f=>({...f,password:e.target.value}))} required />
        <button className="btn-primary" style={{width:'100%', justifyContent:'center', marginTop:'4px'}} disabled={loading}>
          {loading ? 'Signing in...' : 'Continue'}
        </button>
      </form>

      <p style={{color:'rgba(255,255,255,0.2)', fontSize:'14px', marginTop:'24px', textAlign:'center', letterSpacing:'-0.01em'}}>
        No account?{' '}
        <Link to="/register" style={{color:'rgba(255,255,255,0.6)', textDecoration:'none', fontWeight:500}}>
          Create one
        </Link>
      </p>
    </div>
  )
}
