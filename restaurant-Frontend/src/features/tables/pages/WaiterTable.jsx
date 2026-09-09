import { useMemo, useState } from 'react'
import {
  Search,
  Users,
  CheckCircle2,
  Clock3,
  CalendarDays,
} from 'lucide-react'

import useTable from '../hooks/useTable'

function WaiterTable() {
  const {
    tables,
    loading,
    error,
  } = useTable()

  const [search, setSearch] = useState('')
  const [activeStatus, setActiveStatus] = useState('ALL')

  const tableStatuses = [
    'ALL',
    'AVAILABLE',
    'OCCUPIED',
    'RESERVED',
  ]

  // ------------------------------------------------------------
  // Filter tables
  // ------------------------------------------------------------

  const filteredTables = useMemo(() => {
    return tables.filter((table) => {
      const statusMatch =
        activeStatus === 'ALL' ||
        table.status === activeStatus

      const searchMatch = String(
        table.tableNumber ?? ''
      )
        .toLowerCase()
        .includes(search.toLowerCase())

      return statusMatch && searchMatch
    })
  }, [tables, activeStatus, search])

  // ------------------------------------------------------------
  // Status helper
  // ------------------------------------------------------------

  const getStatusConfig = (status) => {
    switch (status) {
      case 'AVAILABLE':
        return {
          label: 'Available',
          icon: CheckCircle2,
          container:
            'border-green-200 bg-green-50',
          text: 'text-green-700',
          iconColor: 'text-green-600',
        }

      case 'OCCUPIED':
        return {
          label: 'Occupied',
          icon: Users,
          container:
            'border-red-200 bg-red-50',
          text: 'text-red-700',
          iconColor: 'text-red-600',
        }

      case 'RESERVED':
        return {
          label: 'Reserved',
          icon: CalendarDays,
          container:
            'border-yellow-200 bg-yellow-50',
          text: 'text-yellow-700',
          iconColor: 'text-yellow-600',
        }

      default:
        return {
          label: status || 'Unknown',
          icon: Clock3,
          container:
            'border-gray-200 bg-gray-50',
          text: 'text-gray-700',
          iconColor: 'text-gray-500',
        }
    }
  }

  // ------------------------------------------------------------
  // Loading
  // ------------------------------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="text-center">
          <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />

          <p className="mt-4 text-sm text-gray-500">
            Loading tables...
          </p>
        </div>
      </div>
    )
  }

  // ------------------------------------------------------------
  // Error
  // ------------------------------------------------------------

  if (error) {
    return (
      <div className="p-4">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-5">
          <p className="font-semibold text-red-700">
            Failed to load tables
          </p>

          <p className="mt-1 text-sm text-red-600">
            {error}
          </p>
        </div>
      </div>
    )
  }

  // ------------------------------------------------------------
  // Mobile waiter screen
  // ------------------------------------------------------------

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-5">
      {/* Header */}
      <div className="mb-5">
        <h1 className="text-2xl font-bold text-gray-900">
          Tables
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Check table availability and status.
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search
          size={19}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search table..."
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Status filters */}
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {tableStatuses.map((status) => {
          const active =
            activeStatus === status

          return (
            <button
              key={status}
              onClick={() =>
                setActiveStatus(status)
              }
              className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition ${
                active
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {status === 'ALL'
                ? 'All'
                : status.charAt(0) +
                  status.slice(1).toLowerCase()}
            </button>
          )
        })}
      </div>

      {/* Table count */}
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-700">
          {filteredTables.length} Tables
        </p>

        <p className="text-xs text-gray-400">
          Read only
        </p>
      </div>

      {/* Tables */}
      {filteredTables.length > 0 ? (
        <div className="grid grid-cols-2 gap-3">
          {filteredTables.map((table) => {
            const statusConfig =
              getStatusConfig(table.status)

            const StatusIcon =
              statusConfig.icon

            return (
              <div
                key={table.id}
                className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
              >
                {/* Table number */}
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium text-gray-400">
                      TABLE
                    </p>

                    <h2 className="mt-1 text-2xl font-bold text-gray-900">
                      {table.tableNumber}
                    </h2>
                  </div>

                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${statusConfig.container}`}
                  >
                    <StatusIcon
                      size={20}
                      className={
                        statusConfig.iconColor
                      }
                    />
                  </div>
                </div>

                {/* Capacity */}
                <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                  <Users size={16} />

                  <span>
                    {table.capacity ??
                      table.seats ??
                      '-'}{' '}
                    seats
                  </span>
                </div>

                {/* Status */}
                <div
                  className={`mt-4 rounded-xl border px-3 py-2 text-center ${statusConfig.container}`}
                >
                  <span
                    className={`text-xs font-bold ${statusConfig.text}`}
                  >
                    {statusConfig.label}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-5 py-14 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
            <Search
              size={21}
              className="text-gray-400"
            />
          </div>

          <p className="mt-4 font-semibold text-gray-700">
            No tables found
          </p>

          <p className="mt-1 text-sm text-gray-400">
            Try another table number or status.
          </p>
        </div>
      )}
    </div>
  )
}

export default WaiterTable