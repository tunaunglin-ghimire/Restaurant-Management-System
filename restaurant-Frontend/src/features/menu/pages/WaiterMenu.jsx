import { useMemo, useState } from 'react'
import { Search, ShoppingCart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import MenuItemCard from '../../menu/components/MenuItemCard'
import CategoryTabs from '../../menu/components/CategoryTabs'
import useMenu from '../../menu/hooks/useMenu'
import { menuCategories } from '../../menu/menuData'
import WaiterMenuItemCard from '../components/WaiterMenuItemCard'

function WaiterMenu() {
  const navigate = useNavigate()

  const {
    menuItems,
    loading,
    error,
  } = useMenu()

  const [activeCategory, setActiveCategory] =
    useState('All')

  const [search, setSearch] = useState('')

  // ------------------------------------------------------------
  // Filter menu items
  // ------------------------------------------------------------

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const categoryMatch =
        activeCategory === 'All' ||
        item.category === activeCategory

      const searchMatch =
        item.name
          ?.toLowerCase()
          .includes(search.toLowerCase())

      return categoryMatch && searchMatch
    })
  }, [
    menuItems,
    activeCategory,
    search,
  ])

  // ------------------------------------------------------------
  // Loading
  // ------------------------------------------------------------

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <p className="text-sm text-gray-500">
          Loading menu...
        </p>
      </div>
    )
  }

  // ------------------------------------------------------------
  // Error
  // ------------------------------------------------------------

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6">
        <p className="font-medium text-red-700">
          Failed to load menu
        </p>

        <p className="mt-1 text-sm text-red-600">
          {error}
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-5"  >
      {/* ------------------------------------------------------ */}
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Menu
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Browse available menu items and create orders.
          </p>
        </div>

        {/* Create Order button */}
        <button
          onClick={() => navigate('/waiter/orders/new')}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <ShoppingCart size={18} />
          Create Order
        </button>
      </div>

      {/* ------------------------------------------------------ */}
      {/* Search */}
      {/* ------------------------------------------------------ */}

      <div className="relative mb-4">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          placeholder="Search menu items..."
          className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* ------------------------------------------------------ */}
      {/* Categories */}
      {/* ------------------------------------------------------ */}

      <CategoryTabs
        categories={menuCategories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
      />
      

      {/* ------------------------------------------------------ */}
      {/* Menu Items */}
      {/* ------------------------------------------------------ */}

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <WaiterMenuItemCard
              key={item.id}
              item={item}
            />
          ))
        ) : (
          <div className="col-span-full rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
            <p className="font-medium text-gray-600">
              No menu items found
            </p>

            <p className="mt-1 text-sm text-gray-400">
              Try another search or category.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default WaiterMenu