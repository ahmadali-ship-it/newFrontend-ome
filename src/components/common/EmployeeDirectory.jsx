import { useState, useMemo } from 'react'
import Pagination from './Pagination'
import FiltersToolBar from './FiltersToolBar'

export default function EmployeeDirectory({ data = [], loading, onEdit, onView, onRefresh }) {
  const [filters, setFilters] = useState({
    search: "",
    sortBy: "",
    sortOrder: "asc",
    department: "",
    designation: "",
  })

  const filteredAndSortedData = useMemo(() => {
    let result = [...data]

    // Search filter (name or email)
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      result = result.filter(
        (emp) =>
          emp.name?.toLowerCase().includes(searchLower) ||
          emp.email?.toLowerCase().includes(searchLower)
      )
    }

    // Department filter
    if (filters.department) {
      result = result.filter((emp) => emp.department === filters.department)
    }

    // Designation filter
    if (filters.designation) {
      result = result.filter((emp) => emp.designation === filters.designation)
    }

    // Sort
    if (filters.sortBy) {
      result.sort((a, b) => {
        let aVal = a[filters.sortBy]
        let bVal = b[filters.sortBy]

        // Handle joining date sorting
        if (filters.sortBy === "joiningDate") {
          aVal = aVal ? new Date(aVal).getTime() : 0
          bVal = bVal ? new Date(bVal).getTime() : 0
        } else {
          // String comparison for name and department
          aVal = aVal?.toString().toLowerCase() || ""
          bVal = bVal?.toString().toLowerCase() || ""
        }

        if (filters.sortOrder === "asc") {
          return aVal > bVal ? 1 : aVal < bVal ? -1 : 0
        } else {
          return aVal < bVal ? 1 : aVal > bVal ? -1 : 0
        }
      })
    }

    return result
  }, [data, filters])

  return (
    <>
      <FiltersToolBar onFilterChange={setFilters} />
      <Pagination
        data={filteredAndSortedData}
        loading={loading}
        onEdit={onEdit}
        onView={onView}
        onRefresh={onRefresh}
      />
    </>
  )
}
