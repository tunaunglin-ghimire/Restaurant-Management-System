import apiClient from '../../../api/axiosClient'

export const getMenuItems = async () => {
    const response = await apiClient.get('/menuitems')
    return response.data
}

export const getMenuItem = async (id) => {
    const response = await apiClient.get(`/menuitems/${id}`)
    return response.data
}

export const createMenuItem = async (formData) => {
    const response = await apiClient.post(
        '/menuitems',
        formData,
        {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        }
    )

    return response.data
}

export const updateMenuItem = async (id, formData) => {
    const response = await apiClient.put(
        `/menuitems/${id}`,
        formData,
        {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        }
    )

    return response.data
}

export const deleteMenuItem = async (id) => {
    const response = await apiClient.delete(
        `/menuitems/${id}`
    )

    return response.data
}

export const updateMenuAvailability = async (
    id,
    available
) => {
    const response = await apiClient.patch(
        `/menuitems/${id}/availability`,
        {
            available,
        }
    )

    return response.data
}

