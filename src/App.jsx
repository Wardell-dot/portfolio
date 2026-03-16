import { useState, useEffect, useRef } from 'react'
import './index.css'

const PROJECTS = [
  {
    id: 1, title: 'Cartex', year: '2026',
    role: 'React · useReducer · State Management',
    genre: 'E-Commerce',
    desc: 'A premium fashion store built on useReducer. Category filtering, animated cart drawer, luxury editorial design.',
    url: 'https://wardell-dot.github.io/cartex/',
    img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1600&q=90',
    theme: 'light',
    accent: '#c8a870',
  },
  {
    id: 2, title: 'Lexis', year: '2026',
    role: 'React · Custom Hooks · Dictionary API',
    genre: 'Reference',
    desc: 'Word definition app powered by three custom hooks - useFetch, useLocalStorage, useDebounce.',
    url: 'https://wardell-dot.github.io/lexis/',
    img: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=1600&q=90',
    theme: 'dark',
    accent: '#e8dcc8',
  },
  {
    id: 3, title: 'Pulse', year: '2026',
    role: 'React · useEffect · Guardian API',
    genre: 'Editorial',
    desc: 'Premium news feed from The Guardian. Abort controllers, skeleton loading, category filtering.',
    url: 'https://wardell-dot.github.io/pulse/',
    img: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1600&q=90',
    theme: 'dark',
    accent: '#c0392b',
  },
  {
    id: 4, title: 'Vault', year: '2026',
    role: 'React · React Router · Dynamic Routes',
    genre: 'Reading App',
    desc: 'Personal reading list with multi-page routing, dynamic book detail pages, and genre filtering.',
    url: 'https://wardell-dot.github.io/vault/',
    img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1600&q=90',
    theme: 'light',
    accent: '#d4a847',
  },
  {
    id: 5, title: 'Atlas', year: '2026',
    role: 'React · useEffect · Countries API',
    genre: 'Explorer',
    desc: 'Country exploration tool with real-time search, localStorage history, custom useFetch hook.',
    url: 'https://wardell-dot.github.io/atlas/',
    img: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1600&q=90',
    theme: 'dark',
    accent: '#4a9e6a',
  },
  {
    id: 6, title: 'Folio', year: '2026',
    role: 'React · Forms · Validation',
    genre: 'Contact Form',
    desc: 'Creative studio enquiry form - full validation, real-time error states, success transition.',
    url: 'https://wardell-dot.github.io/folio/',
    img: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1600&q=90',
    theme: 'light',
    accent: '#5a4a8a',
  },
  {
    id: 7, title: 'Prism', year: '2026',
    role: 'React · useContext · Global State',
    genre: 'Dashboard',
    desc: 'Multi-theme dashboard - four visual modes managed globally without prop drilling.',
    url: 'https://wardell-dot.github.io/prism/',
    img: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=90',
    theme: 'dark',
    accent: '#e06030',
  },
  {
    id: 8, title: 'Forge', year: '2026',
    role: 'React · Performance · Optimization',
    genre: 'Dev Tool',
    desc: 'Interactive performance lab — React.memo, useMemo, useCallback, lazy loading.',
    url: 'https://wardell-dot.github.io/forge/',
    img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=90',
    theme: 'dark',
    accent: '#2563eb',
  },
]

function ProjectPanel({ project }) {
  const [hovered, setHovered] = useState(false)
  const isLight = project.theme === 'light'

  return (
    <section
      className={`panel ${isLight ? 'panel--light' : 'panel--dark'}`}
      style={{ '--accent': project.accent }}
    >
      <div className="panel-bg" style={{ backgroundImage: `url(${project.img})` }} />
      <div className={`panel-overlay panel-overlay--${project.theme}`} />
      <div className="panel-content">
        <div className="panel-top">
          <span className="panel-genre">{project.genre}</span>
          <span className="panel-year">{project.year}</span>
        </div>
        <div className="panel-center">
          <h2 className="panel-title">{project.title}</h2>
          <p className="panel-role">{project.role}</p>
        </div>
        <div className="panel-bottom">
          <p className="panel-desc">{project.desc}</p>
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`panel-cta ${hovered ? 'panel-cta--hovered' : ''}`}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <span>View Project</span>
            <span className="panel-cta-arrow">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

function App() {
  const [loaded, setLoaded] = useState(false)
  const cursorRef = useRef(null)
  const posRef = useRef({ x: -100, y: -100 })
  const targetRef = useRef({ x: -100, y: -100 })
  const rafRef = useRef(null)

  useEffect(() => {
    setTimeout(() => setLoaded(true), 60)

    const onMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', onMove)

    const tick = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.15
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.15
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${posRef.current.x - 6}px, ${posRef.current.y - 6}px)`
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    tick()

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div className={`app ${loaded ? 'app--loaded' : ''}`}>
      <div ref={cursorRef} className="cursor" />
      <div className="grain" />

      <nav className="nav">
        <div className="nav-inner">
          <span className="nav-logo">CW</span>
          <span className="nav-tagline">Wardell</span>
          <div className="nav-links">
            <a href="#work" className="nav-link">Work</a>
            <a href="#about" className="nav-link">About</a>
            <a href="mailto:spectracollins@gmail.com" className="nav-cta">Contact</a>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">Frontend Developer · UI Engineer · Nigeria</p>
          <h1 className="hero-headline">
            <span className="hero-word">Craft.</span>
            <span className="hero-word hero-word--ghost">Code.</span>
            <span className="hero-word hero-word--accent">Quality.</span>
          </h1>
          <p className="hero-sub">
            Every project designed from scratch.<br />
            Different studio. Different world. Different vision.
          </p>
        </div>
        <div className="hero-scroll-hint">
          <span className="scroll-line" />
          <span className="scroll-label">Scroll to explore</span>
        </div>
      </section>

      <div id="work" className="panels">
        {PROJECTS.map((p) => (
          <ProjectPanel key={p.id} project={p} />
        ))}
      </div>

      <section id="about" className="about">
        <div className="about-inner">
          <div className="about-left">
            <h2 className="about-headline">
              The work<br />
              <em>speaks.</em>
            </h2>
            <div className="about-stats">
              {[['8', 'Projects'], ['40', 'Days'], ['MSc', '2026']].map(([n, l]) => (
                <div key={l} className="about-stat">
                  <span className="about-stat-num">{n}</span>
                  <span className="about-stat-label">{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="about-right">
            <p className="about-body">
              I'm a frontend developer and UI engineer with a conviction that great software should be as considered as great cinema. I came to code through design - which means I build things that look as good as they work.
            </p>
            <p className="about-body">
              Dedicating this window to React depth, professional UI/UX, and a portfolio that makes people stop scrolling.
            </p>
            <div className="about-skills">
              {['React', 'JavaScript ES6+', 'CSS', 'Vite', 'Git', 'REST APIs', 'UI Design', 'Responsive Layout'].map(s => (
                <span key={s} className="skill">{s}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2 className="cta-headline">
          Let's build<br />
          <em>something</em><br />
          together.
        </h2>
        <a href="mailto:spectracollins@gmail.com" className="cta-link">
          spectracollins@gmail.com ↗
        </a>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <span className="footer-copy">2026</span>
          <div className="footer-links">
            <a href="https://github.com/Wardell-dot" target="_blank" rel="noopener noreferrer" className="footer-link">GitHub</a>
            <a href="mailto:spectracollins@gmail.com" className="footer-link">Email</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App