import { useCallback, useEffect, useState } from 'react'

import {
    getMenuItem,
    getMenuItems,
    deleteMenuItem,
    updateMenuAvailability,
    updateMenuItem,
    createMenuItem

} from '../api/menuApi'

function useMenu() {
  const [menuItems, setMenuItems] = useState([])

  const [loading, setLoading] = useState(false)

  const [error, setError] = useState(null)

  /*
  |--------------------------------------------------------------------------
  | Fetch MenuItems
  |--------------------------------------------------------------------------
  */

  const fetchMenuItems = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const data = await getMenuItems()

      setMenuItems(data)
      console.log(data)
      
    } catch (err) {
      console.error(
        'Failed to fetch Menu Items',
        err
      )

      setError(
        err.response?.data?.message ||
          'Failed to load MenuItems.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  /*
  |--------------------------------------------------------------------------
  | Get Employee
  |--------------------------------------------------------------------------
  */

  const fetchMenuItem = useCallback(
    async (id) => {
      try {
        setError(null)

        return await getMenuItem(id)
      } catch (err) {
        console.error(
          'Failed to fetch menu item:',
          err
        )

        setError(
          err.response?.data?.message ||
            'Failed to load menu item.'
        )

        throw err
      }
    },
    []
  )

  /*
  |--------------------------------------------------------------------------
  | Create Employee
  |--------------------------------------------------------------------------
  */

  const addMenuItem = useCallback(
    async (formData) => {
      try {
        setError(null)

        const newMenuItem =
          await createMenuItem(formData)

        setMenuItems((current) => [
          ...current,
          newMenuItem,
        ])

        return newMenuItem
      } catch (err) {
        console.error(
          'Failed to create Menu Items:',
          err
        )

        setError(
          err.response?.data?.message ||
            'Failed to create Menu Items.'
        )

        throw err
      }
    },
    []
  )

  /*
  |--------------------------------------------------------------------------
  | Update Employee
  |--------------------------------------------------------------------------
  */

  const editMenu = useCallback(
    async (id, menuData) => {
      try {
        setError(null)

        const updatedMenu =
          await updateMenuItem(
            id,
            menuData
          )

        setMenuItems((current) =>
          current.map((item) =>
            item.id === id
              ? updatedMenu
              : item
          )
        )

        return updatedMenu
      } catch (err) {
        console.error(
          'Failed to update menu',
          err
        )

        setError(
          err.response?.data?.message ||
            'Failed to update menu.'
        )

        throw err
      }
    },
    []
  )

  /*
  |--------------------------------------------------------------------------
  | Delete Employee
  |--------------------------------------------------------------------------
  */

  const removeMenuItem = useCallback(
    async (id) => {
      try {
        setError(null)

        await deleteMenuItem(id)

        setMenuItems((current) =>
          current.filter(
            (item) =>
              item.id !== id
          )
        )
      } catch (err) {
        console.error(
          'Failed to delete menu item:',
          err
        )

        setError(
          err.response?.data?.message ||
            'Failed to delete menu item.'
        )

        throw err
      }
    },
    []
  )

  /*
  |--------------------------------------------------------------------------
  | Change Menu Item Availability
  |--------------------------------------------------------------------------
  */

  const changeMenuItemAvailability =
    useCallback(
      async (id, status) => {
        try {
          setError(null)

          const updatedMenuItem =
            await updateMenuAvailability(
              id,
              status
            )

          setMenuItems((current) =>
            current.map((item) =>
              item.id === id
                ? {
                    ...item,
                    ...updatedMenuItem,
                  }
                : item
            )
          )

          return updatedMenuItem
        } catch (err) {
          console.error(
            'Failed to update menu item availability:',
            err
          )

          setError(
            err.response?.data?.message ||
              'Failed to update menu item availability.'
          )

          throw err
        }
      },
      []
    )

  /*
  |--------------------------------------------------------------------------
  | Initial Fetch
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    fetchMenuItems()
  }, [fetchMenuItems])

  return {
    menuItems,

    loading,

    error,

    fetchMenuItem,

    fetchMenuItems,

    addMenuItem,

    editMenu,

    removeMenuItem,

    changeMenuItemAvailability,
  }
}

export default useMenu