import apiClient from '../../../api/axiosClient'

export const getReportSummary = async (
  startDate,
  endDate
) => {
  const response = await apiClient.get(
    '/reports/summary',
    {
      params: {
        startDate,
        endDate,
      },
    }
  )

  return response.data
}

export const getRevenueReport = async (
  startDate,
  endDate
) => {
  const response = await apiClient.get(
    '/reports/revenue',
    {
      params: {
        startDate,
        endDate,
      },
    }
  )

  return response.data
}

export const getTopSellingItems = async (
  startDate,
  endDate
) => {
  const response = await apiClient.get(
    '/reports/top-items',
    {
      params: {
        startDate,
        endDate,
      },
    }
  )

  return response.data
}

export const getCategorySales = async (
  startDate,
  endDate
) => {
  const response = await apiClient.get(
    '/reports/category-sales',
    {
      params: {
        startDate,
        endDate,
      },
    }
  )

  return response.data
}

export const getRecentOrders = async () => {
  const response = await apiClient.get(
    '/reports/recent-orders'
  )

  return response.data
}
