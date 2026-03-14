import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const BRANCHES  = ['CSE','ISE','ECE','ME','Civil']
const SEMESTERS = [1,2,3,4,5,6,7,8]

export default function Register() {
  const { register } = useAuth()
  const [form, setForm] = useState({name:'',email:'',password:'',rollNumber:'',branch:'',semester:''})
  const [err, setErr]   = useState('')
  const [loading, setLoading] = useState(false)
  const set = (k,v) => setForm(f=>({...f,[k]:v}))

  const handle = async (e) => {
    e.preventDefault(); setErr('')
    if(!form.branch)   return setErr('Select your branch')
    if(!form.semester) return setErr('Select your semester')
    setLoading(true)
    try { await register({...form, semester:Number(form.semester)}) }
    catch(e) { setErr(e.message) }
    finally { setLoading(false) }
  }

  return (
    <div style={{minHeight:'100vh', background:'#080808', padding:'48px 24px 48px'}}>
      <div style={{width:'40px', height:'40px', background:'#fff', borderRadius:'12px',
        display:'flex', alignItems:'center', justifyContent:'center', marginBottom:'32px'}}>
        <span style={{fontSize:'20px', fontWeight:700, color:'#000'}}>N</span>
      </div>

      <h1 style={{fontSize:'30px', fontWeight:600, color:'#fff', margin:'0 0 8px', letterSpacing:'-0.03em', lineHeight:1.2}}>
        Create account
      </h1>
      <p style={{color:'rgba(255,255,255,0.35)', fontSize:'15px', margin:'0 0 32px', letterSpacing:'-0.01em'}}>
        Join your campus community
      </p>

      <form onSubmit={handle} style={{display:'flex', flexDirection:'column', gap:'12px'}}>
        {err && (
          <div style={{background:'rgba(255,68,68,0.08)', border:'1px solid rgba(255,68,68,0.2)',
            borderRadius:'12px', padding:'13px 16px', color:'#FF6B6B', fontSize:'14px'}}>
            {err}
          </div>
        )}

        {[['name','Full name','text','Your name'],
          ['email','College email','email','you@college.edu'],
          ['rollNumber','Roll number','text','1NT22CS001'],
          ['password','Password','password','Minimum 6 characters']
        ].map(([k,l,t,p]) => (
          <div key={k}>
            <p style={{color:'rgba(255,255,255,0.25)', fontSize:'12px', fontWeight:500,
              letterSpacing:'0.02em', margin:'0 0 8px', textTransform:'uppercase'}}>{l}</p>
            <input className="input" type={t} placeholder={p} value={form[k]}
              onChange={e => set(k, k==='rollNumber' ? e.target.value.toUpperCase() : e.target.value)}
              minLength={k==='password'?6:undefined} required />
          </div>
        ))}

        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px'}}>
          {[['branch','Branch', BRANCHES.map(b=>({v:b,l:b}))],
            ['semester','Semester', SEMESTERS.map(s=>({v:s,l:`Sem ${s}`}))]
          ].map(([k,l,opts]) => (
            <div key={k}>
              <p style={{color:'rgba(255,255,255,0.25)', fontSize:'12px', fontWeight:500,
                letterSpacing:'0.02em', margin:'0 0 8px', textTransform:'uppercase'}}>{l}</p>
              <select className="input" value={form[k]} onChange={e=>set(k,e.target.value)} required>
                <option value="">Select</option>
                {opts.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
          ))}
        </div>

        <button className="btn-primary" style={{width:'100%', justifyContent:'center', marginTop:'8px'}} disabled={loading}>
          {loading ? 'Creating...' : 'Create account'}
        </button>
      </form>

      <p style={{color:'rgba(255,255,255,0.2)', fontSize:'14px', marginTop:'24px', textAlign:'center'}}>
        Already have an account?{' '}
        <Link to="/login" style={{color:'rgba(255,255,255,0.6)', textDecoration:'none', fontWeight:500}}>Sign in</Link>
      </p>
    </div>
  )
}
