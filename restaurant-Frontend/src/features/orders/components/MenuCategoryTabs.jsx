import {
  Utensils,
  Pizza,
  Beef,
  Salad,
  CupSoda,
  IceCreamBowl,
} from 'lucide-react'

const categories = [
  {
    name: 'All',
    icon: Utensils,
  },
  {
    name: 'Burgers',
    icon: Beef,
  },
  {
    name: 'Pizza',
    icon: Pizza,
  },
  {
    name: 'Main Course',
    icon: Beef,
  },
  {
    name: 'Salads',
    icon: Salad,
  },
  {
    name: 'Drinks',
    icon: CupSoda,
  },
  {
    name: 'Desserts',
    icon: IceCreamBowl,
  },
]

function MenuCategoryTabs({ activeCategory, setActiveCategory }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((category) => {
        const Icon = category.icon
        const active = activeCategory === category.name

        return (
          <button
            key={category.name}
            onClick={() => setActiveCategory(category.name)}
            className={`flex shrink-0 items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
              active
                ? 'bg-blue-600 text-white shadow-sm'
                : 'border border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Icon size={17} />
            {category.name}
          </button>
        )
      })}
    </div>
  )
}

export default MenuCategoryTabs