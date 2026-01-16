import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import EmployeeTable from './Table'

const ITEMS_PER_PAGE = 10

export default function Pagination({ data = [], loading, onEdit, onView, onRefresh }) {
  const [currentPage, setCurrentPage] = useState(1)

  const totalPages = Math.ceil(data.length / ITEMS_PER_PAGE)
  
  // Ensure page is within valid range
  const validPage = useMemo(() => {
    if (data.length === 0) return 1
    if (currentPage > totalPages) return 1
    return currentPage
  }, [data.length, currentPage, totalPages])
  
  // Update page if it was out of bounds (only happens once after data change)
  if (validPage !== currentPage) {
    // Use setTimeout to avoid state update during render
    setTimeout(() => setCurrentPage(validPage), 0)
  }
  const startIndex = (validPage - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE

  const paginatedData = useMemo(() => {
    return data.slice(startIndex, endIndex)
  }, [data, startIndex, endIndex])

  return (
    <>
      <EmployeeTable
        data={paginatedData}
        loading={loading}
        onEdit={onEdit}
        onView={onView}
        onRefresh={onRefresh}
      />

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 px-2">
          <p className="text-sm text-gray-500">
            Showing {startIndex + 1}-{Math.min(endIndex, data.length)} of {data.length}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={validPage === 1}
            >
              Previous
            </Button>
            <span className="text-sm text-gray-600">
              Page {validPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={validPage === totalPages}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
