import {
  LayoutDashboard,
  ShoppingCart,
  UtensilsCrossed,
  Users,
  UserRoundCog,
  Armchair,
  Package,
  BarChart3,
  Settings,
  LogOut,
  ShoppingCartIcon,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const menuItems = [
    {
        name: 'Dashboard',
        icon: LayoutDashboard,
        path: '/dashboard',
    },
    {
        name: 'Orders',
        icon: ShoppingCart,
        path: '/orders',
    },
    {
        name: 'Menu',
        icon: UtensilsCrossed,
        path: '/menu'
    },
    {
        name: 'Employees',
        icon: UserRoundCog,
        path: '/employees'
    },
    {
        name: 'Tables',
        icon: Armchair,
        path: '/tables'
    },
    {
        name: 'Reports',
        icon: BarChart3,
        path: '/reports'
    },
]

import React from 'react'

export default function Sidebar() {
  return (
    <aside
        className='flex h-[calc(100vh-4rem)] w-64 flex-col border-r border-r border-gray-200 bg-white'
    >
        {/* Logo */}
        <div className='border-b border-gray-100 px-6 py-5'>
            <div className='flex items-center gap-3'>
                <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white'>
                    R
                </div>

                <div>
                    <h1 className='font-bold text-gray-900'>
                        RMS
                    </h1>

                    <p className='text-xs text-gray-500'>
                        Restaurant management
                    </p>
                </div>

            </div>
        </div>
        {/* Navigation */}
        <nav className='flex-1 space-y-1 overflow-y-auto px-3 py-4'>
            <p className='mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400'>
                Main Menu
            </p>

            {menuItems.map((item) => {
                const Icon= item.icon

                return (
                        <NavLink
                        to={item.path}
                        key={item.path}
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                            isActive
                                ? 'bg-blue-600 text-white'
                                : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                            }`
                        }
                        >
                        <Icon size={19} />
                        <span>{item.name}</span>
                        </NavLink>
                )
            })}
            <div className='my-4 border-t border-gray-100'/>
            <a
                href='/settings'
                className='flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100 hover:text-gray-900'
            >
                <Settings size={19} />
                <span>Settings</span>
            </a>
        </nav>

        {/* Logout */}
        <div className="border-t border-gray-100 p-3">
            <button
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-500 transition hover:bg-red-50"
            >
            <LogOut size={19} />
            <span>Logout</span>
            </button>
        </div>
    </aside>

  )
}
