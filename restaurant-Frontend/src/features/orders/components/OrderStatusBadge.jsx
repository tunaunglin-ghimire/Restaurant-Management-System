const statusStyles = {
  Pending: 'bg-yellow-50 text-yellow-700 ring-yellow-600/20',
  Preparing: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  Ready: 'bg-purple-50 text-purple-700 ring-purple-600/20',
  Completed: 'bg-green-50 text-green-700 ring-green-600/20',
  Cancelled: 'bg-red-50 text-red-700 ring-red-600/20',
}

function OrderStatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
        statusStyles[status] || 'bg-gray-50 text-gray-600 ring-gray-500/20'
      }`}
    >
      <span
        className={`mr-1.5 h-1.5 w-1.5 rounded-full ${
          status === 'Pending'
            ? 'bg-yellow-500'
            : status === 'Preparing'
              ? 'bg-blue-500'
              : status === 'Ready'
                ? 'bg-purple-500'
                : status === 'Completed'
                  ? 'bg-green-500'
                  : 'bg-red-500'
        }`}
      />

      {status}
    </span>
  )
}

export default OrderStatusBadge