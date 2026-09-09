import {
  DollarSign,
  ShoppingBag,
  TrendingUp,
  Package,
} from 'lucide-react'


function ReportStats({ summary }) {

  if (!summary) return null

  const stats = [
    {
      title: 'Total Revenue',
      value: `${summary.totalRevenue.toLocaleString()} MMK`,
      icon: DollarSign,
    },
    {
      title: 'Total Orders',
      value: summary.totalOrders.toLocaleString(),
      icon: ShoppingBag,
    },
    {
      title: 'Average Order',
      value: `${summary.averageOrderValue.toLocaleString()} MMK`,
      icon: TrendingUp,
    },
    {
      title: 'Items Sold',
      value: summary.itemsSold.toLocaleString(),
      icon: Package,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

      {stats.map((stat) => {

        const Icon = stat.icon

        return (
          <div
            key={stat.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-gray-500">
                  {stat.title}
                </p>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {stat.value}
                </p>

              </div>

              <div className="rounded-lg bg-blue-50 p-3">
                <Icon
                  size={22}
                  className="text-blue-600"
                />
              </div>

            </div>

          </div>
        )
      })}

    </div>
  )
}

export default ReportStats