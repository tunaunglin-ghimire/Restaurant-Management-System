import { useCallback, useEffect, useState } from 'react'

import {
    getTables,
    getTable,
    createTable,
    updateTable,
    deleteTable,
    updateTableStatus,
} from '../api/tableApi'

const useTable = () => {
    const [tables, setTables] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    // ------------------------------------------------------------
    // Fetch all tables
    // ------------------------------------------------------------
    const fetchTables = useCallback(async () => {
        try {
            setLoading(true)
            setError(null)

            const data = await getTables()

            setTables(data)
            console.log(data)

        } catch (err) {
            console.error(
                'Failed to fetch tables:',
                err
            )

            setError(
                err.response?.data?.message ||
                'Failed to load tables.'
            )
        } finally {
            setLoading(false)
        }
    }, [])

    // ------------------------------------------------------------
    // Get single table
    // ------------------------------------------------------------
    const fetchTable = useCallback(async (id) => {
        try {
            setError(null)

            return await getTable(id)
        } catch (err) {
            console.error(
                'Failed to fetch table:',
                err
            )

            setError(
                err.response?.data?.message ||
                'Failed to load table.'
            )

            throw err
        }
    }, [])

    // ------------------------------------------------------------
    // Create table
    // ------------------------------------------------------------
    const addTable = useCallback(async (tableData) => {
        try {
            setError(null)

            const newTable =
                await createTable(tableData)

            setTables((current) => [
                ...current,
                newTable,
            ])

            return newTable
        } catch (err) {
            console.error(
                'Failed to create table:',
                err
            )

            setError(
                err.response?.data?.message ||
                'Failed to create table.'
            )

            throw err
        }
    }, [])

    // ------------------------------------------------------------
    // Update table
    // ------------------------------------------------------------
    const editTable = useCallback(
        async (id, tableData) => {
            try {
                setError(null)

                const updatedTable =
                    await updateTable(
                        id,
                        tableData
                    )

                setTables((current) =>
                    current.map((table) =>
                        table.id === id
                            ? updatedTable
                            : table
                    )
                )

                return updatedTable
            } catch (err) {
                console.error(
                    'Failed to update table:',
                    err
                )

                setError(
                    err.response?.data?.message ||
                    'Failed to update table.'
                )

                throw err
            }
        },
        []
    )

    // ------------------------------------------------------------
    // Delete table
    // ------------------------------------------------------------
    const removeTable = useCallback(
        async (id) => {
            try {
                setError(null)

                await deleteTable(id)

                setTables((current) =>
                    current.filter(
                        (table) => table.id !== id
                    )
                )
            } catch (err) {
                console.error(
                    'Failed to delete table:',
                    err
                )

                setError(
                    err.response?.data?.message ||
                    'Failed to delete table.'
                )

                throw err
            }
        },
        []
    )

    // ------------------------------------------------------------
    // Change table status
    // ------------------------------------------------------------
    const changeTableStatus = useCallback(
        async (id, status) => {
            try {
                setError(null)

                const updatedTable =
                    await updateTableStatus(
                        id,
                        status
                    )

                setTables((current) =>
                    current.map((table) =>
                        table.id === id
                            ? {
                                  ...table,
                                  ...updatedTable,
                              }
                            : table
                    )
                )

                return updatedTable
            } catch (err) {
                console.error(
                    'Failed to update table status:',
                    err
                )

                setError(
                    err.response?.data?.message ||
                    'Failed to update table status.'
                )

                throw err
            }
        },
        []
    )

    // ------------------------------------------------------------
    // Initial fetch
    // ------------------------------------------------------------
    useEffect(() => {
        fetchTables()
    }, [fetchTables])

    return {
        tables,
        loading,
        error,

        fetchTables,
        fetchTable,

        addTable,
        editTable,
        removeTable,
        changeTableStatus,
    }
}

export default useTable