import {
  Mail,
  Phone,
  Pencil,
  Trash2,
  Power,
  User
} from 'lucide-react'

function EmployeeTable({
  employees,
  onEdit,
  onDelete,
  onToggleStatus,
}) {
  if (employees.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-white py-16 text-center">
        <p className="font-medium text-gray-600">
          No employees found
        </p>

        <p className="mt-1 text-sm text-gray-400">
          Try changing your search or filters.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">

      <div className="overflow-x-auto">

        <table className="w-full min-w-[900px]">

          <thead className="border-b border-gray-100 bg-gray-50">
            <tr>
              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                Employee
              </th>

              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                Contact
              </th>

              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                Role
              </th>

              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                Salary
              </th>

              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                Join Date
              </th>

              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-gray-500">
                Status
              </th>

              <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">

            {employees.map((employee) => (
              <tr
                key={employee.id}
                className="transition hover:bg-gray-50"
              >

                {/* Employee */}
                <td className="px-5 py-4">

                  <div className="flex items-center gap-3">

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-600">
              <User size={19} />
            </div>

                    <div>
                      <p className="font-medium text-gray-900">
                        {employee.name}
                      </p>

                      <p className="text-xs text-gray-400">
                        ID: EMP-{String(employee.id).padStart(4, '0')}
                      </p>
                    </div>

                  </div>

                </td>

                {/* Contact */}
                <td className="px-5 py-4">

                  <div className="space-y-1">

                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Mail size={13} />
                      {employee.email}
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Phone size={13} />
                      {employee.phone}
                    </div>

                  </div>

                </td>

                {/* Role */}
                <td className="px-5 py-4">

                  <span className="rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs font-medium text-gray-700">
                    {employee.role}
                  </span>

                </td>

                {/* Salary */}
                <td className="px-5 py-4">

                  <p className="font-medium text-gray-900">
                    {employee.salary.toLocaleString()} MMK
                  </p>

                </td>

                {/* Join Date */}
                <td className="px-5 py-4 text-sm text-gray-500">
                  {employee.createdAt}
                </td>

                {/* Status */}
                <td className="px-5 py-4">

                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                      employee.enabled
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-500'
                    }`}
                  >
                    {employee.enabled ? 'Active' : 'Inactive'}
                  </span>

                </td>

                {/* Actions */}
                <td className="px-5 py-4">

                  <div className="flex justify-end gap-1">

                    <button
                      onClick={() =>
                        onEdit(employee)
                      }
                      title="Edit"
                      className="rounded-lg p-2 text-gray-400 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() =>
                        onToggleStatus(employee)
                      }
                      title={
                      employee.enabled ? 'Active' : 'Inactive'
                      }
                      className="rounded-lg p-2 text-gray-400 hover:bg-yellow-50 hover:text-yellow-600"
                    >
                      <Power size={16} />
                    </button>

                    <button
                      onClick={() =>
                        onDelete(employee.id)
                      }
                      title="Delete"
                      className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={16} />
                    </button>

                  </div>

                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>
    </div>
  )
}

export default EmployeeTable