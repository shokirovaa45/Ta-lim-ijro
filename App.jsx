import React, { useState } from 'react'
import {
  BookOpen, Bell, Home, ClipboardList, ChartNoAxesCombined, Users, MessageCircle,
  Megaphone, UserRound, Settings, LogOut, Search, Menu, X, CheckCircle2,
  Clock3, FileText, Leaf, Cpu, Dumbbell, Camera, HeartHandshake, GraduationCap,
  Palette, ArrowUpRight, CalendarDays, Send, Plus, ChevronRight, Sun, Moon
} from 'lucide-react'

const directions = [
  { name: 'Ekologiya', Icon: Leaf, status: 'Onlayn', percent: 100, color: '#159b78' },
  { name: 'IT va sun’iy intellekt', Icon: Cpu, status: 'Onlayn', percent: 90, color: '#4378db' },
  { name: 'Sport', Icon: Dumbbell, status: 'Offlayn', percent: 75, color: '#8b91b7' },
  { name: 'Media', Icon: Camera, status: 'Onlayn', percent: 100, color: '#b85d78' },
  { name: 'Ijtimoiy tashabbus', Icon: HeartHandshake, status: 'Offlayn', percent: 60, color: '#c58b48' },
  { name: 'Ta’lim', Icon: GraduationCap, status: 'Onlayn', percent: 85, color: '#6b70d8' },
  { name: 'Madaniyat', Icon: Palette, status: 'Onlayn', percent: 95, color: '#a74f70' }
]
const menu = [
  ['Bosh sahifa', Home], ['Topshiriqlar', ClipboardList], ['Hisobotlar', ChartNoAxesCombined],
  ['Guruhlar', Users], ['Chat', MessageCircle], ['Yangiliklar', Megaphone],
  ['Profil', UserRound], ['Sozlamalar', Settings]
]
const news = [
  { title: 'Platforma yangilandi', desc: 'Endi yanada qulay va tez ishlaydi.', date: '06.12.2026', icon: BookOpen, kind: 'brand' },
  { title: 'Maktabimiz yutug‘i', desc: 'Viloyat tanlovida 1-o‘rin!', date: '05.12.2026', icon: CheckCircle2, kind: 'award' },
  { title: 'Muhim eslatma', desc: 'Topshiriq muddati: 7-dekabr, 23:59', date: '05.12.2026', icon: CalendarDays, kind: 'remind' }
]
function App() {
  const [active, setActive] = useState('Bosh sahifa')
  const [dark, setDark] = useState(true)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [notice, setNotice] = useState(false)
  const [showTask, setShowTask] = useState(false)
  const [tasks, setTasks] = useState([
    { title: 'Maktab tadbirlari bo‘yicha hisobot', direction: 'Barcha koordinatorlar', due: '7-dekabr, 23:59', state: 'Jarayonda' },
    { title: 'Ekologik aksiya rejasini tayyorlash', direction: 'Ekologiya', due: '8-dekabr, 18:00', state: 'Bajarilgan' },
    { title: 'Haftalik faoliyat hisoboti', direction: 'Media', due: '9-dekabr, 12:00', state: 'Kutilmoqda' }
  ])
  const [taskTitle, setTaskTitle] = useState('')
  const [taskTarget, setTaskTarget] = useState('Barcha koordinatorlar')
  const [toast, setToast] = useState('')
  const notify = (msg) => { setToast(msg); window.setTimeout(() => setToast(''), 2400) }
  const submitTask = (e) => {
    e.preventDefault()
    if (!taskTitle.trim()) return
    setTasks([{ title: taskTitle, direction: taskTarget, due: 'Muddat belgilanmagan', state: 'Kutilmoqda' }, ...tasks])
    setTaskTitle(''); setShowTask(false); setActive('Topshiriqlar'); notify('Topshiriq demo sifatida qo‘shildi')
  }
  const currentMenu = menu.find(([label]) => label === active)
  return <div className={dark ? 'app dark' : 'app light'}>
    <aside className={`sidebar ${mobileOpen ? 'open' : ''}`}>
      <div className="brand"><div className="brand-mark"><BookOpen size={34}/><span>★</span></div><div><b>Ta’limIjro</b><small>Bir jamoa — katta maqsad!</small></div><button className="close-mobile" onClick={()=>setMobileOpen(false)}><X/></button></div>
      <nav>{menu.map(([label, Icon]) => <button key={label} className={active===label?'nav-item active':'nav-item'} onClick={()=>{setActive(label);setMobileOpen(false)}}><Icon size={19}/><span>{label}</span>{label==='Chat'&&<i className="count">3</i>}</button>)}</nav>
      <button className="logout" onClick={()=>notify('Demo rejimida chiqish o‘chirilgan')}><LogOut size={18}/> Chiqish</button>
      <div className="sidebar-motto">Ta’limda birlik —<br/> muvaffaqiyat kaliti!</div>
    </aside>
    {mobileOpen && <div className="scrim" onClick={()=>setMobileOpen(false)} />}
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMobileOpen(true)}><Menu/></button><div className="school-label">7-maktab <span>/</span> Maktab lideri</div><div className="top-actions"><div className="search"><Search size={17}/><input placeholder="Qidirish..." value={query} onChange={e=>setQuery(e.target.value)}/></div><button className="icon-btn" onClick={()=>setNotice(!notice)} aria-label="Bildirishnomalar"><Bell size={19}/><i className="dot"/></button><button className="icon-btn" onClick={()=>setDark(!dark)} aria-label="Rang rejimi">{dark?<Sun size={19}/>:<Moon size={19}/>}</button><div className="user"><div className="avatar">SX</div><div><b>Shokirova Xontillaxon</b><small>Maktab lideri</small></div></div></div></header>
      {notice && <div className="notification-pop"><b>Bildirishnomalar</b><p>3 ta yangi bildirishnoma mavjud.</p><p>Yangi topshiriq va xabarlarni tekshiring.</p></div>}
      <div className="content">
        {active==='Bosh sahifa' ? <>
          <section className="hero"><div className="hero-glow"/><div className="hero-copy"><span className="eyebrow">TA’LIMIJRO • 7-MAKTAB</span><h1>Assalomu alaykum,<br/><em>Shokirova Xontillaxon!</em></h1><p>Maktab jamoasi faoliyatini bir joydan kuzating va muvofiqlashtiring.</p><div className="hero-quote">“Yangi yutuqlar sari birgalikda!”</div></div><div className="hero-symbol"><BookOpen size={92}/><span>★</span></div></section>
          <div className="stats-grid">
            <Stat icon={Users} value="7" label="Koordinatorlar" sub="Jamoa tarkibi" tone="blue"/>
            <Stat icon={ClipboardList} value={String(tasks.length+21)} label="Jami topshiriqlar" sub="Barcha topshiriqlar" tone="violet"/>
            <Stat icon={CheckCircle2} value="20" label="Bajarilgan" sub="83% bajarilgan" tone="green"/>
            <Stat icon={Clock3} value="2" label="Muddati o‘tgan" sub="E’tibor talab qiladi" tone="red"/>
            <Stat icon={FileText} value="3" label="Kutilayotgan hisobot" sub="Ko‘rib chiqish kerak" tone="gold"/>
          </div>
          <div className="two-col">
            <section className="panel news-panel"><PanelTitle icon={Megaphone} title="So‘nggi yangiliklar" action="Barchasi" onClick={()=>setActive('Yangiliklar')}/>{news.map((n,i)=><div className="news-row" key={n.title}><div className={`news-icon ${n.kind}`}><n.icon size={22}/></div><div className="news-text"><b>{n.title}</b><p>{n.desc}</p></div><time>{n.date}</time></div>)}</section>
            <section className="panel"><PanelTitle icon={ChartNoAxesCombined} title="Koordinatorlar faolligi" action="Barchasi" onClick={()=>setActive('Guruhlar')}/>{directions.map(({name,Icon,status,percent,color})=><div className="direction-row" key={name}><div className="direction-icon" style={{'--accent':color}}><Icon size={16}/></div><b>{name}</b><span className={status==='Onlayn'?'online':'offline'}>{status}</span><div className="progress"><i style={{width:percent+'%',background:color}}/></div><strong>{percent}%</strong></div>)}</section>
          </div>
          <div className="two-col lower">
            <section className="panel task-panel"><PanelTitle icon={ClipboardList} title="Topshiriqlar holati" action="Topshiriqlar" onClick={()=>setActive('Topshiriqlar')}/><div className="task-chart-wrap"><div className="donut"><div><b>24</b><small>ta</small></div></div><div className="legend"><p><i className="green-dot"/>Bajarilgan <b>20 (83%)</b></p><p><i className="yellow-dot"/>Kechikkan <b>1 (4%)</b></p><p><i className="red-dot"/>Bajarilmagan <b>3 (13%)</b></p></div></div></section>
            <section className="panel activity-panel"><PanelTitle icon={Clock3} title="So‘nggi faoliyat" action="Barchasi" onClick={()=>setActive('Hisobotlar')}/><Activity icon={FileText} title="Maktab tadbirlari hisoboti topshirildi" desc="Ekologiya koordinatori tomonidan" time="Bugun 16:45"/><Activity icon={MessageCircle} title="Yangi xabar: Tuman lideri" desc="Viloyat seminari haqida" time="Bugun 15:30"/><Activity icon={CheckCircle2} title="Hisobot qabul qilindi" desc="Media yo‘nalishi bo‘yicha" time="Bugun 14:20"/></section>
          </div>
        </> : <section className="page-panel panel">
          <div className="page-heading"><div><span className="eyebrow">TA’LIMIJRO / 7-MAKTAB</span><h1>{active}</h1><p>Bu bo‘lim maktab lideri uchun demo rejimida.</p></div>{active==='Topshiriqlar'&&<button className="primary-btn" onClick={()=>setShowTask(true)}><Plus size={17}/> Topshiriq yuborish</button>}</div>
          {active==='Topshiriqlar' ? <div className="task-list">{tasks.filter(t=>(t.title+' '+t.direction).toLowerCase().includes(query.toLowerCase())).map((t,i)=><div className="task-item" key={i}><div className="task-file"><ClipboardList/></div><div className="task-info"><b>{t.title}</b><p>{t.direction} · {t.due}</p></div><span className={'pill '+(t.state==='Bajarilgan'?'done':t.state==='Jarayonda'?'progressing':'pending')}>{t.state}</span></div>)}</div>
          : active==='Guruhlar' ? <div className="group-grid"><div className="group-card"><Users/><b>Maktab jamoasi</b><p>7 koordinator + lider + maslahatchi</p><span>9 a’zo</span></div><div className="group-card"><Users/><b>Tuman liderlari</b><p>Hududiy liderlar bilan muloqot</p><span>Guruh</span></div></div>
          : active==='Yangiliklar' ? news.map(n=><div className="task-item"><Megaphone/><div className="task-info"><b>{n.title}</b><p>{n.desc}</p></div><time>{n.date}</time></div>)
          : <div className="empty-state"><div className="empty-icon">{currentMenu && React.createElement(currentMenu[1],{size:32})}</div><h3>{active} bo‘limi</h3><p>Ushbu bo‘limning to‘liq funksiyalari keyingi bosqichda qo‘shiladi.</p><button className="secondary-btn" onClick={()=>setActive('Bosh sahifa')}>Bosh sahifaga qaytish</button></div>}
        </section>}
        <footer>© 2026 Ta’limIjro <span>Bir jamoa — katta maqsad!</span><span>Frontend demo • 1.0</span></footer>
      </div>
    </main>
    {showTask&&<div className="modal-backdrop" onClick={()=>setShowTask(false)}><form className="modal" onSubmit={submitTask} onClick={e=>e.stopPropagation()}><button type="button" className="modal-close" onClick={()=>setShowTask(false)}><X/></button><span className="eyebrow">YANGI TOPSHIRIQ</span><h2>Topshiriq yuborish</h2><label>Topshiriq mazmuni<input autoFocus value={taskTitle} onChange={e=>setTaskTitle(e.target.value)} placeholder="Topshiriq nomini kiriting" required/></label><label>Kimga yuboriladi<select value={taskTarget} onChange={e=>setTaskTarget(e.target.value)}><option>Barcha koordinatorlar</option>{directions.map(d=><option key={d.name}>{d.name}</option>)}</select></label><button className="primary-btn full" type="submit"><Send size={17}/> Yuborish</button></form></div>}
    {toast&&<div className="toast"><CheckCircle2 size={18}/>{toast}</div>}
  </div>
}
function Stat({icon:Icon,value,label,sub,tone}) { return <div className="stat-card"><div className={'stat-icon '+tone}><Icon size={23}/></div><b className="stat-value">{value}</b><span>{label}</span><small>{sub}</small></div> }
function PanelTitle({icon:Icon,title,action,onClick}) { return <div className="panel-title"><h2><Icon size={19}/>{title}</h2><button onClick={onClick}>{action}<ArrowUpRight size={15}/></button></div> }
function Activity({icon:Icon,title,desc,time}) { return <div className="activity-row"><div className="activity-icon"><Icon size={17}/></div><div><b>{title}</b><p>{desc}</p></div><time>{time}</time></div> }
export default App
