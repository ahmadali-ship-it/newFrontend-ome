import { useState } from 'react'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Search, ArrowUpDown } from 'lucide-react'

const DEPARTMENTS = ["HR", "ENGINEERING", "SALES", "MARKETING", "FINANCE"]
const DESIGNATIONS = ["INTERN", "JUNIOR", "SENIOR", "LEAD", "MANAGER"]

export default function FiltersToolBar({ onFilterChange }) {
  const [search, setSearch] = useState("")
  const [sortBy, setSortBy] = useState("")
  const [sortOrder, setSortOrder] = useState("asc")
  const [department, setDepartment] = useState("")
  const [designation, setDesignation] = useState("")

  const handleSearchChange = (value) => {
    setSearch(value)
    onFilterChange({
      search: value,
      sortBy,
      sortOrder,
      department,
      designation,
    })
  }

  const handleSortChange = (field) => {
    const newSortBy = sortBy === field && sortOrder === "asc" ? field : field
    const newSortOrder = sortBy === field && sortOrder === "asc" ? "desc" : "asc"
    setSortBy(newSortBy)
    setSortOrder(newSortOrder)
    onFilterChange({
      search,
      sortBy: newSortBy,
      sortOrder: newSortOrder,
      department,
      designation,
    })
  }

  const handleDepartmentChange = (value) => {
    setDepartment(value)
    onFilterChange({
      search,
      sortBy,
      sortOrder,
      department: value,
      designation,
    })
  }

  const handleDesignationChange = (value) => {
    setDesignation(value)
    onFilterChange({
      search,
      sortBy,
      sortOrder,
      department,
      designation: value,
    })
  }

  return (
    <div className="flex flex-wrap items-center gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px]">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Sort */}
      <div className="flex items-center gap-2">
        <Select value={sortBy || undefined} onValueChange={handleSortChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="department">Department</SelectItem>
            <SelectItem value="joiningDate">Joining Date</SelectItem>
          </SelectContent>
        </Select>
        {sortBy && (
          <button
            onClick={() => {
              const newOrder = sortOrder === "asc" ? "desc" : "asc"
              setSortOrder(newOrder)
              onFilterChange({
                search,
                sortBy,
                sortOrder: newOrder,
                department,
                designation,
              })
            }}
            className="p-2 hover:bg-gray-200 rounded"
            title={sortOrder === "asc" ? "Ascending" : "Descending"}
          >
            <ArrowUpDown className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Department Filter */}
      <Select value={department || undefined} onValueChange={handleDepartmentChange}>
        <SelectTrigger className="w-[150px]">
          <SelectValue placeholder="Department" />
        </SelectTrigger>
        <SelectContent>
          {DEPARTMENTS.map((dept) => (
            <SelectItem key={dept} value={dept}>{dept}</SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Designation Filter */}
      <Select value={designation || undefined} onValueChange={handleDesignationChange}>
        <SelectTrigger className="w-[150px]">
          <SelectValue placeholder="Designation" />
        </SelectTrigger>
        <SelectContent>
          {DESIGNATIONS.map((desig) => (
            <SelectItem key={desig} value={desig}>{desig}</SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
