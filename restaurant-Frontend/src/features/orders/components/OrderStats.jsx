import {
  ClipboardList,
  Clock3,
  ChefHat,
  CheckCircle2,
} from 'lucide-react'

function OrderStats({ orders = [] }) {

  const totalOrders = orders.length

  const pendingOrders = orders.filter(
    (order) =>
      order.status?.toUpperCase() === 'PENDING'
  ).length

  const preparingOrders = orders.filter(
    (order) =>
      order.status?.toUpperCase() === 'PREPARING'
  ).length


  const completedOrders = orders.filter(
    (order) =>
      order.status?.toUpperCase() === 'COMPLETED' || 'READY'
  ).length


  const stats = [
    {
      title: 'Total Orders',
      value: totalOrders,
      description: 'Today',
      icon: ClipboardList,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Pending',
      value: pendingOrders,
      description: 'Waiting for confirmation',
      icon: Clock3,
      iconBg: 'bg-yellow-100',
      iconColor: 'text-yellow-600',
    },
    {
      title: 'Preparing',
      value: preparingOrders,
      description: 'Currently preparing',
      icon: ChefHat,
      iconBg: 'bg-purple-100',
      iconColor: 'text-purple-600',
    },
    {
      title: 'Completed',
      value: completedOrders,
      description: 'Successfully served',
      icon: CheckCircle2,
      iconBg: 'bg-green-100',
      iconColor: 'text-green-600',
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

            <div className="flex items-start justify-between">

              <div>

                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {stat.value}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  {stat.description}
                </p>

              </div>

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconBg} ${stat.iconColor}`}
              >
                <Icon size={21} />
              </div>

            </div>

          </div>
        )
      })}

    </div>
  )
}

export default OrderStats