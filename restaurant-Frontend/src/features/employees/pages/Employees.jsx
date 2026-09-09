import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'

import EmployeeStats from '../components/EmployeeStats'
import EmployeeTable from '../components/EmployeeTable'
import EmployeeModal from '../components/EmployeeModal'
import useEmployees from '../hooks/useEmployee'

function Employees() {
  const {
    employees,
    loading,
    error,
    addEmployee,
    editEmployee,
    removeEmployee,
    changeEmployeeStatus,
  } = useEmployees()

  const [search, setSearch] = useState('')
  const [activeRole, setActiveRole] = useState('All')
  const [activeStatus, setActiveStatus] = useState('All')

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingEmployee, setEditingEmployee] = useState(null)

  /*
   * ---------------------------------------------------------
   * Filter employees
   * ---------------------------------------------------------
   */
  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const searchValue = search.toLowerCase().trim()

      const searchMatch =
        employee.name
          ?.toLowerCase()
          .includes(searchValue) ||
        employee.email
          ?.toLowerCase()
          .includes(searchValue) ||
        employee.phone
          ?.toLowerCase()
          .includes(searchValue) ||
        employee.username
          ?.toLowerCase()
          .includes(searchValue)

      const roleMatch =
        activeRole === 'All' ||
        employee.role === activeRole

      const statusMatch =
        activeStatus === 'All' ||
        (activeStatus === 'Active' && employee.enabled === true) ||
        (activeStatus === 'Inactive' && employee.enabled === false)

      return (
        searchMatch &&
        roleMatch &&
        statusMatch
      )
    })
  }, [
    employees,
    search,
    activeRole,
    activeStatus,
  ])

  /*
   * ---------------------------------------------------------
   * Add employee
   * ---------------------------------------------------------
   */
  const handleAdd = () => {
    setEditingEmployee(null)
    setIsModalOpen(true)
  }

  /*
   * ---------------------------------------------------------
   * Edit employee
   * ---------------------------------------------------------
   */
  const handleEdit = (employee) => {
    setEditingEmployee(employee)
    setIsModalOpen(true)
  }

  /*
   * ---------------------------------------------------------
   * Save employee
   * ---------------------------------------------------------
   */
  const handleSave = async (employeeData) => {
    try {
      if (editingEmployee) {
        await editEmployee(
          editingEmployee.id,
          employeeData
        )
      } else {
        await addEmployee(employeeData)
      }

      setIsModalOpen(false)
      setEditingEmployee(null)

    } catch (error) {
      console.error(
        'Failed to save employee:',
        error
      )
    }
  }

  /*
   * ---------------------------------------------------------
   * Delete employee
   * ---------------------------------------------------------
   */
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this employee?'
    )

    if (!confirmed) return

    try {
      await removeEmployee(id)
    } catch (error) {
      console.error(
        'Failed to delete employee:',
        error
      )
    }
  }

  /*
   * ---------------------------------------------------------
   * Toggle account status
   * ---------------------------------------------------------
   */
  const handleToggleStatus = async (employee) => {
    try {
      await changeEmployeeStatus(
        employee.id,
        !employee.enabled
      )
    } catch (error) {
      console.error(
        'Failed to update employee status:',
        error
      )
    }
  }

  /*
   * ---------------------------------------------------------
   * Close modal
   * ---------------------------------------------------------
   */
  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingEmployee(null)
  }

  return (
    <>
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Employees
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage restaurant employees, roles and
            account status.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700"
        >
          <Plus size={18} />
          Add Employee
        </button>

      </div>

      {/* Loading */}
      {loading && (
        <div className="mb-6 rounded-lg bg-white p-6 text-center">
          <p className="text-sm text-gray-500">
            Loading employees...
          </p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mb-6 rounded-lg bg-red-50 p-4">
          <p className="text-sm font-medium text-red-700">
            {error}
          </p>
        </div>
      )}

      {/* Statistics */}
      <EmployeeStats
        employees={employees}
      />

      {/* Filters */}
      <div className="mt-6 rounded-xl bg-white p-4">
        <div className="grid gap-4 md:grid-cols-3">

          {/* Search */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              Search
            </label>

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Name, email, phone or username..."
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Role */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              Role
            </label>

            <select
              value={activeRole}
              onChange={(e) =>
                setActiveRole(e.target.value)
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">
                All Roles
              </option>

              <option value="ADMIN">
                Admin
              </option>

              <option value="KITCHEN">
                Kitchen
              </option>

              <option value="WAITER">
                Waiter
              </option>
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-gray-600">
              Status
            </label>

            <select
              value={activeStatus}
              onChange={(e) =>
                setActiveStatus(e.target.value)
              }
              className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">
                All Status
              </option>

              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>
            </select>
          </div>

        </div>

        {/* Clear filters */}
        {(search ||
          activeRole !== 'All' ||
          activeStatus !== 'All') && (
          <button
            type="button"
            onClick={() => {
              setSearch('')
              setActiveRole('All')
              setActiveStatus('All')
            }}
            className="mt-3 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Employee Table */}
      <div className="mt-6">
        <EmployeeTable
          employees={filteredEmployees}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />
      </div>

      {/* Result count */}
      <div className="mt-4 text-sm text-gray-500">
        Showing{' '}
        <span className="font-medium text-gray-700">
          {filteredEmployees.length}
        </span>{' '}
        of{' '}
        <span className="font-medium text-gray-700">
          {employees.length}
        </span>{' '}
        employees
      </div>

      {/* Employee Modal */}
      <EmployeeModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        employee={editingEmployee}
      />
    </>
  )
}

export default Employees