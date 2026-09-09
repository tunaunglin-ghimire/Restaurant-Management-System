import {
  Pencil,
  Trash2,
  Eye,
  EyeOff,
} from 'lucide-react'

function MenuItemCard({
  item,
  onEdit,
  onDelete,
  onToggleAvailability,
}) {
  return (
    <div className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">

      {/* Image */}
      <div className="relative flex h-44 items-center justify-center bg-gray-100 text-7xl">

      {item.imageUrl ? ( <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-105" /> ) : ( <div className="flex h-full items-center justify-center text-6xl text-gray-300"> 🍽️ </div> )}

        <div className="absolute right-0 bottom-38">
          <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
              item.available
                ? 'bg-green-100 text-green-700'
                : 'bg-red-100 text-red-700'
            }`}
          >
            {item.available
              ? 'Available'
              : 'Unavailable'}
          </span>
        </div>

      </div>

      {/* Content */}
      <div className="p-4">

        <div className="flex items-start justify-between gap-3">

          <div className="min-w-0">
            <h3 className="truncate font-semibold text-gray-900">
              {item.name}
            </h3>

            <p className="mt-1 text-xs text-blue-600">
              {item.category}
            </p>
          </div>

          <p className="shrink-0 font-bold text-gray-900">
            ${item.price.toFixed(2)}
          </p>

        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-5 text-gray-500">
          {item.description}
        </p>

        {/* Actions */}
        <div className="mt-4 flex gap-2">

          <button
            onClick={() => onEdit(item)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"
          >
            <Pencil size={14} />
            Edit
          </button>

          <button
            onClick={() =>
                onToggleAvailability(
                    item.id,
                    !item.available
                )
            }
            className="rounded-lg border border-gray-200 px-3 text-gray-500 hover:bg-gray-50"
            title="Toggle availability"
          >
            {item.available ? (
              <EyeOff size={15} />
            ) : (
              <Eye size={15} />
            )}
          </button>

          <button
            onClick={() => onDelete(item.id)}
            className="rounded-lg border border-gray-200 px-3 text-gray-400 hover:bg-red-50 hover:text-red-500"
            title="Delete"
          >
            <Trash2 size={15} />
          </button>

        </div>

      </div>

    </div>
  )
}

export default MenuItemCard