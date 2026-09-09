import { useCallback, useEffect, useState } from 'react'

import {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  updateEmployeeStatus,
} from '../api/employeeApi'

/*
|--------------------------------------------------------------------------
| useEmployees
|--------------------------------------------------------------------------
|
| This hook manages:
|
| - Employee data
| - Loading state
| - Error state
| - Fetch employees
| - Create employee
| - Update employee
| - Delete employee
| - Change employee status
|
|--------------------------------------------------------------------------
*/

function useEmployees() {
  const [employees, setEmployees] = useState([])

  const [loading, setLoading] = useState(false)

  const [error, setError] = useState(null)

  /*
  |--------------------------------------------------------------------------
  | Fetch Employees
  |--------------------------------------------------------------------------
  */

  const fetchEmployees = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const data = await getEmployees()

      setEmployees(data)
    } catch (err) {
      console.error(
        'Failed to fetch employees:',
        err
      )

      setError(
        err.response?.data?.message ||
          'Failed to load employees.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  /*
  |--------------------------------------------------------------------------
  | Get Employee
  |--------------------------------------------------------------------------
  */

  const fetchEmployee = useCallback(
    async (id) => {
      try {
        setError(null)

        return await getEmployeeById(id)
      } catch (err) {
        console.error(
          'Failed to fetch employee:',
          err
        )

        setError(
          err.response?.data?.message ||
            'Failed to load employee.'
        )

        throw err
      }
    },
    []
  )

  /*
  |--------------------------------------------------------------------------
  | Create Employee
  |--------------------------------------------------------------------------
  */

  const addEmployee = useCallback(
    async (employeeData) => {
      try {
        setError(null)

        const newEmployee =
          await createEmployee(employeeData)

        setEmployees((current) => [
          ...current,
          newEmployee,
        ])

        return newEmployee
      } catch (err) {
        console.error(
          'Failed to create employee:',
          err
        )

        setError(
          err.response?.data?.message ||
            'Failed to create employee.'
        )

        throw err
      }
    },
    []
  )

  /*
  |--------------------------------------------------------------------------
  | Update Employee
  |--------------------------------------------------------------------------
  */

  const editEmployee = useCallback(
    async (id, employeeData) => {
      try {
        setError(null)

        const updatedEmployee =
          await updateEmployee(
            id,
            employeeData
          )

        setEmployees((current) =>
          current.map((employee) =>
            employee.id === id
              ? updatedEmployee
              : employee
          )
        )

        return updatedEmployee
      } catch (err) {
        console.error(
          'Failed to update employee:',
          err
        )

        setError(
          err.response?.data?.message ||
            'Failed to update employee.'
        )

        throw err
      }
    },
    []
  )

  /*
  |--------------------------------------------------------------------------
  | Delete Employee
  |--------------------------------------------------------------------------
  */

  const removeEmployee = useCallback(
    async (id) => {
      try {
        setError(null)

        await deleteEmployee(id)

        setEmployees((current) =>
          current.filter(
            (employee) =>
              employee.id !== id
          )
        )
      } catch (err) {
        console.error(
          'Failed to delete employee:',
          err
        )

        setError(
          err.response?.data?.message ||
            'Failed to delete employee.'
        )

        throw err
      }
    },
    []
  )

  /*
  |--------------------------------------------------------------------------
  | Change Employee Status
  |--------------------------------------------------------------------------
  */

  const changeEmployeeStatus =
    useCallback(
      async (id, status) => {
        try {
          setError(null)

          const updatedEmployee =
            await updateEmployeeStatus(
              id,
              status
            )

          setEmployees((current) =>
            current.map((employee) =>
              employee.id === id
                ? {
                    ...employee,
                    ...updatedEmployee,
                  }
                : employee
            )
          )

          return updatedEmployee
        } catch (err) {
          console.error(
            'Failed to update employee status:',
            err
          )

          setError(
            err.response?.data?.message ||
              'Failed to update employee status.'
          )

          throw err
        }
      },
      []
    )

  /*
  |--------------------------------------------------------------------------
  | Initial Fetch
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    fetchEmployees()
  }, [fetchEmployees])

  return {
    employees,

    loading,

    error,

    fetchEmployees,

    fetchEmployee,

    addEmployee,

    editEmployee,

    removeEmployee,

    changeEmployeeStatus,
  }
}

export default useEmployees