import {
  Armchair,
  MoreVertical,
  Pencil,
  Trash2,
  UserRound,
} from 'lucide-react'

const statusStyles = {
  AVAILABLE: {
    badge: 'bg-green-100 text-green-700',
    icon: 'text-green-600',
    border: 'border-green-200',
  },

  OCCUPIED: {
    badge: 'bg-red-100 text-red-700',
    icon: 'text-red-600',
    border: 'border-red-200',
  },

  RESERVED: {
    badge: 'bg-yellow-100 text-yellow-700',
    icon: 'text-yellow-600',
    border: 'border-yellow-200',
  },
}

function TableCard({
  table,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  const styles =
    statusStyles[table.status] ||
    statusStyles.AVAILABLE

  return (
    <div
      className={`rounded-xl border bg-white p-5 shadow-sm transition hover:shadow-md ${styles.border}`}
    >

      {/* Header */}
      <div className="flex items-start justify-between">

        <div>
          <div className="flex items-center gap-2">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100 ${styles.icon}`}
            >
              <Armchair size={20} />
            </div>

            <div>
              <h3 className="font-bold text-gray-900">
                TABLE {table.id}
              </h3>
            </div>
          </div>
        </div>

        <div className="relative group">
          <button className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100">
            <MoreVertical size={17} />
          </button>

          <div className="invisible absolute right-0 top-8 z-10 w-32 rounded-lg border border-gray-200 bg-white p-1 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">

            <button
              onClick={() => onEdit(table)}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs text-gray-600 hover:bg-gray-50"
            >
              <Pencil size={13} />
              Edit
            </button>

            <button
              onClick={() => onDelete(table.id)}
              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-xs text-red-500 hover:bg-red-50"
            >
              <Trash2 size={13} />
              Delete
            </button>

          </div>
        </div>

      </div>

      {/* Seats */}
      <div className="mt-6 flex items-center justify-center">

        <div className="relative flex h-28 w-36 items-center justify-center">

          <div
            className={`flex h-20 w-28 items-center justify-center rounded-xl border-2 bg-gray-50 ${styles.border}`}
          >
            <div className="text-center">
              <p className="text-2xl font-bold text-gray-800">
                {table.capacity}
              </p>

              <p className="text-xs text-gray-400">
                seats
              </p>
            </div>
          </div>

          {/* Chairs */}
          <div className="absolute -top-1 left-1/2 -translate-x-1/2">
            <UserRound size={18} className="text-gray-400" />
          </div>

          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2">
            <UserRound size={18} className="text-gray-400" />
          </div>

          <div className="absolute left-0 top-1/2 -translate-y-1/2">
            <UserRound size={18} className="text-gray-400" />
          </div>

          <div className="absolute right-0 top-1/2 -translate-y-1/2">
            <UserRound size={18} className="text-gray-400" />
          </div>

        </div>

      </div>

      {/* Status */}
      <div className="mt-5">

        <div className="flex items-center justify-between">

          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${styles.badge}`}
          >
            {table.status}
          </span>

          <span className="text-xs text-gray-400">
            {table.seats} seats
          </span>

        </div>

        {table.currentOrder && (
          <p className="mt-3 text-xs text-gray-500">
            Current order:{' '}
            <span className="font-semibold text-gray-700">
              {table.currentOrder}
            </span>
          </p>
        )}

      </div>

      {/* Status selector */}
      <div className="mt-4">

        <select
          value={table.status}
          onChange={(e) =>
            onStatusChange(table.id, e.target.value)
          }
          className="w-full rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-600 outline-none focus:border-blue-500"
        >
          <option>AVAILABLE</option>
          <option>OCCUPIED</option>
          <option>RESERVED</option>
        </select>

      </div>

    </div>
  )
}

export default TableCard