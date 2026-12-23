import { NavLink, Route, Routes } from 'react-router-dom'
import CodeRain from './components/CodeRain.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import Stack from './pages/Stack.jsx'
import More from './pages/More.jsx'
import Commissions from './pages/Commissions.jsx'
import Admin from './pages/Admin.jsx'

function HomeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 11.2 12 5l8 6.2V20H4z" />
    </svg>
  )
}

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v8A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z" />
    </svg>
  )
}

function StackIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 4 3 8.2 12 12.4 21 8.2 12 4Zm-9 7.1 9 4.2 9-4.2V13L12 17.2 3 13v-1.9Zm0 4.2 9 4.2 9-4.2V17.2L12 21.4 3 17.2v-1.9Z" />
    </svg>
  )
}

function GridIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4 4h7v7H4V4Zm9 0h7v7h-7V4ZM4 13h7v7H4v-7Zm9 0h7v7h-7v-7Z" />
    </svg>
  )
}

const NAV = [
  { to: '/', label: 'Home', icon: HomeIcon },
  { to: '/projects', label: 'Projects', icon: FolderIcon },
  { to: '/stack', label: 'Stack', icon: StackIcon },
  { to: '/more', label: 'More', icon: GridIcon },
]

export default function App() {
  return (
    <div className="shell">
      <div className="panel">
        <CodeRain />
        <div className="panel-bg" aria-hidden="true" />
        <nav className="nav-notch" aria-label="Primary">
          <div className="nav-list">
            {NAV.map((item, index) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className="nav-link"
                  style={{ '--offset': index, '--reach': NAV.length - 1 }}
                >
                  <span className="nav-pill" aria-hidden="true" />
                  <Icon />
                  <span className="nav-label">
                    <span>{item.label}</span>
                  </span>
                </NavLink>
              )
            })}
          </div>
        </nav>
        <div className="scroll">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/stack" element={<Stack />} />
            <Route path="/more" element={<More />} />
            <Route path="/more/commissions" element={<Commissions />} />
            <Route path="/url/admin" element={<Admin />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}
