import { useState, useEffect } from 'react'
import { api } from '../api'
import { useAuth } from '../context/AuthContext'

const POST_TYPES = [
  { value:'all',          label:'All',          emoji:'✦' },
  { value:'event',        label:'Events',       emoji:'🎉' },
  { value:'ride',         label:'Rides',        emoji:'🚗' },
  { value:'order',        label:'Orders',       emoji:'🍱' },
  { value:'announcement', label:'News',         emoji:'📢' },
  { value:'lost_found',   label:'Lost & Found', emoji:'🔍' },
  { value:'general',      label:'General',      emoji:'💬' },
]

const typeStyle = {
  event:        { c:'#C084FC', bg:'rgba(192,132,252,0.1)' },
  ride:         { c:'#60A5FA', bg:'rgba(96,165,250,0.1)'  },
  order:        { c:'#FB923C', bg:'rgba(251,146,60,0.1)'  },
  announcement: { c:'#F87171', bg:'rgba(248,113,113,0.1)' },
  lost_found:   { c:'#FBB824', bg:'rgba(251,184,36,0.1)'  },
  general:      { c:'rgba(255,255,255,0.4)', bg:'rgba(255,255,255,0.06)' },
}
const typeEmoji = { event:'🎉', ride:'🚗', order:'🍱', announcement:'📢', lost_found:'🔍', general:'💬' }

export default function Feed() {
  const { user } = useAuth()
  const [posts, setPosts]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [filter, setFilter]     = useState('all')
  const [openComment, setOpenComment] = useState(null)
  const [commentText, setCommentText] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const q = filter !== 'all' ? { type: filter } : {}
      setPosts(await api.getFeed(q))
    } catch {}
    setLoading(false)
  }

  useEffect(() => { load() }, [filter])

  const handleLike = async (id) => {
    try {
      const res = await api.likePost(id)
      setPosts(p => p.map(post => post._id === id
        ? {...post, likes: res.liked ? [...post.likes, user._id] : post.likes.filter(l=>l!==user._id)}
        : post))
    } catch {}
  }

  const handleComment = async (id) => {
    if (!commentText.trim()) return
    try {
      const comment = await api.addComment(id, { text: commentText })
      setPosts(p => p.map(post => post._id === id
        ? {...post, comments:[...post.comments, comment]} : post))
      setCommentText(''); setOpenComment(null)
    } catch {}
  }

  return (
    <div style={{padding:'32px 20px 20px'}}>

      <div className="fade-up" style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'24px'}}>
        <div>
          <h1 style={{fontSize:'26px', fontWeight:600, color:'#fff', margin:0, letterSpacing:'-0.03em'}}>Campus Feed</h1>
          <p style={{color:'rgba(255,255,255,0.3)', fontSize:'13px', marginTop:'4px', letterSpacing:'-0.01em'}}>
            What's happening on campus
          </p>
        </div>
        <button className="btn-primary" style={{padding:'10px 18px', fontSize:'13px'}} onClick={() => setShowForm(true)}>
          + Post
        </button>
      </div>

      <div className="fade-up stagger-1" style={{display:'flex', gap:'8px', overflowX:'auto', marginBottom:'22px', paddingBottom:'2px'}}>
        {POST_TYPES.map(t => (
          <button key={t.value} className={`pill ${filter===t.value?'active':'inactive'}`}
            onClick={() => setFilter(t.value)}>
            {t.emoji} {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{display:'flex', flexDirection:'column', gap:'10px'}}>
          {[1,2,3].map(i => <div key={i} className="skeleton" style={{height:'110px'}} />)}
        </div>
      ) : posts.length === 0 ? (
        <div style={{textAlign:'center', padding:'80px 0'}}>
          <p style={{fontSize:'40px', marginBottom:'12px'}}>📭</p>
          <p style={{color:'rgba(255,255,255,0.2)', fontSize:'16px', fontWeight:500, letterSpacing:'-0.02em'}}>Nothing yet</p>
          <p style={{color:'rgba(255,255,255,0.1)', fontSize:'13px', marginTop:'6px'}}>Post something for the campus</p>
        </div>
      ) : (
        <div className="fade-up stagger-2" style={{display:'flex', flexDirection:'column', gap:'10px'}}>
          {posts.map(p => {
            const s = typeStyle[p.type] || typeStyle.general
            const liked = p.likes?.includes(user?._id)
            return (
              <div key={p._id} style={{background:'#111', border:'1px solid rgba(255,255,255,0.07)', borderRadius:'16px', padding:'16px'}}>

                {/* Type badge */}
                <div style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'12px'}}>
                  <span style={{fontSize:'11px', fontWeight:600, padding:'4px 12px', borderRadius:'99px',
                    background:s.bg, color:s.c, letterSpacing:'-0.01em'}}>
                    {typeEmoji[p.type]} {p.type.replace('_',' ')}
                  </span>
                </div>

                <h3 style={{color:'#fff', fontSize:'15px', fontWeight:600, margin:'0 0 6px', letterSpacing:'-0.02em'}}>{p.title}</h3>
                <p style={{color:'rgba(255,255,255,0.5)', fontSize:'14px', margin:'0 0 12px', lineHeight:1.6, letterSpacing:'-0.01em'}}>{p.body}</p>

                {/* Meta cards */}
                {p.type==='ride' && p.meta?.destination && (
                  <div style={{background:'rgba(96,165,250,0.08)', border:'1px solid rgba(96,165,250,0.15)',
                    borderRadius:'12px', padding:'10px 14px', marginBottom:'12px'}}>
                    <p style={{color:'#60A5FA', fontSize:'13px', margin:0, letterSpacing:'-0.01em'}}>
                      🚗 To {p.meta.destination} · {p.meta.rideDate} · {p.meta.seatsLeft} seats
                    </p>
                  </div>
                )}
                {p.type==='order' && p.meta?.restaurant && (
                  <div style={{background:'rgba(251,146,60,0.08)', border:'1px solid rgba(251,146,60,0.15)',
                    borderRadius:'12px', padding:'10px 14px', marginBottom:'12px'}}>
                    <p style={{color:'#FB923C', fontSize:'13px', margin:0, letterSpacing:'-0.01em'}}>
                      🍱 {p.meta.restaurant} · Order before {p.meta.orderDeadline}
                    </p>
                  </div>
                )}
                {p.type==='event' && p.meta?.venue && (
                  <div style={{background:'rgba(192,132,252,0.08)', border:'1px solid rgba(192,132,252,0.15)',
                    borderRadius:'12px', padding:'10px 14px', marginBottom:'12px'}}>
                    <p style={{color:'#C084FC', fontSize:'13px', margin:0, letterSpacing:'-0.01em'}}>
                      📍 {p.meta.venue} · {p.meta.eventDate}
                    </p>
                  </div>
                )}

                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center',
                  paddingTop:'12px', borderTop:'1px solid rgba(255,255,255,0.05)'}}>
                  <span style={{color:'rgba(255,255,255,0.2)', fontSize:'12px', letterSpacing:'-0.01em'}}>
                    {p.postedBy?.name} · {p.postedBy?.branch}
                  </span>
                  <div style={{display:'flex', gap:'14px', alignItems:'center'}}>
                    <button onClick={() => setOpenComment(openComment===p._id?null:p._id)} style={{
                      background:'none', border:'none', cursor:'pointer', padding:0,
                      color:'rgba(255,255,255,0.25)', fontSize:'13px', display:'flex',
                      alignItems:'center', gap:'5px', fontFamily:'Geist', transition:'color 0.15s'
                    }}
                    onMouseEnter={e=>e.currentTarget.style.color='rgba(255,255,255,0.6)'}
                    onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.25)'}>
                      💬 {p.comments?.length||0}
                    </button>
                    <button onClick={() => handleLike(p._id)} style={{
                      background:'none', border:'none', cursor:'pointer', padding:0,
                      color: liked?'#F87171':'rgba(255,255,255,0.25)', fontSize:'13px',
                      display:'flex', alignItems:'center', gap:'5px',
                      fontFamily:'Geist', transition:'color 0.15s'
                    }}>
                      {liked?'♥':'♡'} {p.likes?.length||0}
                    </button>
                  </div>
                </div>

                {/* Comments */}
                {openComment===p._id && (
                  <div style={{marginTop:'12px', paddingTop:'12px', borderTop:'1px solid rgba(255,255,255,0.05)'}}>
                    {p.comments?.slice(-3).map((c,i) => (
                      <div key={i} style={{display:'flex', gap:'8px', marginBottom:'8px'}}>
                        <span style={{color:'rgba(255,255,255,0.4)', fontSize:'12px', fontWeight:600, flexShrink:0}}>
                          {c.commentedBy?.name}
                        </span>
                        <span style={{color:'rgba(255,255,255,0.35)', fontSize:'12px', letterSpacing:'-0.01em'}}>{c.text}</span>
                      </div>
                    ))}
                    <div style={{display:'flex', gap:'8px', marginTop:'8px'}}>
                      <input className="input" style={{fontSize:'13px', padding:'9px 14px'}}
                        placeholder="Add a comment…" value={commentText}
                        onChange={e=>setCommentText(e.target.value)}
                        onKeyDown={e=>e.key==='Enter'&&handleComment(p._id)} />
                      <button className="btn-ghost" style={{padding:'9px 14px', flexShrink:0}}
                        onClick={() => handleComment(p._id)}>Send</button>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {showForm && <PostForm onClose={() => setShowForm(false)} onSuccess={() => { setShowForm(false); load() }} />}
    </div>
  )
}

function PostForm({ onClose, onSuccess }) {
  const [type, setType]       = useState('general')
  const [form, setForm]       = useState({ title:'', body:'' })
  const [meta, setMeta]       = useState({})
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const set  = (k,v) => setForm(f=>({...f,[k]:v}))
  const setM = (k,v) => setMeta(m=>({...m,[k]:v}))

  const handle = async (e) => {
    e.preventDefault(); setLoading(true)
    try { await api.createPost({ type, ...form, meta }); onSuccess() }
    catch(err) { setError(err.message) }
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
          <h2 style={{fontSize:'20px',fontWeight:600,color:'#fff',margin:0,letterSpacing:'-0.02em'}}>New post</h2>
          <button onClick={onClose} style={{background:'rgba(255,255,255,0.08)',border:'none',color:'rgba(255,255,255,0.5)',
            width:'32px',height:'32px',borderRadius:'99px',cursor:'pointer',fontSize:'16px',
            display:'flex',alignItems:'center',justifyContent:'center'}}>✕</button>
        </div>

        {error&&<div style={{background:'rgba(248,113,113,0.1)',border:'1px solid rgba(248,113,113,0.2)',
          borderRadius:'12px',padding:'12px 16px',color:'#F87171',fontSize:'14px',marginBottom:'16px'}}>{error}</div>}

        <form onSubmit={handle} style={{display:'flex',flexDirection:'column',gap:'16px'}}>
          {/* Type picker */}
          <div>
            <p style={{color:'rgba(255,255,255,0.3)',fontSize:'12px',fontWeight:500,letterSpacing:'0.04em',
              textTransform:'uppercase',margin:'0 0 10px'}}>Post type</p>
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'8px'}}>
              {POST_TYPES.slice(1).map(t=>(
                <button key={t.value} type="button" onClick={()=>setType(t.value)} style={{
                  padding:'10px 6px',fontSize:'12px',fontWeight:500,letterSpacing:'-0.01em',
                  border:`1px solid ${type===t.value?'rgba(255,255,255,0.3)':'rgba(255,255,255,0.07)'}`,
                  background:type===t.value?'rgba(255,255,255,0.08)':'transparent',
                  color:type===t.value?'#fff':'rgba(255,255,255,0.3)',
                  borderRadius:'12px',cursor:'pointer',transition:'all 0.15s'
                }}>{t.emoji} {t.label}</button>
              ))}
            </div>
          </div>

          {[['title','Title','What\'s this about?'],['body','Details','Tell the campus…']].map(([k,l,p])=>(
            <div key={k}>
              <p style={{color:'rgba(255,255,255,0.3)',fontSize:'12px',fontWeight:500,letterSpacing:'0.04em',
                textTransform:'uppercase',margin:'0 0 8px'}}>{l}</p>
              {k==='body'
                ? <textarea className="input" style={{resize:'none',height:'80px',fontSize:'14px'}}
                    placeholder={p} value={form[k]} onChange={e=>set(k,e.target.value)} required />
                : <input className="input" placeholder={p} value={form[k]} onChange={e=>set(k,e.target.value)} required />
              }
            </div>
          ))}

          {type==='ride' && (
            <>
              <input className="input" placeholder="Destination (e.g. Bangalore)" onChange={e=>setM('destination',e.target.value)} />
              <input className="input" placeholder="Date (e.g. Friday evening)" onChange={e=>setM('rideDate',e.target.value)} />
              <input className="input" type="number" placeholder="Seats available" onChange={e=>setM('seatsLeft',Number(e.target.value))} />
            </>
          )}
          {type==='order' && (
            <>
              <input className="input" placeholder="Restaurant name" onChange={e=>setM('restaurant',e.target.value)} />
              <input className="input" placeholder="Order deadline (e.g. 6:30 PM)" onChange={e=>setM('orderDeadline',e.target.value)} />
            </>
          )}
          {type==='event' && (
            <>
              <input className="input" placeholder="Venue" onChange={e=>setM('venue',e.target.value)} />
              <input className="input" placeholder="Date & time" onChange={e=>setM('eventDate',e.target.value)} />
            </>
          )}

          <button className="btn-primary" style={{width:'100%',justifyContent:'center'}} disabled={loading}>
            {loading?'Posting…':'Post to campus'}
          </button>
        </form>
      </div>
    </div>
  )
}
