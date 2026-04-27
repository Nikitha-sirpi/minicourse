// src/pages/NotFound.jsx
import { Link } from 'react-router-dom'
import { Home, ArrowLeft, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <main
      id="not-found-page"
      className="animate-fade-in min-h-[80vh] flex flex-col items-center justify-center px-4 text-center"
    >
      {/* Glowing number */}
      <div className="relative mb-6">
        <span
          aria-hidden="true"
          className="text-[10rem] font-black leading-none text-transparent bg-clip-text
                     bg-gradient-to-br from-brand-500 to-violet-500 select-none"
        >
          404
        </span>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-48 h-24 rounded-full bg-brand-600/20 blur-3xl" />
        </div>
      </div>

      <span className="text-5xl mb-4">🚀</span>

      <h1 className="text-3xl md:text-4xl font-black text-white mb-3">
        Page Not Found
      </h1>
      <p className="text-gray-400 max-w-md mb-10 leading-relaxed">
        Looks like you've ventured into the void. The page you're looking for
        doesn't exist or has been moved.
      </p>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link to="/" id="go-home-404" className="btn-primary">
          <Home size={16} />
          Go Home
        </Link>
        <Link to="/courses" className="btn-outline">
          <Search size={16} />
          Browse Courses
        </Link>
      </div>

      {/* Decorative grid */}
      <div
        aria-hidden="true"
        className="fixed inset-0 pointer-events-none overflow-hidden opacity-5"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(99,102,241,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>
    </main>
  )
}
