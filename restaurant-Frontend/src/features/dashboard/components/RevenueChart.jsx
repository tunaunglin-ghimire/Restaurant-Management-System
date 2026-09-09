import { CalendarDays } from 'lucide-react'

const revenueData = [
  { day: 'Mon', value: 3200 },
  { day: 'Tue', value: 4100 },
  { day: 'Wed', value: 3600 },
  { day: 'Thu', value: 5200 },
  { day: 'Fri', value: 4800 },
  { day: 'Sat', value: 6800 },
  { day: 'Sun', value: 5900 },
]

function RevenueChart() {
  const maxValue = Math.max(...revenueData.map((item) => item.value))

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Revenue Overview
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Revenue performance for the last 7 days
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50">
          <CalendarDays size={16} />
          This Week
        </button>

      </div>

      {/* Chart */}
      <div className="mt-8">

        {/* Y axis + chart */}
        <div className="flex h-64">

          {/* Y axis */}
          <div className="flex w-14 flex-col justify-between pb-6 text-xs text-gray-400">
            <span>$7k</span>
            <span>$5k</span>
            <span>$3k</span>
            <span>$1k</span>
            <span>$0</span>
          </div>

          {/* Graph */}
          <div className="relative flex flex-1 flex-col">

            {/* Horizontal lines */}
            <div className="absolute inset-0 flex flex-col justify-between pb-6">
              {[1, 2, 3, 4, 5].map((line) => (
                <div
                  key={line}
                  className="border-t border-dashed border-gray-200"
                />
              ))}
            </div>

            {/* Bars */}
            <div className="relative z-10 flex h-full items-end justify-around gap-3 pb-6">

              {revenueData.map((item) => {
                const height = (item.value / maxValue) * 100

                return (
                  <div
                    key={item.day}
                    className="group flex h-full flex-1 flex-col justify-end"
                  >

                    <div className="relative flex flex-1 items-end justify-center">

                      {/* Tooltip */}
                    <div className="relative flex flex-1 items-end justify-center">

                        <div className="absolute bottom-full mb-2 hidden whitespace-nowrap rounded-md bg-gray-900 px-2 py-1 text-xs text-white group-hover:block">
                            ${item.value.toLocaleString()}
                        </div>

                        <div
                            style={{ height: `${height}%` }}
                            className="w-full max-w-10 rounded-t-md bg-blue-500 transition-all hover:bg-blue-600"
                        />

                    </div>

                      {/* Bar */}
                      <div
                        style={{ height: `${height}%` }}
                        className="w-full max-w-10 rounded-t-md bg-blue-500 transition-all hover:bg-blue-600"
                      />
                    </div>

                    <span className="mt-2 text-center text-xs text-gray-400">
                      {item.day}
                    </span>

                  </div>
                )
              })}

            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default RevenueChart