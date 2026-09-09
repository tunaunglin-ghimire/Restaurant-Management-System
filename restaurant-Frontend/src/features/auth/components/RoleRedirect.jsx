import { Navigate } from 'react-router-dom'

import useAuth from '../hooks/useAuth'


function RoleRedirect() {

  const {
    user,
    loading,
  } = useAuth()


  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        Loading...
      </div>
    )
  }


  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    )
  }


  switch (user.role) {

    case 'ADMIN':
      return (
        <Navigate
          to="/dashboard"
          replace
        />
      )


    case 'WAITER':
      return (
        <Navigate
          to="/waiter/orders"
          replace
        />
      )


    case 'KITCHEN':
      return (
        <Navigate
          to="/kitchen"
          replace
        />
      )


    default:
      return (
        <Navigate
          to="/unauthorized"
          replace
        />
      )
  }
}


export default RoleRedirect