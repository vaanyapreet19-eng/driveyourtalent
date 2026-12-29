import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import {
  ArrowLeft, ArrowRight, Award, BookOpen, Check, CheckCircle2, ChevronRight,
  CircleHelp, Clock3, Compass, GraduationCap, Home, Layers3, LogOut, Menu,
  Search, ShieldCheck, Sparkles, Target, UserRound, X,
} from 'lucide-react'
import type { Session } from '@supabase/supabase-js'
import type { CSSProperties, ReactNode } from 'react'
import { categories, courses } from './data'
import type { Course, Lesson, Module } from './data'
import { isSupabaseConfigured, supabase } from './lib/supabase'

type View = 'home' | 'explore' | 'progress' | 'profile' | 'course' | 'lesson'
type Profile = { display_name: string; learning_level: string; weekly_goal_minutes: number }
type ProgressRow = { lesson_id: string; course_id: string; completed_at: string }

const emptyProfile: Profile = { display_name: '', learning_level: 'Beginner', weekly_goal_minutes: 60 }
const allLessons = courses.flatMap(course => course.modules.flatMap(mod => mod.lessons.map(item => ({ ...item, courseId: course.id }))))

function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [authMode, setAuthMode] = useState<'signup' | 'login'>('signup')
  const [authName, setAuthName] = useState('')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [authMessage, setAuthMessage] = useState('')
  const [authBusy, setAuthBusy] = useState(false)
  const [view, setView] = useState<View>('home')
  const [activeCourse, setActiveCourse] = useState<Course | null>(null)
  const [activeModule, setActiveModule] = useState<Module | null>(null)
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null)
  const [profile, setProfile] = useState<Profile>(emptyProfile)
  const [progress, setProgress] = useState<ProgressRow[]>([])
  const [progressLoading, setProgressLoading] = useState(false)
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [showBot, setShowBot] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!supabase) { setAuthLoading(false); return }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setAuthLoading(false) }).catch(() => { setAuthLoading(false); setNotice('Could not check your sign-in session. Please refresh and try again.') })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession))
    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session?.user || !supabase) { setProgress([]); setProfile(emptyProfile); return }
    let cancelled = false
    const load = async () => {
      setProgressLoading(true)
      const [profileResult, progressResult] = await Promise.all([
        supabase!.from('profiles').select('display_name, learning_level, weekly_goal_minutes').eq('id', session.user.id).maybeSingle(),
        supabase!.from('lesson_progress').select('lesson_id, course_id, completed_at').eq('user_id', session.user.id),
      ])
      if (cancelled) return
      if (profileResult.data) setProfile({ ...emptyProfile, ...profileResult.data })
      if (progressResult.data) setProgress(progressResult.data as ProgressRow[])
      if (profileResult.error) setNotice('Your profile could not be loaded. Please try again.')
      if (progressResult.error) setNotice('Learning progress could not be loaded. Please try again.')
      setProgressLoading(false)
    }
    void load()
    return () => { cancelled = true }
  }, [session?.user.id])

  useEffect(() => {
    if (!session) return
    const timer = window.setTimeout(() => setShowBot(true), 180000)
    return () => window.clearTimeout(timer)
  }, [session?.user.id])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 5000)
    return () => window.clearTimeout(timer)
  }, [notice])

  const completedIds = useMemo(() => new Set(progress.map(item => item.lesson_id)), [progress])
  const completedCount = progress.length
  const totalLessons = allLessons.length
  const overallPercent = Math.round((completedCount / totalLessons) * 100)
  const filteredCourses = courses.filter(course =>
    (category === 'All' || course.category === category) &&
    `${course.title} ${course.description} ${course.category}`.toLowerCase().includes(query.toLowerCase().trim()),
  )
  const inProgressCourses = courses.filter(course => progress.some(item => item.course_id === course.id) && course.modules.some(mod => mod.lessons.some(item => !completedIds.has(item.id))))
  const recommended = inProgressCourses[0] ?? courses[0]

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAuthMessage('')
    if (!supabase) { setAuthMessage('Connect Supabase first. Follow the setup steps in the project README.'); return }
    if (authPassword.length < 8) { setAuthMessage('Use a password with at least 8 characters.'); return }
    setAuthBusy(true)
    try {
      if (authMode === 'signup') {
        if (authName.trim().length < 2 || authName.trim().length > 50) { setAuthMessage('Enter a display name between 2 and 50 characters.'); return }
        const { data, error } = await supabase.auth.signUp({
          email: authEmail.trim(), password: authPassword,
          options: { data: { display_name: authName.trim() }, emailRedirectTo: window.location.origin },
        })
        if (error) throw error
        if (data.session) setNotice('Your account is ready. Welcome to DriveYourTalent!')
        else setAuthMessage('Check your email for a confirmation link. You can sign in after confirming your address.')
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: authEmail.trim(), password: authPassword })
        if (error) throw error
      }
    } catch (error) {
      setAuthMessage(error instanceof Error ? error.message : 'Authentication failed. Please try again.')
    } finally { setAuthBusy(false) }
  }

  async function signOut() {
    if (!supabase) return
    const { error } = await supabase.auth.signOut()
    if (error) setNotice('Could not sign out. Please try again.')
    else { setView('home'); setActiveCourse(null); setActiveLesson(null); setNotice('You have signed out.') }
  }

  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!session || !supabase) return
    const safeName = profile.display_name.trim()
    if (safeName.length < 2 || safeName.length > 50) { setNotice('Display name must be between 2 and 50 characters.'); return }
    const { error } = await supabase.from('profiles').upsert({ id: session.user.id, display_name: safeName, learning_level: profile.learning_level, weekly_goal_minutes: profile.weekly_goal_minutes })
    if (error) setNotice('Profile could not be saved. Check your connection and try again.')
    else setNotice('Your learning preferences have been saved.')
  }

  async function completeLesson() {
    if (!session || !supabase || !activeCourse || !activeLesson) return
    const { error } = await supabase.from('lesson_progress').upsert({ user_id: session.user.id, course_id: activeCourse.id, lesson_id: activeLesson.id }, { onConflict: 'user_id,lesson_id' })
    if (error) { setNotice('Progress could not be saved. Please try again.'); return }
    setProgress(current => current.some(item => item.lesson_id === activeLesson.id) ? current : [...current, { lesson_id: activeLesson.id, course_id: activeCourse.id, completed_at: new Date().toISOString() }])
    setNotice('Lesson marked complete. Good work!')
  }

  function openCourse(course: Course) { setActiveCourse(course); setActiveModule(null); setActiveLesson(null); setView('course'); setMobileNav(false) }
  function openLesson(course: Course, mod: Module, item: Lesson) { setActiveCourse(course); setActiveModule(mod); setActiveLesson(item); setView('lesson') }
  function go(viewName: View) { setView(viewName); setMobileNav(false); if (viewName !== 'course' && viewName !== 'lesson') { setActiveCourse(null); setActiveModule(null); setActiveLesson(null) } }

  if (authLoading) return <div className="loading-screen"><div className="brand-mark">dy</div><p>Preparing your learning space…</p></div>

  if (!session) return <AuthScreen configured={isSupabaseConfigured} mode={authMode} setMode={setAuthMode} name={authName} setName={setAuthName} email={authEmail} setEmail={setAuthEmail} password={authPassword} setPassword={setAuthPassword} message={authMessage} busy={authBusy} onSubmit={handleAuth} />

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <a className="brand" href="#home" onClick={e => { e.preventDefault(); go('home') }}><span className="brand-mark">dy</span><span>DriveYour<span className="brand-accent">Talent</span></span></a>
        <div className="side-label">YOUR WORKSPACE</div>
        <nav className="side-nav" aria-label="Main navigation">
          <NavButton active={view === 'home'} icon={<Home size={18}/>} label="Overview" onClick={() => go('home')}/>
          <NavButton active={view === 'explore' || view === 'course' || view === 'lesson'} icon={<Compass size={18}/>} label="Explore skills" onClick={() => go('explore')}/>
          <NavButton active={view === 'progress'} icon={<Target size={18}/>} label="My progress" onClick={() => go('progress')}/>
          <NavButton active={view === 'profile'} icon={<UserRound size={18}/>} label="My profile" onClick={() => go('profile')}/>
        </nav>
        <div className="sidebar-spacer"/>
        <div className="bot-mini"><div className="bot-face">🤖</div><div><strong>Talent Bot</strong><span>Your learning companion</span></div><span className="online-dot"/></div>
        <button className="nav-button signout" onClick={signOut}><LogOut size={18}/> Sign out</button>
        <div className="side-foot">Discover. Develop. Drive your talent.</div>
      </aside>

      <main className="main-area">
        <header className="topbar"><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobileNav(v => !v)}><Menu size={20}/></button><div className="breadcrumb">Learning space <ChevronRight size={14}/> <span>{view === 'home' ? 'Overview' : view === 'explore' ? 'Explore skills' : view === 'progress' ? 'My progress' : view === 'profile' ? 'My profile' : view === 'course' ? activeCourse?.title : activeLesson?.title}</span></div><div className="top-user"><div className="avatar">{(profile.display_name || session.user.email || 'L').slice(0,1).toUpperCase()}</div><span>{profile.display_name || 'Learner'}</span></div></header>

        {notice && <div className="toast" role="status"><CheckCircle2 size={17}/>{notice}<button aria-label="Dismiss notification" onClick={() => setNotice('')}><X size={16}/></button></div>}

        {view === 'home' && <Dashboard name={profile.display_name} completed={completedCount} percent={overallPercent} course={recommended} progress={progress} onExplore={() => go('explore')} onCourse={openCourse} onProgress={() => go('progress')} loading={progressLoading}/>}
        {view === 'explore' && <Explore category={category} setCategory={setCategory} query={query} setQuery={setQuery} list={filteredCourses} completedIds={completedIds} onCourse={openCourse}/>}
        {view === 'progress' && <ProgressView progress={progress} completedIds={completedIds} onCourse={openCourse} loading={progressLoading}/>}
        {view === 'profile' && <ProfileView profile={profile} setProfile={setProfile} email={session.user.email ?? ''} onSave={saveProfile}/>}
        {view === 'course' && activeCourse && <CourseView course={activeCourse} completedIds={completedIds} onBack={() => go('explore')} onLesson={openLesson}/>}
        {view === 'lesson' && activeCourse && activeModule && activeLesson && <LessonView course={activeCourse} mod={activeModule} lesson={activeLesson} completed={completedIds.has(activeLesson.id)} onBack={() => setView('course')} onComplete={completeLesson}/>}

        <footer className="app-footer"><span>© {new Date().getFullYear()} DriveYourTalent</span><span>Built for curious minds · Learn at your own pace</span><span>Support contact to be configured</span></footer>
      </main>
      {mobileNav && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)}/>}
      {showBot && <div className="bot-popover" role="dialog" aria-labelledby="bot-title"><button className="bot-close" aria-label="Close Talent Bot message" onClick={() => setShowBot(false)}><X size={17}/></button><div className="bot-face large">🤖</div><div><span className="eyebrow">YOUR LEARNING COMPANION</span><h3 id="bot-title">Hey, I'm Talent Bot!</h3><p>I can help you find a learning path, break down a tricky idea and plan your next practice step. What you learn is up to you.</p><button className="text-action" onClick={() => { setShowBot(false); go('explore') }}>Explore learning paths <ArrowRight size={15}/></button></div></div>}
    </div>
  )
}

function AuthScreen(props: { configured: boolean; mode: 'signup' | 'login'; setMode: (mode: 'signup' | 'login') => void; name: string; setName: (v: string) => void; email: string; setEmail: (v: string) => void; password: string; setPassword: (v: string) => void; message: string; busy: boolean; onSubmit: (e: FormEvent<HTMLFormElement>) => void }) {
  return <div className="auth-page"><div className="auth-left"><a className="brand" href="#top"><span className="brand-mark">dy</span><span>DriveYour<span className="brand-accent">Talent</span></span></a><div className="auth-story"><span className="eyebrow">YOUR NEXT SKILL STARTS HERE</span><h1>Small steps.<br/><em>Real skills.</em><br/>New possibilities.</h1><p>Explore practical learning paths, build something useful and keep track of what you can do.</p><div className="auth-points"><span><CheckCircle2 size={17}/> Learn at your own pace</span><span><CheckCircle2 size={17}/> Practise with purpose</span><span><CheckCircle2 size={17}/> Track your progress</span></div></div><div className="auth-quote">“Discover. Develop. Drive your talent.”</div></div><div className="auth-right"><div className="auth-card"><div className="bot-welcome"><div className="bot-face hero">🤖</div><div><span className="eyebrow">MEET YOUR LEARNING COMPANION</span><h2>Welcome to DriveYourTalent</h2></div></div><p className="muted">{props.mode === 'signup' ? 'Create your learning space and start exploring.' : 'Welcome back. Continue building your skills.'}</p>{!props.configured && <div className="config-notice" role="status"><ShieldCheck size={17}/><span><strong>Setup required</strong><br/>Connect your Supabase project using the steps in README before account creation can work.</span></div>}<div className="auth-tabs"><button className={props.mode === 'signup' ? 'selected' : ''} onClick={() => props.setMode('signup')}>Create account</button><button className={props.mode === 'login' ? 'selected' : ''} onClick={() => props.setMode('login')}>Log in</button></div><form onSubmit={props.onSubmit} className="auth-form">{props.mode === 'signup' && <label>Display name<input value={props.name} onChange={e => props.setName(e.target.value)} minLength={2} maxLength={50} autoComplete="nickname" placeholder="How should we address you?" required/></label>}<label>Email address<input type="email" value={props.email} onChange={e => props.setEmail(e.target.value)} autoComplete="email" maxLength={254} placeholder="you@example.com" required/></label><label>Password<input type="password" value={props.password} onChange={e => props.setPassword(e.target.value)} autoComplete={props.mode === 'signup' ? 'new-password' : 'current-password'} minLength={8} maxLength={72} placeholder="At least 8 characters" required/></label>{props.message && <div className="form-message" role="alert">{props.message}</div>}<button className="primary-button full" type="submit" disabled={props.busy}>{props.busy ? 'Please wait…' : props.mode === 'signup' ? 'Create my account' : 'Log in'} <ArrowRight size={17}/></button></form><p className="auth-privacy"><ShieldCheck size={15}/> Your password is handled by Supabase Authentication. Never share it with anyone.</p><p className="auth-small">By continuing, you agree to use the platform responsibly. Privacy and age-appropriate safeguards must be completed before public launch.</p></div></div></div>
}

function NavButton({ active, icon, label, onClick }: { active: boolean; icon: ReactNode; label: string; onClick: () => void }) { return <button className={`nav-button ${active ? 'active' : ''}`} onClick={onClick}>{icon}<span>{label}</span>{active && <span className="nav-active-dot"/>}</button> }

function Dashboard({ name, completed, percent, course, progress, onExplore, onCourse, onProgress, loading }: { name: string; completed: number; percent: number; course: Course; progress: ProgressRow[]; onExplore: () => void; onCourse: (course: Course) => void; onProgress: () => void; loading: boolean }) {
  const started = new Set(progress.map(item => item.course_id)).size
  return <div className="page-wrap"><section className="welcome-row"><div><span className="eyebrow">YOUR PERSONAL LEARNING SPACE</span><h1>{name ? `Welcome back, ${name.split(' ')[0]}.` : 'Welcome to your learning space.'}</h1><p>Every new skill starts with one small step. What will you explore today?</p></div><div className="welcome-sparkle"><Sparkles size={25}/><span>Keep<br/>curious.</span></div></section>
    <section className="stats-grid"><Stat icon={<BookOpen/>} label="Lessons completed" value={loading ? '—' : String(completed)} note="One step at a time"/><Stat icon={<Layers3/>} label="Courses explored" value={String(started)} note="Your learning collection"/><Stat icon={<Target/>} label="Overall progress" value={`${percent}%`} note="Across the learning library"/></section>
    <section className="section-heading"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Your learning path</h2></div><button className="text-action" onClick={onExplore}>Browse all courses <ArrowRight size={15}/></button></section>
    <section className="featured-card"><div className={`featured-art ${course.accent}`}><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><span className="featured-symbol">{course.icon}</span><span className="art-tag">LEARN · PRACTISE · GROW</span></div><div className="featured-content"><div className="course-meta"><span>{course.category}</span><span><Clock3 size={13}/> {course.duration}</span><span>{course.level}</span></div><h2>{course.title}</h2><p>{course.description}</p><div className="outcome"><Award size={17}/><span><strong>What you'll build:</strong> {course.outcome}</span></div><button className="primary-button" onClick={() => onCourse(course)}>View learning path <ArrowRight size={17}/></button></div></section>
    <section className="section-heading lower"><div><span className="eyebrow">FIND YOUR NEXT INTEREST</span><h2>Explore by skill</h2></div></section><div className="category-grid">{[{name:'Technology',symbol:'⌘',desc:'Coding, web and digital skills',tone:'lavender'},{name:'English Language',symbol:'Aa',desc:'Reading, writing and vocabulary',tone:'peach'},{name:'Communication',symbol:'◉',desc:'Speaking, listening and presenting',tone:'mint'},{name:'Creative Skills',symbol:'✳',desc:'Design and creative thinking',tone:'pink'},{name:'Business',symbol:'↗',desc:'Ideas, planning and marketing',tone:'yellow'}].map(item=><button className="category-tile" key={item.name} onClick={onExplore}><span className={`category-symbol ${item.tone}`}>{item.symbol}</span><strong>{item.name}</strong><small>{item.desc}</small><ChevronRight size={17}/></button>)}</div>
    <section className="bot-banner"><div className="bot-face">🤖</div><div><span className="eyebrow">A NOTE FROM TALENT BOT</span><h3>Progress is built through practice.</h3><p>Try a short lesson, test your understanding and reflect on what you would improve next time.</p></div><button className="secondary-button" onClick={onProgress}>View progress</button></section>
  </div>
}
function Stat({ icon, label, value, note }: { icon: ReactNode; label: string; value: string; note: string }) { return <div className="stat-card"><span className="stat-icon">{icon}</span><span className="stat-label">{label}</span><strong>{value}</strong><small>{note}</small></div> }

function Explore({ category, setCategory, query, setQuery, list, completedIds, onCourse }: { category: string; setCategory: (v: string) => void; query: string; setQuery: (v: string) => void; list: Course[]; completedIds: Set<string>; onCourse: (course: Course) => void }) {
  return <div className="page-wrap"><div className="page-intro"><span className="eyebrow">DISCOVER SOMETHING NEW</span><h1>Explore skills</h1><p>Choose a learning path that interests you. Each course includes short lessons and practical activities.</p></div><div className="search-row"><label className="search-box"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search courses or skills…" aria-label="Search courses"/></label><span className="result-count">{list.length} learning paths</span></div><div className="filter-row">{categories.map(item=><button key={item} className={`filter-chip ${category === item ? 'chosen' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div><div className="course-grid">{list.map(course=><CourseCard key={course.id} course={course} completedIds={completedIds} onClick={() => onCourse(course)}/>)}</div>{list.length === 0 && <div className="empty-state"><Search size={30}/><h3>No courses found</h3><p>Try another search term or category.</p></div>}</div>
}
function CourseCard({ course, completedIds, onClick }: { course: Course; completedIds: Set<string>; onClick: () => void }) { const total = course.modules.reduce((sum, mod) => sum + mod.lessons.length, 0); const done = course.modules.flatMap(mod => mod.lessons).filter(item => completedIds.has(item.id)).length; const percent = Math.round(done / total * 100); return <button className="course-card" onClick={onClick}><div className={`course-card-art ${course.accent}`}><span>{course.icon}</span><small>{course.category.toUpperCase()}</small></div><div className="course-card-body"><div className="course-meta"><span>{course.level}</span><span><Clock3 size={13}/> {course.duration}</span></div><h3>{course.title}</h3><p>{course.description}</p><div className="card-progress"><div><span>{done ? `${percent}% complete` : `${total} short lessons`}</span><span>{done}/{total}</span></div><div className="progress-track"><span style={{ width: `${percent}%` }}/></div></div><span className="card-link">View course <ArrowRight size={15}/></span></div></button> }

function CourseView({ course, completedIds, onBack, onLesson }: { course: Course; completedIds: Set<string>; onBack: () => void; onLesson: (course: Course, mod: Module, lesson: Lesson) => void }) { const total = course.modules.reduce((sum, mod) => sum + mod.lessons.length, 0); const done = course.modules.flatMap(mod => mod.lessons).filter(item => completedIds.has(item.id)).length; return <div className="page-wrap"><button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Back to explore</button><div className="course-hero"><div className={`course-hero-icon ${course.accent}`}>{course.icon}</div><div><div className="course-meta"><span>{course.category}</span><span>{course.level}</span><span><Clock3 size={13}/>{course.duration}</span></div><h1>{course.title}</h1><p>{course.description}</p><div className="course-hero-progress"><div className="progress-track"><span style={{width:`${done/total*100}%`}}/></div><span>{done} of {total} lessons completed</span></div></div></div><div className="course-layout"><div><div className="section-heading compact"><div><span className="eyebrow">YOUR CURRICULUM</span><h2>Course modules</h2></div><span className="module-count">{course.modules.length} modules</span></div><div className="module-list">{course.modules.map((mod,index)=>{const modDone=mod.lessons.filter(item=>completedIds.has(item.id)).length;return <section className="module-card" key={mod.id}><div className="module-top"><span className="module-number">{String(index+1).padStart(2,'0')}</span><div><h3>{mod.title}</h3><p>{mod.summary}</p></div><span className="module-status">{modDone}/{mod.lessons.length}</span></div><div className="lesson-list">{mod.lessons.map(item=><button key={item.id} className="lesson-row" onClick={()=>onLesson(course,mod,item)}><span className={`lesson-check ${completedIds.has(item.id)?'done':''}`}>{completedIds.has(item.id)?<Check size={14}/>:<BookOpen size={14}/>}</span><span>{item.title}</span><small>{item.duration}</small><ChevronRight size={16}/></button>)}</div></section>})}</div></div><aside className="outcome-panel"><span className="eyebrow">COURSE OUTCOME</span><Award size={26}/><h3>What you'll be able to do</h3><p>{course.outcome}</p><div className="outcome-divider"/><span className="eyebrow">LEARNING APPROACH</span><ul><li>Short, focused lessons</li><li>Practical activities</li><li>Reflection prompts</li><li>Progress saved to your account</li></ul></aside></div></div> }

function LessonView({ course, mod, lesson, completed, onBack, onComplete }: { course: Course; mod: Module; lesson: Lesson; completed: boolean; onBack: () => void; onComplete: () => void }) { return <div className="page-wrap lesson-wrap"><button className="back-link" onClick={onBack}><ArrowLeft size={16}/> Back to modules</button><div className="lesson-heading"><span className="eyebrow">{course.title} · {mod.title}</span><h1>{lesson.title}</h1><div className="lesson-meta"><span><Clock3 size={15}/>{lesson.duration}</span><span><GraduationCap size={15}/>{course.level}</span></div></div><div className="lesson-content-grid"><article className="lesson-article"><div className="objective-box"><Target size={20}/><div><strong>Learning objective</strong><p>{lesson.objective}</p></div></div><h2>What you need to know</h2>{lesson.explanation.map((paragraph,index)=><p className="lesson-paragraph" key={index}>{paragraph}</p>)}<div className="practice-box"><div className="practice-label"><Sparkles size={17}/> PUT IT INTO PRACTICE</div><h3>Your activity</h3><p>{lesson.activity}</p><div className="reflection"><CircleHelp size={17}/><div><strong>Reflect on your learning</strong><p>{lesson.reflection}</p></div></div></div><button className={`primary-button complete-button ${completed?'completed':''}`} onClick={onComplete} disabled={completed}>{completed?<><CheckCircle2 size={17}/> Lesson completed</>:<>Mark lesson as complete <ArrowRight size={17}/></>}</button></article><aside className="lesson-aside"><div className="aside-bot"><div className="bot-face">🤖</div><span className="eyebrow">TALENT BOT TIP</span><h3>Understand, then practise.</h3><p>Try explaining the main idea in your own words. If you can teach it simply, you are building real understanding.</p></div><div className="aside-note"><ShieldCheck size={18}/><p>Your progress is private to your account. You can revisit completed lessons at any time.</p></div></aside></div></div> }

function ProgressView({ progress, completedIds, onCourse, loading }: { progress: ProgressRow[]; completedIds: Set<string>; onCourse: (course: Course) => void; loading: boolean }) { return <div className="page-wrap"><div className="page-intro"><span className="eyebrow">YOUR DEVELOPMENT</span><h1>My progress</h1><p>See what you have completed and where you can continue learning.</p></div><div className="progress-summary"><div className="progress-ring" style={{'--progress':`${progress.length/allLessons.length*100}%`} as CSSProperties}><div><strong>{Math.round(progress.length/allLessons.length*100)}%</strong><small>overall</small></div></div><div><h2>Every lesson counts.</h2><p>You have completed <strong>{progress.length}</strong> of {allLessons.length} lessons across {courses.length} learning paths.</p><span className="muted">{loading?'Updating your progress…':'Your progress is saved to your account.'}</span></div></div><div className="section-heading lower"><div><span className="eyebrow">COURSE BREAKDOWN</span><h2>Your learning paths</h2></div></div><div className="progress-course-list">{courses.map(course=>{const total=course.modules.reduce((sum,mod)=>sum+mod.lessons.length,0);const done=course.modules.flatMap(mod=>mod.lessons).filter(item=>completedIds.has(item.id)).length;return <button className="progress-course" key={course.id} onClick={()=>onCourse(course)}><span className={`progress-course-icon ${course.accent}`}>{course.icon}</span><span className="progress-course-main"><strong>{course.title}</strong><small>{course.category} · {done} of {total} lessons</small><span className="progress-track"><span style={{width:`${done/total*100}%`}}/></span></span><strong className="progress-percent">{Math.round(done/total*100)}%</strong><ChevronRight size={17}/></button>})}</div></div> }

function ProfileView({ profile, setProfile, email, onSave }: { profile: Profile; setProfile: (profile: Profile) => void; email: string; onSave: (event: FormEvent<HTMLFormElement>) => void }) { return <div className="page-wrap profile-wrap"><div className="page-intro"><span className="eyebrow">YOUR SETTINGS</span><h1>My profile</h1><p>Set learning preferences to help organise your learning experience.</p></div><form className="profile-card" onSubmit={onSave}><div className="profile-header"><div className="profile-avatar"><UserRound size={26}/></div><div><h2>Learning profile</h2><p>Only collect details needed to support learning.</p></div></div><label>Email address<input value={email} disabled readOnly/></label><label>Display name<input value={profile.display_name} onChange={e=>setProfile({...profile,display_name:e.target.value})} minLength={2} maxLength={50} placeholder="Your display name" required/></label><label>Experience level<select value={profile.learning_level} onChange={e=>setProfile({...profile,learning_level:e.target.value})}><option>Beginner</option><option>Intermediate</option></select></label><label>Weekly learning goal<select value={profile.weekly_goal_minutes} onChange={e=>setProfile({...profile,weekly_goal_minutes:Number(e.target.value)})}><option value={30}>30 minutes</option><option value={60}>1 hour</option><option value={120}>2 hours</option><option value={180}>3 hours</option></select></label><button className="primary-button" type="submit">Save preferences <Check size={16}/></button></form><div className="privacy-card"><ShieldCheck size={20}/><div><strong>Privacy matters</strong><p>Do not add sensitive personal information to your profile. Account deletion and data export should be added before a public launch.</p></div></div></div> }

export default App
