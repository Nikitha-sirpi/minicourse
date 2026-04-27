// src/components/Navbar.jsx
import { NavLink, Link } from 'react-router-dom'
import { BookOpen, GraduationCap } from 'lucide-react'

const links = [
  { to: '/',        label: 'Home',    end: true },
  { to: '/courses', label: 'Courses', end: false },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 glass border-b border-white/10">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-white font-bold text-lg tracking-tight hover:opacity-80 transition-opacity"
        >
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-brand-600">
            <GraduationCap size={18} className="text-white" />
          </span>
          MiniCourse
        </Link>

        {/* Nav Links */}
        <ul className="flex items-center gap-1">
          {links.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={end}
                className={({ isActive }) =>
                  `nav-link ${isActive ? 'active' : ''}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link to="/courses" className="btn-primary hidden sm:inline-flex">
          <BookOpen size={16} />
          Browse Courses
        </Link>
      </nav>
    </header>
  )
}
