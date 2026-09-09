function CategorySales({ categories }) {

  const totalRevenue = categories.reduce(
    (total, item) => total + item.revenue,
    0
  )

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

      <h2 className="text-lg font-semibold text-gray-900">
        Sales by Category
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        Revenue distribution
      </p>

      <div className="mt-6 space-y-5">

        {categories.map((item) => {

          const percentage =
            totalRevenue > 0
              ? (item.revenue / totalRevenue) * 100
              : 0

          return (
            <div key={item.category}>

              <div className="mb-2 flex justify-between">

                <span className="text-sm font-medium text-gray-700">
                  {item.category}
                </span>

                <span className="text-sm text-gray-500">
                  {percentage.toFixed(1)}%
                </span>

              </div>

              <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                <div
                  className="h-full rounded-full bg-blue-600"
                  style={{
                    width: `${percentage}%`,
                  }}
                />

              </div>

            </div>
          )
        })}

      </div>

    </div>
  )
}

export default CategorySales