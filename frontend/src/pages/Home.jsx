import { useAuth } from '../context/AuthContext'

export default function Home({ goTo }) {
  const { user } = useAuth()
  const rep = user?.reputation || 0
  const h = new Date().getHours()
  const greeting = h < 12 ? 'Morning' : h < 17 ? 'Afternoon' : 'Evening'
  const level = rep>=100?{l:'Legend',c:'#FFB800',bg:'rgba(255,184,0,0.1)'}
    : rep>=50 ?{l:'Expert', c:'#00D46A',bg:'rgba(0,212,106,0.1)'}
    : rep>=20 ?{l:'Helper', c:'#60A5FA',bg:'rgba(96,165,250,0.1)'}
    :          {l:'Newcomer',c:'rgba(255,255,255,0.4)',bg:'rgba(255,255,255,0.06)'}

  const actions = [
    { label:'Notes',   sub:'Study material',    tab:'notes',   icon:'📚' },
    { label:'Doubts',  sub:'Ask & answer',       tab:'doubts',  icon:'💡' },
    { label:'Campus',  sub:'Events & updates',   tab:'feed',    icon:'🏛️' },
    { label:'Profile', sub:'Your identity',      tab:'profile', icon:'✦' },
  ]

  return (
    <div style={{padding:'32px 20px 20px', display:'flex', flexDirection:'column', gap:'28px'}}>

      {/* Greeting */}
      <div className="fade-up">
        <p style={{color:'rgba(255,255,255,0.3)', fontSize:'13px', fontWeight:500, margin:0, letterSpacing:'0.01em'}}>
          {greeting}, {user?.name?.split(' ')[0]}
        </p>
        <h1 style={{fontSize:'28px', fontWeight:600, color:'#fff', margin:'6px 0 0', letterSpacing:'-0.03em', lineHeight:1.2}}>
          What do you need today?
        </h1>
      </div>

      {/* Student card — CRED style */}
      <div className="fade-up stagger-1" style={{
        background:'linear-gradient(135deg, #161616 0%, #111111 100%)',
        border:'1px solid rgba(255,255,255,0.08)',
        borderRadius:'20px', padding:'22px', position:'relative', overflow:'hidden'
      }}>
        {/* subtle glow */}
        <div style={{position:'absolute', top:'-40px', right:'-40px', width:'160px', height:'160px',
          borderRadius:'50%', background:'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)',
          pointerEvents:'none'}} />

        {/* Student info */}
        <div style={{marginBottom:'20px'}}>
          <p style={{color:'rgba(255,255,255,0.25)', fontSize:'11px', fontWeight:500,
            letterSpacing:'0.08em', textTransform:'uppercase', margin:'0 0 10px'}}>Student</p>
          <p style={{color:'#fff', fontSize:'18px', fontWeight:600, margin:'0 0 6px', letterSpacing:'-0.02em'}}>
            {user?.name}
          </p>
          <p style={{color:'rgba(255,255,255,0.35)', fontSize:'13px', fontFamily:'Geist Mono, monospace',
            margin:'0 0 4px', letterSpacing:'0.02em'}}>{user?.rollNumber}</p>
          <p style={{color:'rgba(255,255,255,0.25)', fontSize:'13px', margin:0}}>
            {user?.branch} · Semester {user?.semester}
          </p>
        </div>

        {/* Divider */}
        <div style={{height:'1px', background:'rgba(255,255,255,0.06)', marginBottom:'18px'}} />

        {/* Rep row */}
        <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
          <div>
            <p style={{color:'rgba(255,255,255,0.25)', fontSize:'11px', fontWeight:500,
              letterSpacing:'0.08em', textTransform:'uppercase', margin:'0 0 6px'}}>Reputation</p>
            <p style={{color:'#fff', fontSize:'32px', fontWeight:700, margin:0, letterSpacing:'-0.03em', lineHeight:1}}>
              {rep}
            </p>
          </div>
          <span style={{
            background: level.bg,
            color: level.c,
            fontSize:'12px', fontWeight:600,
            padding:'7px 16px', borderRadius:'99px',
            letterSpacing:'-0.01em'
          }}>{level.l}</span>
        </div>

        {/* Progress */}
        <div style={{marginTop:'14px', background:'rgba(255,255,255,0.05)', borderRadius:'99px', height:'2px'}}>
          <div style={{
            background:'rgba(255,255,255,0.4)', borderRadius:'99px', height:'2px',
            width:`${Math.min(rep/100*100,100)}%`, transition:'width 0.8s cubic-bezier(0.16,1,0.3,1)'
          }} />
        </div>
        <p style={{color:'rgba(255,255,255,0.15)', fontSize:'11px', fontFamily:'Geist Mono', marginTop:'6px',
          letterSpacing:'0.01em'}}>{Math.max(0,100-rep)} to Legend</p>
      </div>

      {/* Actions grid */}
      <div className="fade-up stagger-2">
        <p style={{color:'rgba(255,255,255,0.25)', fontSize:'12px', fontWeight:500,
          letterSpacing:'0.06em', textTransform:'uppercase', margin:'0 0 14px'}}>Quick access</p>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px'}}>
          {actions.map(a => (
            <button key={a.tab} onClick={()=>goTo(a.tab)} style={{
              background:'#111', border:'1px solid rgba(255,255,255,0.07)',
              borderRadius:'16px', padding:'18px 16px', textAlign:'left',
              cursor:'pointer', transition:'all 0.2s'
            }}
            onMouseEnter={e=>{e.currentTarget.style.background='#181818'; e.currentTarget.style.borderColor='rgba(255,255,255,0.12)'}}
            onMouseLeave={e=>{e.currentTarget.style.background='#111'; e.currentTarget.style.borderColor='rgba(255,255,255,0.07)'}}>
              <span style={{fontSize:'22px', display:'block', marginBottom:'12px'}}>{a.icon}</span>
              <p style={{color:'#fff', fontSize:'14px', fontWeight:600, margin:'0 0 4px', letterSpacing:'-0.02em'}}>{a.label}</p>
              <p style={{color:'rgba(255,255,255,0.3)', fontSize:'12px', margin:0, letterSpacing:'-0.01em'}}>{a.sub}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Earn rep */}
      <div className="fade-up stagger-3" style={{background:'#111', border:'1px solid rgba(255,255,255,0.06)', borderRadius:'16px', padding:'18px'}}>
        <p style={{color:'rgba(255,255,255,0.25)', fontSize:'12px', fontWeight:500,
          letterSpacing:'0.06em', textTransform:'uppercase', margin:'0 0 14px'}}>How to earn rep</p>
        {[['Upload notes','+5','#60A5FA'],['Post an answer','+3','#34D399'],['Answer accepted','+10','#FFB800']].map(([a,r,c])=>(
          <div key={a} style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'10px'}}>
            <span style={{color:'rgba(255,255,255,0.5)', fontSize:'14px', letterSpacing:'-0.01em'}}>{a}</span>
            <span style={{color:c, fontSize:'13px', fontFamily:'Geist Mono', fontWeight:500}}>{r}</span>
          </div>
        ))}
      </div>

    </div>
  )
}
