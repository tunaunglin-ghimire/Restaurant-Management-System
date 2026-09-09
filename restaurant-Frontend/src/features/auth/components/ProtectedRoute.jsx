import { Navigate, Outlet } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

function ProtectedRoute({ roles }) {

  const {
    isAuthenticated,
    loading,
    hasAnyRole,
  } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    )
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
      />
    )
  }

  if (
    roles &&
    !hasAnyRole(roles)
  ) {
    return (
      <Navigate
        to="/unauthorized"
        replace
      />
    )
  }

  return <Outlet />
}

export default ProtectedRoute