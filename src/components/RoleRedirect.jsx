import { useState, useEffect } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RoleRedirect() {
  const { userRole } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!userRole) navigate('/login')
    }, 5000)
    return () => clearTimeout(timeout)
  }, [userRole, navigate])

  if (!userRole) {
    return (
      <div className="flex justify-center items-center h-screen w-full">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    )
  }

  if (userRole === 'admin') return <Navigate to="/admin-dashboard" replace />
  if (userRole === 'health_worker') return <Navigate to="/health-worker-dashboard" replace />
  if (userRole === 'public') return <Navigate to="/public-dashboard" replace />

  return <Navigate to="/" replace />
}