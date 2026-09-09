import {
  ClipboardList,
  Utensils,
  Table2,
} from 'lucide-react'

import {
  NavLink,
  Outlet,
} from 'react-router-dom'


function WaiterLayout() {

  const navigation = [
    {
      name: 'Orders',
      path: '/waiter/orders',
      icon: ClipboardList,
    },
    {
      name: 'Menu',
      path: '/waiter/menu',
      icon: Utensils,
    },
    {
      name: 'Tables',
      path: '/waiter/tables',
      icon: Table2,
    },
  ]


  return (
    <div className="min-h-screen bg-gray-100">

      {/* ============================================================
          TOP BAR
      ============================================================ */}

      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">

        <div className="flex h-16 items-center justify-between px-4">

          <div>
            <h1 className="text-lg font-bold text-gray-900">
              RMS
            </h1>

            <p className="text-xs text-gray-400">
              Waiter
            </p>
          </div>


          {/* Online indicator */}

          <div className="flex items-center gap-2">

            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

            <span className="text-xs font-medium text-gray-500">
              Online
            </span>

          </div>

        </div>

      </header>


      {/* ============================================================
          PAGE CONTENT
      ============================================================ */}

      <main className="pb-24">
        <Outlet />
      </main>


      {/* ============================================================
          BOTTOM NAVIGATION
      ============================================================ */}

      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white">

        <div className="mx-auto grid max-w-md grid-cols-3">

          {navigation.map((item) => {

            const Icon = item.icon

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `
                    flex
                    min-h-16
                    flex-col
                    items-center
                    justify-center
                    gap-1
                    text-xs
                    font-medium
                    transition
                    ${
                      isActive
                        ? 'text-blue-600'
                        : 'text-gray-400'
                    }
                  `
                }
              >

                {({ isActive }) => (
                  <>
                    <Icon
                      size={22}
                      strokeWidth={
                        isActive ? 2.5 : 2
                      }
                    />

                    <span>
                      {item.name}
                    </span>
                  </>
                )}

              </NavLink>
            )
          })}

        </div>

      </nav>

    </div>
  )
}


export default WaiterLayout