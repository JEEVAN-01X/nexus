import { useState, useEffect } from 'react'
import { api } from '../api'
import { useAuth } from '../context/AuthContext'

const TYPES    = [['all','All'],['notes','Notes'],['assignment','Assignments'],['question_paper','Papers'],['syllabus','Syllabus']]
const BRANCHES = ['CSE','ISE','ECE','ME','Civil']

const typeColor = {
  notes:          { c:'#60A5FA', bg:'rgba(96,165,250,0.1)'  },
  assignment:     { c:'#C084FC', bg:'rgba(192,132,252,0.1)' },
  question_paper: { c:'#F87171', bg:'rgba(248,113,113,0.1)' },
  syllabus:       { c:'#34D399', bg:'rgba(52,211,153,0.1)'  },
  other:          { c:'rgba(255,255,255,0.4)', bg:'rgba(255,255,255,0.05)' },
}
const typeEmoji = { notes:'📝', assignment:'📋', question_paper:'📄', syllabus:'📚', other:'📎' }

export default function Notes() {
  const { user } = useAuth()
  const [notes, setNotes]   = useState([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [typeFilter, setTypeFilter]     = useState('all')
  const [branchFilter, setBranchFilter] = useState('all')
  const [search, setSearch] = useState('')

  const load = async () => {
    setLoading(true)
    try {
      const q={}
      if(typeFilter!=='all')   q.type=typeFilter
      if(branchFilter!=='all') q.branch=branchFilter
      if(search.trim())        q.search=search.trim()
      setNotes(await api.getNotes(q))
    } catch {}
    setLoading(false)
  }

  useEffect(()=>{load()},[typeFilter, branchFilter])

  const handleLike = async (id) => {
    try {
      const res = await api.likeNote(id)
      setNotes(n=>n.map(note=>note._id===id
        ? {...note, likes:res.liked?[...(note.likes||[]),user._id]:(note.likes||[]).filter(l=>l!==user._id)}
        :note))
    } catch {}
  }

  return (
    <div style={{padding:'32px 20px 20px'}}>

      <div className="fade-up" style={{display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'24px'}}>
        <div>
          <h1 style={{fontSize:'26px', fontWeight:600, color:'#fff', margin:0, letterSpacing:'-0.03em'}}>
            Study Material
          </h1>
          <p style={{color:'rgba(255,255,255,0.3)', fontSize:'13px', marginTop:'4px', letterSpacing:'-0.01em'}}>
            {loading?'Loading…':`${notes.length} files`}
          </p>
        </div>
        <button className="btn-primary" style={{padding:'10px 18px', fontSize:'13px'}} onClick={()=>setShowForm(true)}>
          + Upload
        </button>
      </div>

      {/* Search */}
      <div className="fade-up stagger-1" style={{position:'relative', marginBottom:'14px'}}>
        <svg style={{position:'absolute',left:'14px',top:'50%',transform:'translateY(-50%)',opacity:0.3}} width="16" height="16" fill="none" stroke="white" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/><path strokeLinecap="round" d="m21 21-4.35-4.35"/>
        </svg>
        <input className="input" style={{paddingLeft:'42px'}} placeholder="Search subjects, topics…"
          value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={e=>e.key==='Enter'&&load()} />
      </div>

      {/* Filters */}
      <div className="fade-up stagger-2" style={{display:'flex', gap:'8px', overflowX:'auto', marginBottom:'8px', paddingBottom:'2px'}}>
        {TYPES.map(([v,l])=>(
          <button key={v} className={`pill ${typeFilter===v?'active':'inactive'}`} onClick={()=>setTypeFilter(v)}>{l}</button>
        ))}
      </div>
      <div className="fade-up stagger-2" style={{display:'flex', gap:'8px', overflowX:'auto', marginBottom:'22px', paddingBottom:'2px'}}>
        <button className={`pill ${branchFilter==='all'?'active':'inactive'}`} onClick={()=>setBranchFilter('all')}>All</button>
        {BRANCHES.map(b=>(
          <button key={b} className={`pill ${branchFilter===b?'active':'inactive'}`} onClick={()=>setBranchFilter(b)}>{b}</button>
        ))}
      </div>

      {loading ? (
        <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
          {[1,2,3].map(i=><div key={i} className="skeleton" style={{height:'92px'}} />)}
        </div>
      ) : notes.length===0 ? (
        <div style={{textAlign:'center', padding:'80px 0'}}>
          <p style={{fontSize:'40px', marginBottom:'12px'}}>📭</p>
          <p style={{color:'rgba(255,255,255,0.2)', fontSize:'16px', fontWeight:500, letterSpacing:'-0.02em'}}>Nothing here yet</p>
          <p style={{color:'rgba(255,255,255,0.1)', fontSize:'13px', marginTop:'6px'}}>Be the first to upload</p>
        </div>
      ) : (
        <div className="fade-up stagger-3" style={{display:'flex', flexDirection:'column', gap:'10px'}}>
          {notes.map(n => {
            const s = typeColor[n.type]||typeColor.other
            const liked = (n.likes||[]).includes(user?._id)
            return (
              <div key={n._id} className="card-hover">
                <div style={{display:'flex', gap:'14px', alignItems:'flex-start'}}>
                  <div style={{width:'44px', height:'44px', borderRadius:'12px', flexShrink:0,
                    background:s.bg, display:'flex', alignItems:'center', justifyContent:'center', fontSize:'20px'}}>
                    {typeEmoji[n.type]||'📎'}
                  </div>
                  <div style={{flex:1, minWidth:0}}>
                    <p style={{color:'#fff', fontSize:'15px', fontWeight:600, margin:'0 0 4px',
                      letterSpacing:'-0.02em', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'}}>
                      {n.title}
                    </p>
                    <p style={{color:'rgba(255,255,255,0.35)', fontSize:'13px', margin:'0 0 10px', letterSpacing:'-0.01em'}}>
                      {n.subject}
                    </p>
                    <div style={{display:'flex', gap:'6px', flexWrap:'wrap'}}>
                      <span className="badge" style={{background:s.bg, color:s.c}}>
                        {n.type.replace('_',' ')}
                      </span>
                      <span className="badge" style={{background:'rgba(255,255,255,0.06)', color:'rgba(255,255,255,0.35)'}}>
                        {n.branch} · Sem {n.semester}
                      </span>
                    </div>
                  </div>
                  <div style={{display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'10px', flexShrink:0}}>
                    <a href={n.fileUrl} target="_blank" rel="noreferrer"
                      onClick={()=>api.downloadNote(n._id).catch(()=>{})}
                      style={{background:'#fff', color:'#000', fontSize:'12px', fontWeight:600,
                        padding:'7px 14px', borderRadius:'8px', textDecoration:'none',
                        letterSpacing:'-0.01em', whiteSpace:'nowrap'}}>
                      Open →
                    </a>
                    <button onClick={()=>handleLike(n._id)} style={{
                      background:'none', border:'none', cursor:'pointer', padding:0,
                      color:liked?'#F87171':'rgba(255,255,255,0.2)', fontSize:'13px',
                      display:'flex', alignItems:'center', gap:'5px',
                      fontFamily:'Geist, sans-serif', fontWeight:500, transition:'color 0.15s'
                    }}>
                      {liked?'♥':'♡'} {(n.likes||[]).length}
                    </button>
                  </div>
                </div>
                <div style={{marginTop:'14px', paddingTop:'12px', borderTop:'1px solid rgba(255,255,255,0.05)',
                  display:'flex', justifyContent:'space-between'}}>
                  <span style={{color:'rgba(255,255,255,0.2)', fontSize:'12px'}}>by {n.uploadedBy?.name}</span>
                  <span style={{color:'rgba(255,255,255,0.1)', fontSize:'12px'}}>{n.downloads} views</span>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {showForm && <UploadForm onClose={()=>setShowForm(false)} onSuccess={()=>{setShowForm(false);load()}} />}
    </div>
  )
}

function UploadForm({onClose, onSuccess}) {
  const {user} = useAuth()
  const [form,setForm]=useState({title:'',subject:'',branch:user?.branch||'CSE',semester:user?.semester||1,type:'notes',fileUrl:'',tags:''})
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState('')
  const set=(k,v)=>setForm(f=>({...f,[k]:v}))

  const handle=async(e)=>{
    e.preventDefault(); setLoading(true)
    try {
      await api.createNote({...form,fileType:'drive_link',semester:Number(form.semester),
        tags:form.tags.split(',').map(t=>t.trim()).filter(Boolean)})
      onSuccess()
    } catch(err){setError(err.message)}
    finally{setLoading(false)}
  }

  return (
    <div style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.85)',zIndex:50,display:'flex',alignItems:'flex-end',justifyContent:'center'}}
      onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div style={{width:'100%',maxWidth:'480px',background:'#111',borderRadius:'24px 24px 0 0',
        padding:'8px 20px 40px',maxHeight:'92vh',overflowY:'auto',
        borderTop:'1px solid rgba(255,255,255,0.08)'}}>
        <div style={{width:'32px',height:'4px',background:'rgba(255,255,255,0.15)',
          borderRadius:'99px',margin:'12px auto 24px'}} />
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'24px'}}>
          <h2 style={{fontSize:'20px',fontWeight:600,color:'#fff',margin:0,letterSpacing:'-0.02em'}}>Upload material</h2>
          <button onClick={onClose} style={{background:'rgba(255,255,255,0.08)',border:'none',color:'rgba(255,255,255,0.5)',
            width:'32px',height:'32px',borderRadius:'99px',cursor:'pointer',fontSize:'16px',display:'flex',
            alignItems:'center',justifyContent:'center'}}>✕</button>
        </div>

        {error&&<div style={{background:'rgba(248,113,113,0.1)',border:'1px solid rgba(248,113,113,0.2)',
          borderRadius:'12px',padding:'12px 16px',color:'#F87171',fontSize:'14px',marginBottom:'16px'}}>{error}</div>}

        <form onSubmit={handle} style={{display:'flex',flexDirection:'column',gap:'16px'}}>
          {[['title','Title','e.g. DBMS Unit 3 Notes'],['subject','Subject','e.g. Database Management']].map(([k,l,p])=>(
            <div key={k}>
              <p style={{color:'rgba(255,255,255,0.3)',fontSize:'12px',fontWeight:500,letterSpacing:'0.04em',
                textTransform:'uppercase',margin:'0 0 8px'}}>{l}</p>
              <input className="input" placeholder={p} value={form[k]} onChange={e=>set(k,e.target.value)} required />
            </div>
          ))}

          <div>
            <p style={{color:'rgba(255,255,255,0.3)',fontSize:'12px',fontWeight:500,letterSpacing:'0.04em',
              textTransform:'uppercase',margin:'0 0 10px'}}>Type</p>
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'8px'}}>
              {[['notes','📝 Notes'],['assignment','📋 Assignment'],['question_paper','📄 Papers'],['syllabus','📚 Syllabus'],['other','📎 Other']].map(([v,l])=>(
                <button key={v} type="button" onClick={()=>set('type',v)} style={{
                  padding:'10px 6px',fontSize:'12px',fontWeight:500,
                  border:`1px solid ${form.type===v?'rgba(255,255,255,0.3)':'rgba(255,255,255,0.07)'}`,
                  background:form.type===v?'rgba(255,255,255,0.08)':'transparent',
                  color:form.type===v?'#fff':'rgba(255,255,255,0.3)',
                  borderRadius:'12px',cursor:'pointer',transition:'all 0.15s',
                  letterSpacing:'-0.01em'
                }}>{l}</button>
              ))}
            </div>
          </div>

          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'12px'}}>
            {[['branch','Branch',BRANCHES.map(b=>({v:b,l:b}))],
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

          <div>
            <p style={{color:'rgba(255,255,255,0.3)',fontSize:'12px',fontWeight:500,letterSpacing:'0.04em',
              textTransform:'uppercase',margin:'0 0 8px'}}>File link</p>
            <input className="input" placeholder="https://drive.google.com/…" value={form.fileUrl}
              onChange={e=>set('fileUrl',e.target.value)} required />
          </div>

          <input className="input" placeholder="Tags: dbms, unit3 (optional)" value={form.tags}
            onChange={e=>set('tags',e.target.value)} />

          <button className="btn-primary" style={{width:'100%',justifyContent:'center'}} disabled={loading}>
            {loading?'Uploading…':'Upload  +5 rep'}
          </button>
        </form>
      </div>
    </div>
  )
}
