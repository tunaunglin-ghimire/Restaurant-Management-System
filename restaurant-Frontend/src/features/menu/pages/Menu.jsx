import { useMemo, useState } from 'react'
import { Plus, Search } from 'lucide-react'

import {
  menuCategories,
} from '../menuData'

import MenuStats from '../components/MenuStats'
import CategoryTabs from '../components/CategoryTabs'
import MenuItemCard from '../components/MenuItemCard'
import MenuItemModal from '../components/MenuItemModal'

import useMenu from '../hooks/useMenu'

function Menu() {
  const {
    menuItems,
    loading,
    error,
    addMenuItem,
    editMenu,
    removeMenuItem,
    changeMenuItemAvailability,
  } = useMenu()


  const [activeCategory, setActiveCategory] =
    useState('All')

  const [search, setSearch] = useState('')

  const [isModalOpen, setIsModalOpen] =
    useState(false)

  const [editingItem, setEditingItem] =
    useState(null)

  /*
  |--------------------------------------------------------------------------
  | Filter Menu Items
  |--------------------------------------------------------------------------
  */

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
  }, [menuItems, activeCategory, search])

  /*
  |--------------------------------------------------------------------------
  | Add
  |--------------------------------------------------------------------------
  */

  const handleAdd = () => {
    setEditingItem(null)
    setIsModalOpen(true)
  }

  /*
  |--------------------------------------------------------------------------
  | Edit
  |--------------------------------------------------------------------------
  */

  const handleEdit = (item) => {
    setEditingItem(item)
    setIsModalOpen(true)
  }

  /*
  |--------------------------------------------------------------------------
  | Save
  |--------------------------------------------------------------------------
  */

const handleSave = async (formData) => {

  try {

    if (editingItem) {

      await editMenu(
        editingItem.id,
        formData
      )

    } else {

      await addMenuItem(formData)

    }

    setIsModalOpen(false)
    setEditingItem(null)

  } catch (error) {

    console.error(
      'Failed to save menu item:',
      error
    )
  }
}

  /*
  |--------------------------------------------------------------------------
  | Delete
  |--------------------------------------------------------------------------
  */

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this menu item?'
    )

    if (!confirmed) return

    try {
      await removeMenuItem(id)
    } catch (error) {
      console.error(
        'Failed to delete menu item:',
        error
      )
    }
  }

  /*
  |--------------------------------------------------------------------------
  | Toggle Availability
  |--------------------------------------------------------------------------
  */

const handleToggleAvailability = async (id, status) => {
    try {
        await changeMenuItemAvailability(id, status)
    } catch (error) {
        console.error(
            'Failed to update menu item availability:',
            error
        )
    }
}

  /*
  |--------------------------------------------------------------------------
  | Loading
  |--------------------------------------------------------------------------
  */

  if (loading) {
    return (
      <>
        <div className="flex min-h-[400px] items-center justify-center">
          <p className="text-sm text-gray-500">
            Loading menu...
          </p>
        </div>
      </>
    )
  }

  /*
  |--------------------------------------------------------------------------
  | Error
  |--------------------------------------------------------------------------
  */

  if (error) {
    return (
      <>
        <div className="rounded-xl border border-red-200 bg-red-50 p-6">
          <p className="font-medium text-red-700">
            Failed to load menu
          </p>

          <p className="mt-1 text-sm text-red-600">
            {error}
          </p>
        </div>
      </>
    )
  }

  return (
    <>

      {/* Header */}

      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Menu Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your restaurant's menu items and availability.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Menu Item
        </button>

      </div>


      {/* Statistics */}

      <MenuStats
        items={menuItems}
        categories={menuCategories}
      />


      {/* Filters */}

      <div className="mt-6">

        <div className="relative mb-4">

          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            placeholder="Search menu items..."
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

        </div>

        <CategoryTabs
          categories={menuCategories}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

      </div>


      {/* Menu Items */}

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {filteredItems.length > 0 ? (

          filteredItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onToggleAvailability={
                handleToggleAvailability
              }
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


      {/* Modal */}

      <MenuItemModal
        isOpen={isModalOpen}

        onClose={() => {
          setIsModalOpen(false)
          setEditingItem(null)
        }}

        onSave={handleSave}
        item={editingItem}
      />

    </>
  )
}

export default Menu