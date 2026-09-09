import useReports from '../hooks/useReports'

import ReportStats from '../components/ReportStats'
import RevenueChart from '../components/RevenueChart'
import TopSellingItems from '../components/TopSellingItems'
import CategorySales from '../components/CategorySales'
import RecentOrders from '../components/RecentOrders'

function Reports() {
  const {
    summary,
    revenue,
    topSellingItems,
    categorySales,
    recentOrders,
    loading,
    error,
    period,
    changePeriod,
    startDate,
    endDate,
  } = useReports()

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-sm text-gray-500">
          Loading reports...
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <p className="font-medium text-red-700">
          Failed to load reports
        </p>

        <p className="mt-1 text-sm text-red-600">
          {error}
        </p>
      </div>
    )
  }

  return (
    <div>

      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Reports
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Analyze your restaurant's sales and performance.
          </p>

          <p className="mt-2 text-xs text-gray-400">
            {startDate} — {endDate}
          </p>
        </div>

        {/* Period Selector */}
        <div className="flex rounded-lg border border-gray-200 bg-white p-1">

          <button
            onClick={() => changePeriod('daily')}
            className={`rounded-md px-4 py-2 text-sm font-medium transition ${
              period === 'daily'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Daily
          </button>

          <button
            onClick={() => changePeriod('weekly')}
            className={`rounded-md px-4 py-2 text-sm font-medium transition ${
              period === 'weekly'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Weekly
          </button>

          <button
            onClick={() => changePeriod('monthly')}
            className={`rounded-md px-4 py-2 text-sm font-medium transition ${
              period === 'monthly'
                ? 'bg-blue-600 text-white'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            Monthly
          </button>

        </div>
      </div>

      {/* Statistics */}
      <ReportStats summary={summary} />

      {/* Revenue */}
      <div className="mt-6">
        <RevenueChart data={revenue} />
      </div>

      {/* Analytics */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">

        <TopSellingItems
          items={topSellingItems}
        />

        <CategorySales
          categories={categorySales}
        />

      </div>

      {/* Recent Orders */}
      <div className="mt-6">
        <RecentOrders
          orders={recentOrders}
        />
      </div>

    </div>
  )
}

export default Reports

