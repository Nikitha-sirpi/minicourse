// src/pages/CourseDetail.jsx
import { useParams, Link } from 'react-router-dom'
import { courses } from '../data/courses'
import {
  ArrowLeft, Star, Users, Clock, Layers,
  CheckCircle, Tag, BookOpen
} from 'lucide-react'

const levelColors = {
  Beginner:     'bg-emerald-600/20 text-emerald-300 border-emerald-600/30',
  Intermediate: 'bg-amber-600/20  text-amber-300  border-amber-600/30',
  Advanced:     'bg-rose-600/20   text-rose-300   border-rose-600/30',
}

const whatYouLearn = [
  'Core concepts and modern best practices',
  'Build real-world projects from scratch',
  'Industry-standard tools and workflow',
  'Code reviews and practical assignments',
  'Certificate of completion included',
]

export default function CourseDetail() {
  const { id } = useParams()
  const course = courses.find((c) => c.id === Number(id))

  if (!course) {
    return (
      <main className="animate-fade-in min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
        <span className="text-6xl mb-4">🔍</span>
        <h1 className="text-3xl font-bold text-white mb-2">Course not found</h1>
        <p className="text-gray-400 mb-8">
          The course with ID <code className="text-brand-400">#{id}</code> does not exist.
        </p>
        <Link to="/courses" className="btn-primary">
          <ArrowLeft size={16} />
          Back to Courses
        </Link>
      </main>
    )
  }

  return (
    <main className="animate-fade-in max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Back */}
      <Link
        to="/courses"
        id="back-to-courses"
        className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors mb-8 group"
      >
        <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform" />
        Back to Courses
      </Link>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* ── Main content ── */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div className="glass rounded-2xl p-8">
            {/* Badges */}
            <div className="flex flex-wrap gap-2 mb-5">
              <span className={`badge border ${levelColors[course.level] ?? ''}`}>
                {course.level}
              </span>
              <span className="badge bg-gray-800 text-gray-400 border border-gray-700">
                {course.category}
              </span>
            </div>

            <h1 className="text-3xl md:text-4xl font-black text-white mb-3 leading-tight">
              {course.title}
            </h1>

            <p className="text-gray-300 text-sm mb-5 leading-relaxed">
              {course.description}
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-5 text-sm text-gray-400 border-t border-gray-800 pt-5">
              <span className="flex items-center gap-1.5">
                <Star size={15} className="text-amber-400 fill-amber-400" />
                <span className="text-white font-semibold">{course.rating}</span>
                rating
              </span>
              <span className="flex items-center gap-1.5">
                <Users size={14} className="text-brand-400" />
                {course.students.toLocaleString()} students
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-brand-400" />
                {course.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <Layers size={14} className="text-brand-400" />
                {course.lessons} lessons
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpen size={14} className="text-brand-400" />
                by <span className="text-white font-medium">{course.instructor}</span>
              </span>
            </div>
          </div>

          {/* What you'll learn */}
          <div className="glass rounded-2xl p-8">
            <h2 className="text-xl font-bold text-white mb-5">What You'll Learn</h2>
            <ul className="space-y-3">
              {whatYouLearn.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-gray-300">
                  <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Tags */}
          <div className="glass rounded-2xl p-8">
            <h2 className="text-xl font-bold text-white mb-5 flex items-center gap-2">
              <Tag size={16} className="text-brand-400" />
              Topics Covered
            </h2>
            <div className="flex flex-wrap gap-2">
              {course.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg bg-brand-600/10 border border-brand-600/20 text-brand-300 text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ── Sticky sidebar ── */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 glass rounded-2xl p-6 space-y-6">
            {/* Price */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Course Price</p>
              <p className="text-4xl font-black text-white">
                ₹{course.price.toLocaleString()}
              </p>
              <p className="text-xs text-gray-500 mt-1">One-time payment · Lifetime access</p>
            </div>

            {/* Enroll button */}
            <button
              id={`enroll-btn-${course.id}`}
              className="w-full btn-primary justify-center text-base py-4"
            >
              Enroll Now
            </button>
            <button className="w-full btn-outline justify-center">
              Preview for Free
            </button>

            {/* Includes */}
            <div className="border-t border-gray-800 pt-5 space-y-3 text-sm text-gray-400">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">
                This course includes:
              </p>
              {[
                [`${course.duration} of video content`, Clock],
                [`${course.lessons} structured lessons`, Layers],
                ['Certificate on completion', CheckCircle],
                ['Lifetime access', Star],
              ].map(([label, Icon]) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon size={14} className="text-brand-400 shrink-0" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-600 text-sm">
        © 2026 MiniCourse · Built with React + Tailwind CSS
      </footer>
    </main>
  )
}
