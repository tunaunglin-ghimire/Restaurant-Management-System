
// features/reports/hooks/useReports.js

import {
  useCallback,
  useEffect,
  useState,
} from 'react'

import {
  getReportSummary,
  getRevenueReport,
  getTopSellingItems,
  getCategorySales,
  getRecentOrders,
} from '../api/reportApi'

function formatDate(date) {
  return date.toISOString().split('T')[0]
}

function getDateRange(period) {
  const now = new Date()

  // DAILY
  if (period === 'daily') {
    const today = formatDate(now)

    return {
      startDate: today,
      endDate: today,
    }
  }

  // WEEKLY
  if (period === 'weekly') {
    const day = now.getDay()

    // Monday = 0
    const diff = day === 0 ? 6 : day - 1

    const start = new Date(now)
    start.setDate(now.getDate() - diff)

    const end = new Date(start)
    end.setDate(start.getDate() + 6)

    return {
      startDate: formatDate(start),
      endDate: formatDate(end),
    }
  }

  // MONTHLY
  if (period === 'monthly') {
    const start = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    )

    const end = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0
    )

    return {
      startDate: formatDate(start),
      endDate: formatDate(end),
    }
  }

  return {
    startDate: null,
    endDate: null,
  }
}

function useReports(initialPeriod = 'daily') {
  const [summary, setSummary] = useState(null)

  const [revenue, setRevenue] = useState([])

  const [topSellingItems, setTopSellingItems] =
    useState([])

  const [categorySales, setCategorySales] =
    useState([])

  const [recentOrders, setRecentOrders] =
    useState([])

  const [period, setPeriod] =
    useState(initialPeriod)

  const [dateRange, setDateRange] = useState(
    () => getDateRange(initialPeriod)
  )

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState(null)

  // ------------------------------------------------------------
  // FETCH REPORTS
  // ------------------------------------------------------------

  const fetchReports = useCallback(
    async (range = dateRange) => {
      try {
        setLoading(true)
        setError(null)

        const [
          summaryData,
          revenueData,
          topItemsData,
          categoryData,
          ordersData,
        ] = await Promise.all([
          getReportSummary(
            range.startDate,
            range.endDate
          ),

          getRevenueReport(
            range.startDate,
            range.endDate
          ),

          getTopSellingItems(
            range.startDate,
            range.endDate
          ),

          getCategorySales(
            range.startDate,
            range.endDate
          ),

          getRecentOrders(),
        ])

        setSummary(summaryData)
        setRevenue(revenueData)
        setTopSellingItems(topItemsData)
        setCategorySales(categoryData)
        setRecentOrders(ordersData)

      } catch (error) {
        console.error(
          'Failed to fetch reports:',
          error
        )

        setError(
          error.response?.data?.message ||
          error.message ||
          'Failed to load reports'
        )
      } finally {
        setLoading(false)
      }
    },
    [dateRange]
  )

  // ------------------------------------------------------------
  // CHANGE PERIOD
  // ------------------------------------------------------------

  const changePeriod = useCallback(
    (newPeriod) => {
      const newRange =
        getDateRange(newPeriod)

      setPeriod(newPeriod)
      setDateRange(newRange)

      fetchReports(newRange)
    },
    [fetchReports]
  )

  // ------------------------------------------------------------
  // INITIAL LOAD
  // ------------------------------------------------------------

  useEffect(() => {
    fetchReports()
  }, [])

  return {
    summary,
    revenue,
    topSellingItems,
    categorySales,
    recentOrders,

    period,
    startDate: dateRange.startDate,
    endDate: dateRange.endDate,

    loading,
    error,

    fetchReports,
    changePeriod,
  }
}

export default useReports

