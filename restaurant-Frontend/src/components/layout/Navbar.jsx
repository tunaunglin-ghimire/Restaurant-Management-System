import React from 'react'
import {Bell, Search, User, Users } from 'lucide-react'

export default function Navbar() {
  return (
    <header className='h-16 border-b border-gray-200 bg-white px-6'>
      <div className='flex h-full items-center justify-between'>

        {/* Search */}
        <div className='relative w- 80'>
          <Search
            size={20}
            className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-400'
          />

          <input 
            type="text"
            placeholder='Search...'
            className='w-full rounded-lg border border-gray-200 bg-gray-50 py-2 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100' 
          />
        </div>
        {/* Right side */}
        <div className='flex items-center gap-5'>
          {/* Notification */}
          <button
            className='relative rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700'
          >
            <Bell size={21} />
            <span className='absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500' />
          </button>

          {/* Profile */}
          <div className="flex items-center gap-3 border-l border-gray-200 pl-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <User size={19} />
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-semibold text-gray-800">
                Admin
              </p>

              <p className="text-xs text-gray-500">
                Administrator
              </p>
            </div>
          </div>
          
        </div>
      </div>
    </header>
  )
}
