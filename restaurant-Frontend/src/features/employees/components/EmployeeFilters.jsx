import { Search } from 'lucide-react'

function EmployeeFilters({
  search,
  setSearch,
  roles,
  statuses,
  activeRole,
  setActiveRole,
  activeStatus,
  setActiveStatus,
}) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">

      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search employee by name, email or phone..."
          className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Filters */}
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">

        <select
          value={activeRole}
          onChange={(e) =>
            setActiveRole(e.target.value)
          }
          className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-500"
        >
          {roles.map((role) => (
            <option key={role} value={role}>
              {role === 'All'
                ? 'All Roles'
                : role}
            </option>
          ))}
        </select>

        <select
          value={activeStatus}
          onChange={(e) =>
            setActiveStatus(e.target.value)
          }
          className="rounded-lg border border-gray-200 px-3 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-500"
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status === 'All'
                ? 'All Statuses'
                : status}
            </option>
          ))}
        </select>

      </div>
    </div>
  )
}

export default EmployeeFilters