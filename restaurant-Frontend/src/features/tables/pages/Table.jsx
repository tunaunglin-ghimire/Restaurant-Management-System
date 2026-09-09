import { useMemo, useState } from 'react'

import { Plus } from 'lucide-react'

import DashboardLayout from '../../../components/layout/DashboardLayout'



import TableStats from '../components/TableStats'
import TableFilters from '../components/TableFilters'
import TableCard from '../components/TableCard'
import TableModal from '../components/TableModal'

import useTable from '../hooks/useTable'

function Table() {
    const tableStatuses = [
  'ALL',
  'AVAILABLE',
  'OCCUPIED',
  'RESERVED',
]

    const {
        tables,
        loading,
        error,

        addTable,
        editTable,
        removeTable,
        changeTableStatus,
    } = useTable()

    const [search, setSearch] = useState('')
    const [activeStatus, setActiveStatus] =
        useState('ALL')

    const [isModalOpen, setIsModalOpen] =
        useState(false)

    const [editingTable, setEditingTable] =
        useState(null)

    // ------------------------------------------------------------
    // Filter tables
    // ------------------------------------------------------------
    const filteredTables = useMemo(() => {

        return tables.filter((table) => {

            const statusMatch =
                activeStatus === 'ALL' ||
                table.status === activeStatus

            const searchMatch =
            String(table.tableNumber ?? '')
                .toLowerCase()
                .includes(search.toLowerCase())

            return statusMatch && searchMatch
        })

    }, [tables, activeStatus, search])

    // ------------------------------------------------------------
    // Add
    // ------------------------------------------------------------
    const handleAdd = () => {
        setEditingTable(null)
        setIsModalOpen(true)
    }

    // ------------------------------------------------------------
    // Edit
    // ------------------------------------------------------------
    const handleEdit = (table) => {
        setEditingTable(table)
        setIsModalOpen(true)
    }

    // ------------------------------------------------------------
    // Save
    // ------------------------------------------------------------
    const handleSave = async (tableData) => {

        try {

            if (editingTable) {

                await editTable(
                    editingTable.id,
                    tableData
                )

            } else {

                await addTable(tableData)

            }

            setIsModalOpen(false)
            setEditingTable(null)

        } catch (err) {

            console.error(
                'Failed to save table:',
                err
            )
        }
    }

    // ------------------------------------------------------------
    // Delete
    // ------------------------------------------------------------
    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            'Are you sure you want to delete this table?'
        )

        if (!confirmed) return

        try {

            await removeTable(id)

        } catch (err) {

            console.error(
                'Failed to delete table:',
                err
            )
        }
    }

    // ------------------------------------------------------------
    // Status change
    // ------------------------------------------------------------
    const handleStatusChange = async (
        id,
        status
    ) => {

        try {

            await changeTableStatus(
                id,
                status
            )

        } catch (err) {

            console.error(
                'Failed to update table status:',
                err
            )
        }
    }

    // ------------------------------------------------------------
    // Loading
    // ------------------------------------------------------------
    if (loading) {

        return (
            <>

                <div className="flex min-h-[400px] items-center justify-center">

                    <p className="text-sm text-gray-500">
                        Loading tables...
                    </p>

                </div>

            </>
        )
    }

    // ------------------------------------------------------------
    // Error
    // ------------------------------------------------------------
    if (error) {

        return (
            <>

                <div className="rounded-xl border border-red-200 bg-red-50 p-6">

                    <p className="font-medium text-red-700">
                        Failed to load tables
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
                        Tables
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage restaurant tables and their current status.
                    </p>

                </div>

                <button
                    onClick={handleAdd}
                    className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
                >

                    <Plus size={18} />

                    Add Table

                </button>

            </div>


            {/* Stats */}

            <TableStats
                tables={tables}
            />


            {/* Filters */}

            <div className="mt-6">

                <TableFilters
                    search={search}
                    setSearch={setSearch}
                    statuses={tableStatuses}
                    activeStatus={activeStatus}
                    setActiveStatus={setActiveStatus}
                />

            </div>


            {/* Tables */}

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                {filteredTables.length > 0 ? (

                    filteredTables.map((table) => (

                        <TableCard
                            key={table.id}
                            table={table}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            onStatusChange={
                                handleStatusChange
                            }
                        />

                    ))

                ) : (

                    <div className="col-span-full rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">

                        <p className="font-medium text-gray-600">
                            No tables found
                        </p>

                        <p className="mt-1 text-sm text-gray-400">
                            Try another search or status filter.
                        </p>

                    </div>

                )}

            </div>


            {/* Modal */}

            <TableModal
                isOpen={isModalOpen}

                onClose={() => {
                    setIsModalOpen(false)
                    setEditingTable(null)
                }}

                onSave={handleSave}

                table={editingTable}
            />

        </>
    )
}

export default Table