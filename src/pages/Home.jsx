// src/pages/Home.jsx
import { Link } from 'react-router-dom'
import { ArrowRight, Zap, Users, Star, BookOpen } from 'lucide-react'

const stats = [
  { icon: BookOpen, label: 'Courses',  value: '5+' },
  { icon: Users,    label: 'Students', value: '17K+' },
  { icon: Star,     label: 'Rating',   value: '4.8★' },
  { icon: Zap,      label: 'Lessons',  value: '168+' },
]

const features = [
  {
    emoji: '🚀',
    title: 'Learn at Your Pace',
    desc: 'Access all course content anytime, anywhere, on any device.',
  },
  {
    emoji: '🎯',
    title: 'Project-Based Learning',
    desc: 'Every course ends with a real-world project you can add to your portfolio.',
  },
  {
    emoji: '💡',
    title: 'Expert Instructors',
    desc: 'Learn from industry professionals with years of hands-on experience.',
  },
]

export default function Home() {
  return (
    <main className="animate-fade-in">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden">
        {/* Gradient orbs */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-brand-600/20 blur-3xl animate-pulse-slow" />
          <div className="absolute top-20 right-0 w-80 h-80 rounded-full bg-violet-600/15 blur-3xl animate-pulse-slow" />
          <div className="absolute bottom-0 left-1/2 w-64 h-64 rounded-full bg-emerald-600/10 blur-3xl animate-pulse-slow" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-24 pb-20 text-center">
          {/* Eyebrow */}
          <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full glass text-xs font-semibold text-brand-300 uppercase tracking-widest border border-brand-500/30">
            <Zap size={12} className="text-brand-400" />
            Learn Modern Tech — Fast
          </span>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-tight tracking-tight mb-6">
            Level Up Your{' '}
            <span className="relative">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-violet-400">
                Dev Skills
              </span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                height="6"
                viewBox="0 0 300 6"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 3 Q75 0 150 3 Q225 6 300 3"
                  fill="none"
                  stroke="url(#underlineGrad)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="underlineGrad" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="#748ffc" />
                    <stop offset="100%" stopColor="#a78bfa" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-lg text-gray-400 mb-10 leading-relaxed">
            Structured mini-courses taught by industry professionals. Go from
            zero to job-ready in{' '}
            <span className="text-white font-semibold">React, Node.js, TypeScript</span>{' '}
            and more.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link to="/courses" className="btn-primary text-base px-8 py-4">
              Explore Courses
              <ArrowRight size={18} />
            </Link>
            <a href="#features" className="btn-outline text-base px-8 py-4">
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="glass rounded-2xl p-6 text-center hover:border-brand-500/40 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="flex justify-center mb-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-600/20 border border-brand-500/30">
                  <Icon size={18} className="text-brand-400" />
                </span>
              </div>
              <p className="text-2xl font-bold text-white mb-1">{value}</p>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-t border-gray-800/60">
        <div className="text-center mb-12">
          <h2 className="section-title mb-3">Why MiniCourse?</h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Everything you need to accelerate your learning journey.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map(({ emoji, title, desc }) => (
            <div
              key={title}
              className="glass rounded-2xl p-8 hover:border-brand-500/40 hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-4xl mb-4 block">{emoji}</span>
              <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-violet-700 p-10 md:p-16 text-center shadow-2xl shadow-brand-600/30">
          <div className="absolute inset-0 opacity-20" aria-hidden="true">
            <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full bg-white/30 blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full bg-white/20 blur-3xl" />
          </div>
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-4">
              Ready to start learning?
            </h2>
            <p className="text-brand-100 mb-8 max-w-lg mx-auto">
              Join 17,000+ developers already learning on MiniCourse.
            </p>
            <Link
              to="/courses"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-brand-700 font-bold text-sm hover:bg-brand-50 hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg"
            >
              View All Courses
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-600 text-sm">
        © 2026 MiniCourse · Built with React + Tailwind CSS
      </footer>
    </main>
  )
}
