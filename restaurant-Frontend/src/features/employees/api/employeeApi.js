import apiClient from '../../../api/axiosClient'


export const getEmployees = async () => {
  const response = await apiClient.get('/employees')

  return response.data
}

export const getEmployeeById = async (id) => {
  const response = await apiClient.get(
    `/employees/${id}`
  )

  return response.data
}


export const createEmployee = async (
  employeeData
) => {
  const response = await apiClient.post(
    '/employees',
    employeeData
  )

  return response.data
}



export const updateEmployee = async (
  id,
  employeeData
) => {
  const response = await apiClient.put(
    `/employees/${id}`,
    employeeData
  )

  return response.data
}



export const deleteEmployee = async (id) => {
  const response = await apiClient.delete(
    `/employees/${id}`
  )

  return response.data
}

export const updateEmployeeStatus = async (
    id,
    enabled
) => {
    const response = await apiClient.patch(
        `/employees/${id}/status`,
        {
            enabled,
        }
    )

    return response.data
}