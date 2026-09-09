import {
    ArrowDownRight,
    ArrowUpRight,
} from 'lucide-react'

import React from 'react'

export default function StatCard({
    title,
    value,
    change,
    icon: Icon,
    iconBg = 'bg-blue-100',
    iconColor = 'text-blue-600',
    positive = true,
}) {
  return (
    <div className='rounded-xl border border-gray-200 bg-white p-5 shadow-sm'>
      <div className='flex items-start justify-between'>

        {/* Title + Value */}
        <div>
            <p className='text-sm font-medium text-gray-500'>
                {title}
            </p>

            <h3 className='mt-2 text-2xl font-bold text-gray-900'>
                {value}
            </h3>
        </div>
        {/* Icon */}
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg} ${iconColor}`}>
            <Icon size={22} />
        </div>
      </div>

      {/* Change */}
      <div className='mt-4 flex items-center gap-2'>
        <span 
            className={`flex items-center gap-1 text-sm font-medium ${positive ? 'text-green-600' : 'text-red-600'}`}
        >
            {positive ? (
                <ArrowUpRight size={16} />
            ): (
                <ArrowDownRight size={16} />
            )
            }
            {change}
        </span>

        <span className='text-xs text-gray-400'>
            vs last week
        </span>
      </div>
    </div>
  )
}
