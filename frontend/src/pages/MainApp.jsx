import { useState } from 'react'
import Home    from './Home'
import Notes   from './Notes'
import Doubts  from './Doubts'
import Feed    from './Feed'
import Profile from './Profile'

const tabs = [
  { id:'home',    label:'Home',   Icon: ({a}) => <svg width="22" height="22" fill={a?'#fff':'none'} stroke={a?'#fff':'rgba(255,255,255,0.3)'} strokeWidth={1.8} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z"/><path strokeLinecap="round" strokeLinejoin="round" d="M9 21V12h6v9"/></svg> },
  { id:'notes',   label:'Notes',  Icon: ({a}) => <svg width="22" height="22" fill={a?'#fff':'none'} stroke={a?'#fff':'rgba(255,255,255,0.3)'} strokeWidth={1.8} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6M9 16h4M7 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2h-2M9 4a2 2 0 002 2h2a2 2 0 002-2M9 4a2 2 0 012-2h2a2 2 0 012 2"/></svg> },
  { id:'doubts',  label:'Doubts', Icon: ({a}) => <svg width="22" height="22" fill={a?'#fff':'none'} stroke={a?'#fff':'rgba(255,255,255,0.3)'} strokeWidth={1.8} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> },
  { id:'feed',    label:'Campus', Icon: ({a}) => <svg width="22" height="22" fill={a?'#fff':'none'} stroke={a?'#fff':'rgba(255,255,255,0.3)'} strokeWidth={1.8} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l6 6v8a2 2 0 01-2 2zM9 14h6M9 10h4"/></svg> },
  { id:'profile', label:'Me',     Icon: ({a}) => <svg width="22" height="22" fill={a?'#fff':'none'} stroke={a?'#fff':'rgba(255,255,255,0.3)'} strokeWidth={1.8} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg> },
]

export default function MainApp() {
  const [tab, setTab] = useState('home')
  return (
    <div style={{minHeight:'100vh', background:'#080808', display:'flex', flexDirection:'column', maxWidth:'480px', margin:'0 auto'}}>
      <div style={{flex:1, overflowY:'auto', paddingBottom:'72px'}}>
        {tab==='home'    && <Home    goTo={setTab} />}
        {tab==='notes'   && <Notes   />}
        {tab==='doubts'  && <Doubts  />}
        {tab==='feed'    && <Feed    />}
        {tab==='profile' && <Profile />}
      </div>
      <nav style={{
        position:'fixed', bottom:0, left:'50%', transform:'translateX(-50%)',
        width:'100%', maxWidth:'480px',
        background:'rgba(8,8,8,0.92)', backdropFilter:'blur(20px)',
        borderTop:'1px solid rgba(255,255,255,0.06)', zIndex:50,
        paddingBottom:'env(safe-area-inset-bottom)'
      }}>
        <div style={{display:'flex'}}>
          {tabs.map(t => (
            <button key={t.id} onClick={()=>setTab(t.id)} style={{
              flex:1, display:'flex', flexDirection:'column', alignItems:'center',
              gap:'4px', padding:'12px 0 10px',
              background:'none', border:'none', cursor:'pointer', transition:'opacity 0.15s'
            }}>
              <t.Icon a={tab===t.id} />
              <span style={{
                fontSize:'10px', fontWeight:600, letterSpacing:'0.01em',
                color: tab===t.id ? '#fff' : 'rgba(255,255,255,0.25)',
                transition:'color 0.15s'
              }}>{t.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  )
}
