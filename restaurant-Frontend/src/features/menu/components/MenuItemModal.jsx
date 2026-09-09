import { X } from 'lucide-react'
import { useEffect, useState } from 'react'
const emptyForm = {
  name: '',
  category: 'Myanmar Traditional',
  price: '',
  available: true,
  image: null,
  imageUrl: '',
}

function MenuItemModal({
  isOpen,
  onClose,
  onSave,
  item,
}) {
  const [form, setForm] = useState(emptyForm)
  useEffect(() => {
    if (item) {
        setForm({
            name: item.name ?? '',
            category: item.category ?? 'Burgers',
            price: item.price ?? '',
            available: item.available ?? true,
            image: null,
            imageUrl: item.imageUrl ?? '',
        })
    } else {
        setForm({
            name: '',
            category: 'Burgers',
            price: '',
            available: true,
            image: null,
            imageUrl: '',
        })
    }
}, [item, isOpen])


  if (!isOpen) return null
const handleChange = (e) => {
    const {
        name,
        value,
        type,
        checked,
        files,
    } = e.target

    if (type === 'file') {
        const file = files?.[0]

        if (!file) return

        setForm((current) => ({
            ...current,
            image: file,
            imageUrl: URL.createObjectURL(file),
        }))

        return
    }

    setForm((current) => ({
        ...current,
        [name]:
            type === 'checkbox'
                ? checked
                : value,
    }))
}

const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name.trim()) return

    const formData = new FormData()

    const menuData = {
        name: form.name,
        category: form.category,
        price: Number(form.price),
        available: form.available,
    }

    formData.append(
        'data',
        new Blob(
            [JSON.stringify(menuData)],
            { type: 'application/json' }
        )
    )

    if (form.image instanceof File) {
        formData.append('image', form.image)
    }

    onSave(formData)
}

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 p-5">

          <div>
            <h2 className="font-semibold text-gray-900">
              {item
                ? 'Edit Menu Item'
                : 'Add Menu Item'}
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Enter the menu item information.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
          >
            <X size={18} />
          </button>

        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 p-5"
        >

          {/* Name */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Item Name
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Mohinga"
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Category + Price */}
          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Category
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              >
              <option>Myanmar Traditional</option>
              <option>Rice & Curry</option>
              <option>Noodles</option>
              <option>Soups & Curries</option>
              <option>Salads</option>
              <option>Snacks</option>
              <option>Drinks</option>
              <option>Desserts</option>
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-700">
                Price
              </label>

              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={handleChange}
                placeholder="0.00"
                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
              />
            </div>

          </div>


          {/* Image URL */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-gray-700">
              Menu Image
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm"
            />
          </div>
          {form.imageUrl && (
  <div className="relative mt-3 overflow-hidden rounded-xl border border-gray-200">
    <img
      src={form.imageUrl}
      alt="Menu preview"
      className="h-48 w-full object-cover"
    />

    <button
      type="button"
      onClick={() =>
        setForm((current) => ({
          ...current,
          image: null,
          imageUrl: '',
        }))
      }
      className="absolute right-2 top-2 rounded-lg bg-black/60 px-3 py-1.5 text-xs font-medium text-white hover:bg-black/80"
    >
      Remove
    </button>
  </div>
)}

          {/* Availability */}
          <label className="flex cursor-pointer items-center gap-3 rounded-lg bg-gray-50 p-3">

            <input
              type="checkbox"
              name="available"
              checked={form.available}
              onChange={handleChange}
              className="h-4 w-4"
            />

            <div>
              <p className="text-sm font-medium text-gray-700">
                Available
              </p>

              <p className="text-xs text-gray-400">
                Customers can order this item.
              </p>
            </div>

          </label>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              {item ? 'Save Changes' : 'Add Item'}
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}

export default MenuItemModal