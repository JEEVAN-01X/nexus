import { useState, useEffect } from 'react'
import { api } from '../api'
import { useAuth } from '../context/AuthContext'

export default function Doubts() {
  const { user } = useAuth()
  const [doubts, setDoubts]     = useState([])
  const [loading, setLoading]   = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [selected, setSelected] = useState(null)
  const [filter, setFilter]     = useState('all')

  const load = async () => {
    setLoading(true)
    try {
      const q = {}
      if (filter === 'mine')     q.branch = user?.branch
      if (filter === 'unsolved') q.solved = 'false'
      if (filter === 'solved')   q.solved = 'true'
      setDoubts(await api.getDoubts(q))
    } catch {}
    setLoading(false)
  }

  useEffect(() => { load() }, [filter])

  if (selected) return <DoubtDetail doubt={selected} onBack={() => { setSelected(null); load() }} />

  return (
    <div style={{padding:'32px 20px 20px'}}>

      <div className="fade-up" style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'24px'}}>
        <div>
          <h1 style={{fontSize:'26px', fontWeight:600, color:'#fff', margin:0, letterSpacing:'-0.03em'}}>Doubts</h1>
          <p style={{color:'rgba(255,255,255,0.3)', fontSize:'13px', marginTop:'4px', letterSpacing:'-0.01em'}}>
            Ask anything, answer everything
          </p>
        </div>
        <button className="btn-primary" style={{padding:'10px 18px', fontSize:'13px'}} onClick={() => setShowForm(true)}>
          + Ask
        </button>
      </div>

      <div className="fade-up stagger-1" style={{display:'flex', gap:'8px', overflowX:'auto', marginBottom:'22px', paddingBottom:'2px'}}>
        {[['all','All'],['mine','My Branch'],['unsolved','Unsolved'],['solved','Solved']].map(([v,l]) => (
          <button key={v} className={`pill ${filter===v?'active':'inactive'}`} onClick={() => setFilter(v)}>{l}</button>
        ))}
      </div>

      {loading ? (
        <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
          {[1,2,3].map(i => <div key={i} className="skeleton" style={{height:'88px'}} />)}
        </div>
      ) : doubts.length === 0 ? (
        <div style={{textAlign:'center', padding:'80px 0'}}>
          <p style={{fontSize:'40px', marginBottom:'12px'}}>🤔</p>
          <p style={{color:'rgba(255,255,255,0.2)', fontSize:'16px', fontWeight:500, letterSpacing:'-0.02em'}}>No doubts here</p>
          <p style={{color:'rgba(255,255,255,0.1)', fontSize:'13px', marginTop:'6px'}}>Be the first to ask</p>
        </div>
      ) : (
        <div className="fade-up stagger-2" style={{display:'flex', flexDirection:'column', gap:'10px'}}>
          {doubts.map(d => (
            <button key={d._id} onClick={() => setSelected(d)} style={{
              background:'#111', border:'1px solid rgba(255,255,255,0.07)',
              borderRadius:'16px', padding:'16px', textAlign:'left', cursor:'pointer',
              transition:'all 0.2s', width:'100%'
            }}
            onMouseEnter={e => { e.currentTarget.style.background='#181818'; e.currentTarget.style.borderColor='rgba(255,255,255,0.12)' }}
            onMouseLeave={e => { e.currentTarget.style.background='#111'; e.currentTarget.style.borderColor='rgba(255,255,255,0.07)' }}>
              <div style={{display:'flex', gap:'10px', alignItems:'flex-start'}}>
                <div style={{flex:1, minWidth:0}}>
                  <div style={{display:'flex', gap:'8px', marginBottom:'8px', flexWrap:'wrap'}}>
                    <span style={{
                      fontSize:'11px', fontWeight:600, padding:'3px 10px', borderRadius:'99px',
                      background: d.solved ? 'rgba(52,211,153,0.1)' : 'rgba(251,191,36,0.1)',
                      color: d.solved ? '#34D399' : '#FBB824',
                      letterSpacing:'-0.01em'
                    }}>
                      {d.solved ? '✓ Solved' : 'Open'}
                    </span>
                    <span style={{fontSize:'11px', fontWeight:500, padding:'3px 10px', borderRadius:'99px',
                      background:'rgba(255,255,255,0.06)', color:'rgba(255,255,255,0.3)'}}>
                      {d.subject}
                    </span>
                  </div>
                  <p style={{color:'#fff', fontSize:'14px', fontWeight:500, margin:'0 0 8px',
                    letterSpacing:'-0.02em', lineHeight:1.4}}>{d.title}</p>
                  <div style={{display:'flex', gap:'12px'}}>
                    <span style={{color:'rgba(255,255,255,0.2)', fontSize:'12px'}}>{d.askedBy?.name}</span>
                    <span style={{color:'rgba(255,255,255,0.15)', fontSize:'12px'}}>{d.answers?.length || 0} answers</span>
                    <span style={{color:'rgba(255,255,255,0.15)', fontSize:'12px'}}>{d.views} views</span>
                  </div>
                </div>
                <svg width="16" height="16" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={2} viewBox="0 0 24 24" style={{flexShrink:0, marginTop:'2px'}}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                </svg>
              </div>
            </button>
          ))}
        </div>
      )}

      {showForm && <AskForm onClose={() => setShowForm(false)} onSuccess={() => { setShowForm(false); load() }} />}
    </div>
  )
}

function DoubtDetail({ doubt: initial, onBack }) {
  const { user } = useAuth()
  const [doubt, setDoubt]     = useState(initial)
  const [answer, setAnswer]   = useState('')
  const [loading, setLoading] = useState(false)

  const reload = async () => {
    try { setDoubt(await api.getDoubtById(doubt._id)) } catch {}
  }

  const submitAnswer = async () => {
    if (!answer.trim()) return
    setLoading(true)
    try { setDoubt(await api.addAnswer(doubt._id, { text: answer })); setAnswer('') }
    catch {}
    setLoading(false)
  }

  return (
    <div style={{padding:'32px 20px 20px'}}>
      <button onClick={onBack} style={{
        display:'flex', alignItems:'center', gap:'6px', background:'none', border:'none',
        color:'rgba(255,255,255,0.35)', fontSize:'14px', cursor:'pointer', padding:0,
        marginBottom:'24px', letterSpacing:'-0.01em', transition:'color 0.15s'
      }}
      onMouseEnter={e=>e.currentTarget.style.color='rgba(255,255,255,0.7)'}
      onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.35)'}>
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
        </svg>
        Back
      </button>

      {/* Question */}
      <div style={{background:'#111', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'16px', padding:'20px', marginBottom:'16px'}}>
        <div style={{display:'flex', gap:'8px', marginBottom:'14px', flexWrap:'wrap'}}>
          <span style={{fontSize:'11px', fontWeight:600, padding:'4px 12px', borderRadius:'99px',
            background: doubt.solved?'rgba(52,211,153,0.1)':'rgba(251,191,36,0.1)',
            color: doubt.solved?'#34D399':'#FBB824'}}>
            {doubt.solved ? '✓ Solved' : 'Open'}
          </span>
          <span style={{fontSize:'11px', padding:'4px 12px', borderRadius:'99px',
            background:'rgba(255,255,255,0.06)', color:'rgba(255,255,255,0.3)'}}>
            {doubt.subject}
          </span>
        </div>
        <h2 style={{color:'#fff', fontSize:'18px', fontWeight:600, margin:'0 0 12px', letterSpacing:'-0.02em', lineHeight:1.3}}>{doubt.title}</h2>
        <p style={{color:'rgba(255,255,255,0.5)', fontSize:'14px', lineHeight:1.7, margin:'0 0 14px', letterSpacing:'-0.01em'}}>{doubt.body}</p>
        <p style={{color:'rgba(255,255,255,0.2)', fontSize:'12px', margin:0}}>
          {doubt.askedBy?.name} · {doubt.branch} · Sem {doubt.semester}
        </p>
      </div>

      {/* Answers */}
      <p style={{color:'rgba(255,255,255,0.3)', fontSize:'13px', fontWeight:500, letterSpacing:'0.04em',
        textTransform:'uppercase', margin:'0 0 12px'}}>{doubt.answers?.length || 0} Answers</p>

      <div style={{display:'flex', flexDirection:'column', gap:'10px', marginBottom:'16px'}}>
        {doubt.answers?.map(a => (
          <div key={a._id} style={{
            background: a.isAccepted ? 'rgba(52,211,153,0.05)' : '#111',
            border: `1px solid ${a.isAccepted ? 'rgba(52,211,153,0.2)' : 'rgba(255,255,255,0.07)'}`,
            borderRadius:'16px', padding:'16px'
          }}>
            {a.isAccepted && (
              <p style={{color:'#34D399', fontSize:'11px', fontWeight:600, margin:'0 0 10px', letterSpacing:'0.04em', textTransform:'uppercase'}}>
                ✓ Accepted answer
              </p>
            )}
            <p style={{color:'rgba(255,255,255,0.7)', fontSize:'14px', lineHeight:1.7, margin:'0 0 12px', letterSpacing:'-0.01em'}}>{a.text}</p>
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <span style={{color:'rgba(255,255,255,0.2)', fontSize:'12px'}}>{a.answeredBy?.name}</span>
              <div style={{display:'flex', gap:'12px', alignItems:'center'}}>
                <button onClick={() => api.upvoteAnswer(doubt._id, a._id).then(reload).catch(()=>{})} style={{
                  background:'none', border:'none', cursor:'pointer',
                  color:'rgba(255,255,255,0.3)', fontSize:'13px',
                  display:'flex', alignItems:'center', gap:'4px',
                  fontFamily:'Geist, sans-serif', transition:'color 0.15s'
                }}
                onMouseEnter={e=>e.currentTarget.style.color='rgba(255,255,255,0.7)'}
                onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.3)'}>
                  ▲ {a.upvotes?.length || 0}
                </button>
                {doubt.askedBy?._id === user?._id && !doubt.solved && (
                  <button onClick={() => api.acceptAnswer(doubt._id, a._id).then(setDoubt).catch(()=>{})} style={{
                    background:'rgba(52,211,153,0.1)', border:'1px solid rgba(52,211,153,0.2)',
                    borderRadius:'8px', color:'#34D399', fontSize:'12px', fontWeight:500,
                    padding:'4px 12px', cursor:'pointer', letterSpacing:'-0.01em'
                  }}>Accept</button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Write answer */}
      <div style={{background:'#111', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'16px', padding:'16px'}}>
        <p style={{color:'rgba(255,255,255,0.3)', fontSize:'12px', fontWeight:500, letterSpacing:'0.04em',
          textTransform:'uppercase', margin:'0 0 12px'}}>Your answer  <span style={{color:'rgba(96,165,250,0.6)'}}>+3 rep</span></p>
        <textarea className="input" style={{resize:'none', height:'100px', fontSize:'14px', marginBottom:'12px'}}
          placeholder="Write a helpful answer…" value={answer} onChange={e => setAnswer(e.target.value)} />
        <button className="btn-primary" style={{width:'100%', justifyContent:'center'}}
          onClick={submitAnswer} disabled={loading || !answer.trim()}>
          {loading ? 'Posting…' : 'Post answer'}
        </button>
      </div>
    </div>
  )
}

function AskForm({ onClose, onSuccess }) {
  const { user } = useAuth()
  const [form, setForm] = useState({
    title:'', body:'', subject:'',
    branch: user?.branch||'CSE', semester: user?.semester||1, tags:''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const set = (k,v) => setForm(f=>({...f,[k]:v}))

  const handle = async (e) => {
    e.preventDefault(); setLoading(true)
    try {
      await api.createDoubt({...form, semester:Number(form.semester),
        tags: form.tags.split(',').map(t=>t.trim()).filter(Boolean)})
      onSuccess()
    } catch(err) { setError(err.message) }
    finally { setLoading(false) }
  }

  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.85)',zIndex:50,display:'flex',alignItems:'flex-end',justifyContent:'center'}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{width:'100%',maxWidth:'480px',background:'#111',borderRadius:'24px 24px 0 0',
        padding:'8px 20px 40px',maxHeight:'92vh',overflowY:'auto',
        borderTop:'1px solid rgba(255,255,255,0.08)'}}>
        <div style={{width:'32px',height:'4px',background:'rgba(255,255,255,0.15)',borderRadius:'99px',margin:'12px auto 24px'}} />
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'24px'}}>
          <h2 style={{fontSize:'20px',fontWeight:600,color:'#fff',margin:0,letterSpacing:'-0.02em'}}>Ask a doubt</h2>
          <button onClick={onClose} style={{background:'rgba(255,255,255,0.08)',border:'none',color:'rgba(255,255,255,0.5)',
            width:'32px',height:'32px',borderRadius:'99px',cursor:'pointer',fontSize:'16px',
            display:'flex',alignItems:'center',justifyContent:'center'}}>✕</button>
        </div>
        {error&&<div style={{background:'rgba(248,113,113,0.1)',border:'1px solid rgba(248,113,113,0.2)',
          borderRadius:'12px',padding:'12px 16px',color:'#F87171',fontSize:'14px',marginBottom:'16px'}}>{error}</div>}
        <form onSubmit={handle} style={{display:'flex',flexDirection:'column',gap:'16px'}}>
          {[['title','Title','Be specific — what exactly are you stuck on?'],
            ['subject','Subject','e.g. Data Structures']].map(([k,l,p])=>(
            <div key={k}>
              <p style={{color:'rgba(255,255,255,0.3)',fontSize:'12px',fontWeight:500,letterSpacing:'0.04em',
                textTransform:'uppercase',margin:'0 0 8px'}}>{l}</p>
              <input className="input" placeholder={p} value={form[k]} onChange={e=>set(k,e.target.value)} required />
            </div>
          ))}
          <div>
            <p style={{color:'rgba(255,255,255,0.3)',fontSize:'12px',fontWeight:500,letterSpacing:'0.04em',
              textTransform:'uppercase',margin:'0 0 8px'}}>Describe your doubt</p>
            <textarea className="input" style={{resize:'none',height:'100px',fontSize:'14px'}}
              placeholder="Give as much context as possible…" value={form.body} onChange={e=>set('body',e.target.value)} required />
          </div>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px'}}>
            {[['branch','Branch',['CSE','ISE','ECE','ME','Civil'].map(b=>({v:b,l:b}))],
              ['semester','Semester',[1,2,3,4,5,6,7,8].map(s=>({v:s,l:`Sem ${s}`}))]].map(([k,l,opts])=>(
              <div key={k}>
                <p style={{color:'rgba(255,255,255,0.3)',fontSize:'12px',fontWeight:500,letterSpacing:'0.04em',
                  textTransform:'uppercase',margin:'0 0 8px'}}>{l}</p>
                <select className="input" value={form[k]} onChange={e=>set(k,e.target.value)}>
                  {opts.map(o=><option key={o.v} value={o.v}>{o.l}</option>)}
                </select>
              </div>
            ))}
          </div>
          <input className="input" placeholder="Tags: arrays, sorting (optional)" value={form.tags} onChange={e=>set('tags',e.target.value)} />
          <button className="btn-primary" style={{width:'100%',justifyContent:'center'}} disabled={loading}>
            {loading?'Posting…':'Post doubt'}
          </button>
        </form>
      </div>
    </div>
  )
}
