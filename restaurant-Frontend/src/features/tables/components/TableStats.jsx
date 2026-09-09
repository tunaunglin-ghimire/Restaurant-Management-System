import {
  Armchair,
  CheckCircle2,
  Clock3,
  Users,
} from 'lucide-react'

function TableStats({ tables }) {
  const total = tables.length

  const available = tables.filter(
    (table) => table.status === 'AVAILABLE'
  ).length

  const occupied = tables.filter(
    (table) => table.status === 'OCCUPIED'
  ).length

  const reserved = tables.filter(
    (table) => table.status === 'RESERVED'
  ).length

  const stats = [
    {
      label: 'Total Tables',
      value: total,
      icon: Armchair,
    },
    {
      label: 'Available',
      value: available,
      icon: CheckCircle2,
    },
    {
      label: 'Occupied',
      value: occupied,
      icon: Users,
    },
    {
      label: 'Reserved',
      value: reserved,
      icon: Clock3,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon

        return (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  {stat.label}
                </p>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {stat.value}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon size={20} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default TableStats