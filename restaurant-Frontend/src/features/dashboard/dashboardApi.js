import apiClient from '../../api/axiosClient'

export const getDashboardOrders = async () => {
  const response = await apiClient.get('/orders')
  return Array.isArray(response.data) ? response.data : []
}

export const getDashboardTables = async () => {
  const response = await apiClient.get('/tables')
  return Array.isArray(response.data) ? response.data : []
}

export const getDashboardEmployees = async () => {
  const response = await apiClient.get('/employees')
  return Array.isArray(response.data) ? response.data : []
}

export const getDashboardMenuItems = async () => {
  const response = await apiClient.get('/menuitems')
  return Array.isArray(response.data) ? response.data : []
}
