import { Armchair } from 'lucide-react'

const tables = [
  { number: 1, status: 'Available' },
  { number: 2, status: 'Occupied' },
  { number: 3, status: 'Available' },
  { number: 4, status: 'Reserved' },
  { number: 5, status: 'Occupied' },
  { number: 6, status: 'Available' },
  { number: 7, status: 'Occupied' },
  { number: 8, status: 'Available' },
]

const statusStyles = {
  Available: 'border-green-200 bg-green-50 text-green-600',
  Occupied: 'border-red-200 bg-red-50 text-red-600',
  Reserved: 'border-yellow-200 bg-yellow-50 text-yellow-600',
}

function TableStatus() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

      <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Table Status
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Current restaurant tables
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

        {tables.map((table) => (
          <div
            key={table.number}
            className={`rounded-xl border p-3 text-center ${
              statusStyles[table.status]
            }`}
          >

            <Armchair
              size={20}
              className="mx-auto mb-2"
            />

            <p className="text-sm font-semibold">
              Table {table.number}
            </p>

            <p className="mt-1 text-xs">
              {table.status}
            </p>

          </div>
        ))}

      </div>

    </div>
  )
}

export default TableStatus