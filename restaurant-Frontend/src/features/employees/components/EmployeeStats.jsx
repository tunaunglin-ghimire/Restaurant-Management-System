import {
  Users,
  UserCheck,
  UserX,
  BriefcaseBusiness,
} from 'lucide-react'

function EmployeeStats({ employees }) {
  const total = employees.length

  const active = employees.filter(
    (employee) => employee.enabled === true
  ).length

  const inactive = employees.filter(
    (employee) => employee.enabled === false
  ).length


  const stats = [
    {
      label: 'Total Employees',
      value: total,
      icon: Users,
    },
    {
      label: 'Active',
      value: active,
      icon: UserCheck,
    },
    {
      label: 'Inactive',
      value: inactive,
      icon: UserX,
    },
    {
      label: 'Admin',
      value: 1,
      icon: BriefcaseBusiness,
    },
  ]

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon

        return (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  {stat.label}
                </p>

                <p className="mt-2 text-2xl font-bold text-gray-900">
                  {stat.value}
                </p>
              </div>

              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                <Icon size={20} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default EmployeeStats