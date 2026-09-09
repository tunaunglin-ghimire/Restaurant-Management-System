import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

import useAuth from '../hooks/useAuth'

function Login() {

  const navigate = useNavigate()

  const {
    login,
    isAuthenticated,
  } = useAuth()

  const [username, setUsername] =
    useState('')

  const [password, setPassword] =
    useState('')

  const [error, setError] =
    useState('')

  const [loading, setLoading] =
    useState(false)

  /*
  |--------------------------------------------------------------------------
  | Already logged in
  |--------------------------------------------------------------------------
  */

  if (isAuthenticated) {
    return (
      <Navigate
        to="/dashboard"
        replace
      />
    )
  }

  /*
  |--------------------------------------------------------------------------
  | Submit Login
  |--------------------------------------------------------------------------
  */

  const handleSubmit = async (event) => {

    event.preventDefault()

    setError('')
    setLoading(true)

    try {

      const user =
        await login(
          username,
          password
        )

      /*
       * We can later redirect
       * users according to their role.
       */

      if (user.role === 'KITCHEN') {

        navigate('/kitchen', {
          replace: true,
        })

      }else if(user.role === 'WAITER'){
        navigate('/waiter/orders',{
          replace: true,
        })
      } else {

        navigate('/dashboard', {
          replace: true,
        })
      }

    } catch (error) {

      console.error(
        'Login failed:',
        error
      )

      if (
        error.response?.status === 401
      ) {

        setError(
          'Invalid username or password.'
        )

      } else {

        setError(
          'Unable to connect to server.'
        )
      }

    } finally {

      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md">

        <div className="bg-white rounded-2xl shadow-lg p-8">

          <div className="text-center mb-8">

            <h1 className="text-3xl font-bold text-gray-900">
              Restaurant RMS
            </h1>

            <p className="text-gray-500 mt-2">
              Sign in to your account
            </p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Username */}

            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>

              <input
                type="text"
                value={username}
                onChange={(event) =>
                  setUsername(
                    event.target.value
                  )
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter username"
                required
              />

            </div>

            {/* Password */}

            <div>

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(event) =>
                  setPassword(
                    event.target.value
                  )
                }
                className="w-full px-4 py-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter password"
                required
              />

            </div>

            {/* Error */}

            {error && (

              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>

            )}

            {/* Submit */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-3 rounded-lg transition"
            >

              {loading
                ? 'Signing in...'
                : 'Sign In'}

            </button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default Login