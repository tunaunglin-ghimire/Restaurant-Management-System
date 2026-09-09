import { Plus, ShoppingCart } from 'lucide-react'

function WaiterMenuItemCard({ item, onAdd }) {
  const price = Number(item?.price || 0)

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      {/* ------------------------------------------------------ */}
      {/* Image */}
      {/* ------------------------------------------------------ */}

      <div className="relative flex h-44 items-center justify-center overflow-hidden bg-gray-100">
        {item?.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="text-5xl">
            🍽️
          </div>
        )}

        {/* Availability */}
        <div className="absolute right-3 top-3">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              item?.available
                ? 'bg-green-100 text-green-700'
                : 'bg-gray-100 text-gray-500'
            }`}
          >
            {item?.available
              ? 'Available'
              : 'Unavailable'}
          </span>
        </div>
      </div>

      {/* ------------------------------------------------------ */}
      {/* Content */}
      {/* ------------------------------------------------------ */}

      <div className="flex flex-1 flex-col p-4">
        {/* Category */}
        {item?.category && (
          <p className="text-xs font-medium uppercase tracking-wide text-blue-600">
            {item.category}
          </p>
        )}

        {/* Name */}
        <h3 className="mt-1 line-clamp-1 text-base font-semibold text-gray-900">
          {item?.name || 'Unnamed Item'}
        </h3>

        {/* Description */}
        {item?.description && (
          <p className="mt-1 line-clamp-2 text-sm text-gray-500">
            {item.description}
          </p>
        )}

        {/* Bottom */}
        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-lg font-bold text-gray-900">
              ${price.toFixed(2)}
            </span>

            {item?.preparationTime && (
              <span className="text-xs text-gray-400">
                ~{item.preparationTime} min
              </span>
            )}
          </div>

          {/* Add to order */}
          <button
            type="button"
            onClick={() => onAdd?.(item)}
            disabled={item?.available === false}
            className={`flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
              item?.available === false
                ? 'cursor-not-allowed bg-gray-100 text-gray-400'
                : 'bg-blue-600 text-white hover:bg-blue-700 active:scale-[0.98]'
            }`}
          >
            {item?.available === false ? (
              'Unavailable'
            ) : (
              <>
                <Plus size={17} />
                <ShoppingCart size={17} />
                Add to Order
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default WaiterMenuItemCard