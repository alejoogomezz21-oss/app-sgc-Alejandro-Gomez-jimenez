import { useEffect, useState } from 'react'
import { supabase } from '../services/supabase'
import StatCard from '../components/StatCard'

function Dashboard() {
  const [totals, setTotals] = useState({ students: 0, courses: 0, enrollments: 0 })

  useEffect(() => {
    async function fetchTotals() {
      // Trae el total de registros de cada tabla
      const { count: studentCount } = await supabase.from('students').select('*', { count: 'exact', head: true })
      const { count: courseCount } = await supabase.from('courses').select('*', { count: 'exact', head: true })
      const { count: enrollmentCount } = await supabase.from('enrollments').select('*', { count: 'exact', head: true })

      setTotals({
        students: studentCount || 0,
        courses: courseCount || 0,
        enrollments: enrollmentCount || 0
      })
    }

    fetchTotals()
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
      <p className="mb-6">Bienvenido al Sistema de Gestión de Cursos</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Students" total={totals.students} />
        <StatCard title="Courses" total={totals.courses} />
        <StatCard title="Enrollments" total={totals.enrollments} />
      </div>
    </div>
  )
}

export default Dashboard