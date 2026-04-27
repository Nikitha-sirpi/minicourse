// src/App.jsx
import { Routes, Route } from 'react-router-dom'
import Navbar      from './components/Navbar'
import Home        from './pages/Home'
import CourseList  from './pages/CourseList'
import CourseDetail from './pages/CourseDetail'
import NotFound    from './pages/NotFound'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <Routes>
        <Route path="/"            element={<Home />} />
        <Route path="/courses"     element={<CourseList />} />
        <Route path="/courses/:id" element={<CourseDetail />} />
        <Route path="*"            element={<NotFound />} />
      </Routes>
    </div>
  )
}
