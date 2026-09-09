import apiClient from '../../../api/axiosClient'

export const getTables = async () => {
  const response = await apiClient.get('/tables')

  return response.data
}


export const getTable = async (id) => {
  const response = await apiClient.get(
    `/tables/${id}`
  )

  return response.data
}


export const createTable = async (tableData) => {
  const response = await apiClient.post(
    '/tables',
    tableData
  )

  return response.data
}


export const updateTable = async (
  id,
  tableData
) => {
  const response = await apiClient.put(
    `/tables/${id}`,
    tableData
  )

  return response.data
}

export const deleteTable = async (id) => {
  const response = await apiClient.delete(
    `/tables/${id}`
  )

  return response.data
}


export const updateTableStatus = async (
  id,
  status
) => {
  const response = await apiClient.patch(
    `/tables/${id}/status`,
    {
      status,
    }
  )

  return response.data
}