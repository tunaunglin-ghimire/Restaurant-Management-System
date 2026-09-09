import { X } from 'lucide-react'
import { useEffect, useState } from 'react'

const emptyForm = {
    tableNumber: '',
    capacity: 2,
    status: 'AVAILABLE',
}

function TableModal({
    isOpen,
    onClose,
    onSave,
    table,
}) {
    const [form, setForm] = useState(emptyForm)

    useEffect(() => {
        if (table) {
            setForm({
                tableNumber: table.tableNumber ?? '',
                capacity: table.capacity ?? 2,
                status: table.status ?? 'AVAILABLE',
            })
        } else {
            setForm(emptyForm)
        }
    }, [table, isOpen])

    if (!isOpen) return null

    const handleChange = (e) => {
        const { name, value } = e.target

        setForm((current) => ({
            ...current,
            [name]:
                name === 'capacity'
                    ? Number(value)
                    : value,
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!form.tableNumber.trim()) {
            return
        }

        if (form.capacity < 1) {
            return
        }

        onSave(form)
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

            <div className="w-full max-w-md rounded-xl bg-white shadow-xl">

                {/* Header */}

                <div className="flex items-center justify-between border-b border-gray-100 p-5">

                    <div>

                        <h2 className="font-semibold text-gray-900">
                            {table
                                ? 'Edit Table'
                                : 'Add Table'}
                        </h2>

                        <p className="mt-1 text-xs text-gray-500">
                            Configure your restaurant table.
                        </p>

                    </div>

                    <button
                        type="button"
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

                    {/* Table Number */}

                    <div>

                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Table Number
                        </label>

                        <input
                            name="tableNumber"
                            type="number"
                            min="1"
                            value={form.tableNumber}
                            onChange={handleChange}
                            placeholder="e.g. 9"
                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />

                    </div>


                    {/* Capacity */}

                    <div>

                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Number of Seats
                        </label>

                        <input
                            name="capacity"
                            type="number"
                            min="1"
                            max="20"
                            value={form.capacity}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                        />

                    </div>


                    {/* Status */}

                    <div>

                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            Status
                        </label>

                        <select
                            name="status"
                            value={form.status}
                            onChange={handleChange}
                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                        >

                            <option value="AVAILABLE">
                                Available
                            </option>

                            <option value="OCCUPIED">
                                Occupied
                            </option>

                            <option value="RESERVED">
                                Reserved
                            </option>

                        </select>

                    </div>


                    {/* Actions */}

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
                            {table
                                ? 'Save Changes'
                                : 'Add Table'}
                        </button>

                    </div>

                </form>

            </div>

        </div>
    )
}

export default TableModal