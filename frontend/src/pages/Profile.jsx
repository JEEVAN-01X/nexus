import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { api } from '../api'

export default function Profile() {
  const {user, logout, updateUser} = useAuth()
  const [editing,setEditing]=useState(false)
  const [form,setForm]=useState({bio:user?.bio||'',skills:user?.skills?.join(', ')||'',semester:user?.semester||1})
  const [loading,setLoading]=useState(false)
  const [saved,setSaved]=useState(false)

  const handleSave=async()=>{
    setLoading(true)
    try {
      const u=await api.updateProfile({bio:form.bio,skills:form.skills.split(',').map(s=>s.trim()).filter(Boolean),semester:Number(form.semester)})
      updateUser(u);setSaved(true);setEditing(false)
      setTimeout(()=>setSaved(false),2000)
    } catch{}
    setLoading(false)
  }

  const rep=user?.reputation||0
  const level=rep>=100?{l:'Legend',c:'#FFB800',bg:'rgba(255,184,0,0.1)'}
    :rep>=50?{l:'Expert',c:'#00D46A',bg:'rgba(0,212,106,0.1)'}
    :rep>=20?{l:'Helper',c:'#60A5FA',bg:'rgba(96,165,250,0.1)'}
    :{l:'Newcomer',c:'rgba(255,255,255,0.4)',bg:'rgba(255,255,255,0.06)'}

  return (
    <div style={{padding:'32px 20px 20px',display:'flex',flexDirection:'column',gap:'16px'}}>

      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'4px'}}>
        <h1 style={{fontSize:'26px',fontWeight:600,color:'#fff',margin:0,letterSpacing:'-0.03em'}}>Profile</h1>
        <button onClick={logout} style={{background:'rgba(255,68,68,0.08)',border:'1px solid rgba(255,68,68,0.15)',
          borderRadius:'10px',color:'rgba(255,100,100,0.7)',fontSize:'13px',fontWeight:500,
          padding:'8px 14px',cursor:'pointer',letterSpacing:'-0.01em',transition:'all 0.15s'}}
          onMouseEnter={e=>{e.currentTarget.style.background='rgba(255,68,68,0.15)';e.currentTarget.style.color='#F87171'}}
          onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,68,68,0.08)';e.currentTarget.style.color='rgba(255,100,100,0.7)'}}>
          Sign out
        </button>
      </div>

      {/* Identity */}
      <div style={{background:'#111',border:'1px solid rgba(255,255,255,0.07)',borderRadius:'20px',padding:'20px'}}>
        <div style={{width:'48px',height:'48px',borderRadius:'14px',background:'rgba(255,255,255,0.08)',
          display:'flex',alignItems:'center',justifyContent:'center',marginBottom:'16px'}}>
          <span style={{color:'#fff',fontSize:'20px',fontWeight:600}}>{user?.name?.charAt(0)}</span>
        </div>
        <h2 style={{color:'#fff',fontSize:'20px',fontWeight:600,margin:'0 0 6px',letterSpacing:'-0.02em'}}>{user?.name}</h2>
        <p style={{color:'rgba(255,255,255,0.3)',fontSize:'13px',fontFamily:'Geist Mono',margin:'0 0 4px',letterSpacing:'0.02em'}}>{user?.rollNumber}</p>
        <p style={{color:'rgba(255,255,255,0.2)',fontSize:'13px',margin:0}}>{user?.email}</p>
        <div style={{display:'flex',gap:'8px',marginTop:'14px'}}>
          {[user?.branch, `Sem ${user?.semester}`].map(t=>(
            <span key={t} style={{background:'rgba(255,255,255,0.06)',color:'rgba(255,255,255,0.4)',
              fontSize:'12px',fontWeight:500,padding:'5px 12px',borderRadius:'99px'}}>{t}</span>
          ))}
        </div>
      </div>

      {/* Rep */}
      <div style={{background:'#111',border:'1px solid rgba(255,255,255,0.07)',borderRadius:'16px',padding:'18px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:'14px'}}>
          <div>
            <p style={{color:'rgba(255,255,255,0.25)',fontSize:'11px',fontWeight:500,letterSpacing:'0.08em',textTransform:'uppercase',margin:'0 0 8px'}}>Reputation</p>
            <p style={{color:'#fff',fontSize:'40px',fontWeight:700,margin:0,letterSpacing:'-0.03em',lineHeight:1}}>{rep}</p>
          </div>
          <span style={{background:level.bg,color:level.c,fontSize:'13px',fontWeight:600,padding:'8px 16px',borderRadius:'99px',letterSpacing:'-0.01em'}}>{level.l}</span>
        </div>
        <div style={{background:'rgba(255,255,255,0.05)',borderRadius:'99px',height:'2px'}}>
          <div style={{background:'rgba(255,255,255,0.3)',borderRadius:'99px',height:'2px',width:`${Math.min(rep/100*100,100)}%`,transition:'width 0.8s'}} />
        </div>
        {saved&&<p style={{color:'#34D399',fontSize:'13px',marginTop:'10px',fontWeight:500}}>✓ Saved</p>}
      </div>

      {/* Bio */}
      <div style={{background:'#111',border:'1px solid rgba(255,255,255,0.07)',borderRadius:'16px',padding:'18px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'14px'}}>
          <p style={{color:'rgba(255,255,255,0.25)',fontSize:'11px',fontWeight:500,letterSpacing:'0.08em',textTransform:'uppercase',margin:0}}>About</p>
          {!editing
            ?<button onClick={()=>setEditing(true)} style={{background:'none',border:'none',color:'rgba(255,255,255,0.4)',fontSize:'13px',fontWeight:500,cursor:'pointer',letterSpacing:'-0.01em'}}>Edit</button>
            :<div style={{display:'flex',gap:'14px'}}>
              <button onClick={()=>setEditing(false)} style={{background:'none',border:'none',color:'rgba(255,255,255,0.25)',fontSize:'13px',cursor:'pointer'}}>Cancel</button>
              <button onClick={handleSave} disabled={loading} style={{background:'none',border:'none',color:'#fff',fontSize:'13px',fontWeight:600,cursor:'pointer',letterSpacing:'-0.01em'}}>
                {loading?'Saving…':'Save'}
              </button>
            </div>
          }
        </div>
        {editing?(
          <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
            <textarea className="input" style={{resize:'none',height:'80px',fontSize:'14px'}} placeholder="Tell people about yourself…"
              value={form.bio} onChange={e=>setForm(f=>({...f,bio:e.target.value}))} />
            <input className="input" style={{fontSize:'14px'}} placeholder="Skills: React, Python, ML"
              value={form.skills} onChange={e=>setForm(f=>({...f,skills:e.target.value}))} />
          </div>
        ):(
          <div>
            <p style={{color:user?.bio?'rgba(255,255,255,0.6)':'rgba(255,255,255,0.15)',fontSize:'14px',margin:'0 0 12px',lineHeight:1.6,letterSpacing:'-0.01em',fontStyle:user?.bio?'normal':'italic'}}>
              {user?.bio||'No bio yet'}
            </p>
            {user?.skills?.length>0&&(
              <div style={{display:'flex',flexWrap:'wrap',gap:'6px'}}>
                {user.skills.map(s=>(
                  <span key={s} style={{background:'rgba(255,255,255,0.06)',color:'rgba(255,255,255,0.5)',
                    fontSize:'12px',fontWeight:500,padding:'5px 12px',borderRadius:'99px',letterSpacing:'-0.01em'}}>{s}</span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{border:'1px solid rgba(255,255,255,0.06)',borderRadius:'16px',padding:'18px'}}>
        <p style={{color:'rgba(255,255,255,0.15)',fontSize:'11px',fontWeight:500,letterSpacing:'0.08em',textTransform:'uppercase',margin:'0 0 14px'}}>Earn reputation</p>
        {[['Upload notes','+5','#60A5FA'],['Post an answer','+3','#34D399'],['Answer accepted','+10','#FFB800']].map(([a,r,c])=>(
          <div key={a} style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'10px'}}>
            <span style={{color:'rgba(255,255,255,0.35)',fontSize:'14px',letterSpacing:'-0.01em'}}>{a}</span>
            <span style={{color:c,fontSize:'13px',fontFamily:'Geist Mono',fontWeight:500}}>{r}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
