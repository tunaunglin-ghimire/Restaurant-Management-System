import {
  Utensils,
  CheckCircle2,
  XCircle,
  Tags,
} from 'lucide-react'

function MenuStats({ items, categories }) {
  const available = items.filter(
    (item) => item.available
  ).length

  const unavailable = items.length - available

  const stats = [
    {
      label: 'Total Items',
      value: items.length,
      icon: Utensils,
    },
    {
      label: 'Available',
      value: available,
      icon: CheckCircle2,
    },
    {
      label: 'Unavailable',
      value: unavailable,
      icon: XCircle,
    },
    {
      label: 'Categories',
      value: categories.length - 1,
      icon: Tags,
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

export default MenuStats