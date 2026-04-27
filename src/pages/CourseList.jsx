// src/pages/CourseList.jsx
import { Link } from 'react-router-dom'
import { courses } from '../data/courses'
import {
  BookOpen, Clock, Users, Star, ArrowRight, Layers
} from 'lucide-react'

const levelColors = {
  Beginner:     'bg-emerald-600/20 text-emerald-300 border-emerald-600/30',
  Intermediate: 'bg-amber-600/20  text-amber-300  border-amber-600/30',
  Advanced:     'bg-rose-600/20   text-rose-300   border-rose-600/30',
}

function CourseCard({ course }) {
  return (
    <Link
      to={`/courses/${course.id}`}
      id={`course-card-${course.id}`}
      className="card group flex flex-col"
      aria-label={`View ${course.title} course`}
    >
      {/* Top color bar */}
      <div className="h-1.5 bg-gradient-to-r from-brand-500 to-violet-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="p-6 flex flex-col gap-4 flex-1">
        {/* Header row */}
        <div className="flex items-start justify-between gap-2">
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-brand-600/20 border border-brand-500/30 shrink-0">
            <BookOpen size={18} className="text-brand-400" />
          </span>
          <div className="flex flex-wrap gap-1.5 justify-end">
            <span className={`badge border ${levelColors[course.level] ?? ''}`}>
              {course.level}
            </span>
            <span className="badge bg-gray-800 text-gray-400 border border-gray-700">
              {course.category}
            </span>
          </div>
        </div>

        {/* Title */}
        <div>
          <h2 className="text-lg font-bold text-white group-hover:text-brand-300 transition-colors duration-200 leading-snug">
            {course.title}
          </h2>
          <p className="text-xs text-gray-500 mt-1">by {course.instructor}</p>
        </div>

        {/* Description preview */}
        <p className="text-sm text-gray-400 leading-relaxed line-clamp-2 flex-1">
          {course.description}
        </p>

        {/* Meta row */}
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span className="flex items-center gap-1">
            <Clock size={12} className="text-gray-600" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <Layers size={12} className="text-gray-600" />
            {course.lessons} lessons
          </span>
          <span className="flex items-center gap-1">
            <Users size={12} className="text-gray-600" />
            {course.students.toLocaleString()}
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-800">
          <div className="flex items-center gap-1.5">
            <Star size={14} className="text-amber-400 fill-amber-400" />
            <span className="text-sm font-semibold text-white">{course.rating}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="badge-price text-sm">
              ₹{course.price.toLocaleString()}
            </span>
            <span className="flex items-center gap-1 text-xs text-brand-400 font-medium group-hover:gap-2 transition-all duration-200">
              View <ArrowRight size={12} />
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}

export default function CourseList() {
  return (
    <main className="animate-fade-in max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Page header */}
      <div className="mb-10">
        <p className="text-brand-400 text-xs font-semibold uppercase tracking-widest mb-2">
          All Courses
        </p>
        <h1 className="section-title mb-3">Browse Our Courses</h1>
        <p className="text-gray-400 max-w-xl">
          Hand-picked courses designed to take you from beginner to job-ready.
          Click any course to see full details.
        </p>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-slide-up">
        {courses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-16 pt-8 text-center text-gray-600 text-sm">
        © 2026 MiniCourse · Built with React + Tailwind CSS
      </footer>
    </main>
  )
}
