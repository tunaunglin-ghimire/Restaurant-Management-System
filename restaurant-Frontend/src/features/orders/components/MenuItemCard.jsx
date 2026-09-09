import { Plus } from 'lucide-react'

function MenuItemCard({ item, onAdd }) {
  return (
    <div className="group rounded-xl border border-gray-200 bg-white p-4 transition hover:border-blue-200 hover:shadow-md">

      {/* Image */}
      <div className="flex h-28 items-center justify-center rounded-lg bg-gray-100 text-6xl">
{item.imageUrl ? ( <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" /> ) : ( <div className="flex h-full items-center justify-center text-6xl text-gray-300"> 🍽️ </div> )}
      </div>

      {/* Info */}
      <div className="mt-4">

        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900">
            {item.name}
          </h3>

          <span className="shrink-0 text-sm font-bold text-blue-600">
            ${item.price.toFixed(2)}
          </span>
        </div>

        <p className="mt-1 line-clamp-2 text-xs leading-5 text-gray-500">
          {item.description}
        </p>

      </div>

      {/* Add */}
      <button
        onClick={() => onAdd(item)}
        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-50 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
      >
        <Plus size={17} />
        Add to Order
      </button>

    </div>
  )
}

export default MenuItemCard