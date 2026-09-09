function TopSellingItems({ items }) {

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

      <h2 className="text-lg font-semibold text-gray-900">
        Top Selling Items
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        Best performing menu items
      </p>

      <div className="mt-5 space-y-4">

        {items.map((item, index) => (

          <div
            key={item.id}
            className="flex items-center justify-between"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold text-gray-600">
                {index + 1}
              </div>

              <div>

                <p className="font-medium text-gray-900">
                  {item.name}
                </p>

                <p className="text-sm text-gray-500">
                  {item.quantitySold} sold
                </p>

              </div>

            </div>

            <p className="font-semibold text-gray-900">
              {item.revenue.toLocaleString()} MMK
            </p>

          </div>

        ))}

      </div>

    </div>
  )
}

export default TopSellingItems