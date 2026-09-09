import { X } from 'lucide-react'
import { useEffect, useState } from 'react'

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  role: 'WAITER',
  salary: '',
  username: '',
  password: '',
  enabled: true,
}

function EmployeeModal({
  isOpen,
  onClose,
  onSave,
  employee,
}) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (employee) {
      setForm({
        name: employee.name || '',
        email: employee.email || '',
        phone: employee.phone || '',
        role: employee.role || 'WAITER',
        salary: employee.salary || '',
        username: employee.username || '',
        password: '',
        enabled: employee.enabled ?? true,
      })
    } else {
      setForm(emptyForm)
    }
  }, [employee, isOpen])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target

    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.role ||
      !form.salary
    ) {
      return
    }

    // Username/password are only required when creating
    // a new employee account.
    if (
      !employee &&
      (!form.username.trim() || !form.password.trim())
    ) {
      return
    }

    onSave({
      ...form,
      salary: Number(form.salary),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
      <div className="my-8 w-full max-w-2xl rounded-xl bg-white shadow-xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <div>
            <h2 className="font-semibold text-gray-900">
              {employee
                ? 'Edit Employee'
                : 'Add Employee'}
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              {employee
                ? 'Update employee information.'
                : 'Create employee and login account.'}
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
          className="space-y-5 p-5"
        >

          {/* Employee Information */}
          <div>
            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              Employee Information
            </h3>

            <div className="space-y-4">

              {/* Name */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Full Name
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="e.g. Aung Aung"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Email + Phone */}
              <div className="grid gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Email
                  </label>

                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="employee@example.com"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Phone
                  </label>

                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="09 123 456 789"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>

              </div>

              {/* Role + Salary */}
              <div className="grid gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Role
                  </label>

                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option value="WAITER">
                      Waiter
                    </option>

                    <option value="KITCHEN">
                      Kitchen
                    </option>

                    <option value="ADMIN">
                      Admin
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Monthly Salary
                  </label>

                  <input
                    name="salary"
                    type="number"
                    min="0"
                    value={form.salary}
                    onChange={handleChange}
                    placeholder="400000"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>

              </div>

            </div>
          </div>

          {/* Login Account */}
          <div className="border-t border-gray-100 pt-5">

            <h3 className="mb-3 text-sm font-semibold text-gray-900">
              Login Account
            </h3>

            <div className="space-y-4">

              {/* Username */}
              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Username
                </label>

                <input
                  name="username"
                  value={form.username}
                  onChange={handleChange}
                  disabled={!!employee}
                  placeholder="e.g. aung"
                  className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none disabled:bg-gray-100 focus:border-blue-500"
                />

                {employee && (
                  <p className="mt-1 text-xs text-gray-400">
                    Username cannot be changed here.
                  </p>
                )}
              </div>

              {/* Password */}
              {!employee && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Password
                  </label>

                  <input
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter password"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  />
                </div>
              )}

              {/* Enabled */}
              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  name="enabled"
                  checked={form.enabled}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-gray-300"
                />

                <span className="text-sm text-gray-700">
                  Login account enabled
                </span>
              </label>

            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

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
              {employee
                ? 'Save Changes'
                : 'Create Employee'}
            </button>

          </div>

        </form>
      </div>
    </div>
  )
}

export default EmployeeModal