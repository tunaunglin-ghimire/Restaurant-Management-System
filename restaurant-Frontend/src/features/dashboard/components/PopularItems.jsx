import { Star } from 'lucide-react'

const popularItems = [
  {
    name: 'Chicken Burger',
    category: 'Main Course',
    orders: 128,
    rating: 4.8,
    price: '$12.50',
  },
  {
    name: 'Margherita Pizza',
    category: 'Pizza',
    orders: 112,
    rating: 4.7,
    price: '$15.00',
  },
  {
    name: 'Grilled Chicken',
    category: 'Main Course',
    orders: 96,
    rating: 4.6,
    price: '$18.00',
  },
  {
    name: 'Caesar Salad',
    category: 'Salad',
    orders: 84,
    rating: 4.5,
    price: '$10.00',
  },
]

function PopularItems() {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">

      <div className="mb-5">
        <h2 className="text-lg font-semibold text-gray-900">
          Popular Items
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Best selling menu items
        </p>
      </div>

      <div className="space-y-4">

        {popularItems.map((item, index) => (
          <div
            key={item.name}
            className="flex items-center gap-4"
          >

            {/* Rank */}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-sm font-semibold text-gray-600">
              {index + 1}
            </div>

            {/* Info */}
            <div className="min-w-0 flex-1">

              <h3 className="truncate text-sm font-semibold text-gray-800">
                {item.name}
              </h3>

              <p className="text-xs text-gray-400">
                {item.category}
              </p>

            </div>

            {/* Rating */}
            <div className="flex items-center gap-1">
              <Star
                size={14}
                className="fill-yellow-400 text-yellow-400"
              />

              <span className="text-xs font-medium text-gray-600">
                {item.rating}
              </span>
            </div>

            {/* Orders */}
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-gray-800">
                {item.orders}
              </p>

              <p className="text-xs text-gray-400">
                orders
              </p>
            </div>

          </div>
        ))}

      </div>

    </div>
  )
}

export default PopularItems