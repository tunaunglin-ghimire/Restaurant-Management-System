import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'


function RevenueChart({ data }) {

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

      <div className="mb-6">

        <h2 className="text-lg font-semibold text-gray-900">
          Revenue Overview
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Revenue for the selected period
        </p>

      </div>

      <div className="h-[320px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >

          <AreaChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="revenue"
              strokeWidth={2}
              fillOpacity={0.15}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

    </div>
  )
}

export default RevenueChart