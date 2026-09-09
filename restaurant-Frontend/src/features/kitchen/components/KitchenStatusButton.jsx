const statusActions = {
  PENDING: {
    next: 'PREPARING',
    label: 'Start Preparing',
  },

  PREPARING: {
    next: 'READY',
    label: 'Mark Ready',
  },

  READY: {
    next: 'COMPLETED',
    label: 'Complete',
  },

  COMPLETED: null,

  CANCELLED: null,
}


function KitchenStatusButton({
  status,
  onChangeStatus,
  loading = false,
}) {

  const action =
    statusActions[status]


  if (!action) {
    return null
  }


  return (
    <button
      type="button"
      disabled={loading}
      onClick={() =>
        onChangeStatus(action.next)
      }
      className="
        w-full
        rounded-xl
        bg-black
        px-4
        py-3
        text-sm
        font-semibold
        text-white
        transition
        hover:bg-gray-800
        disabled:cursor-not-allowed
        disabled:opacity-50
      "
    >

      {loading
        ? 'Updating...'
        : action.label}

    </button>
  )
}


export default KitchenStatusButton