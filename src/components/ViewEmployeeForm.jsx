import { useState, useEffect } from "react"
import axios from "axios"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

const api = axios.create({
  baseURL: "http://localhost:3000",
})

export default function ViewEmployeeForm({ employeeId, onCancel }) {
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (employeeId) {
      fetchEmployee()
    }
  }, [employeeId])

  const fetchEmployee = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem("token")
      const res = await api.get(`/admin/employee/${employeeId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      setEmployee(res.data.data)
    } catch (error) {
      console.error("Failed to fetch employee", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="rounded-lg border bg-white p-8">
        <p className="text-sm text-gray-500">Loading employee details...</p>
      </div>
    )
  }

  if (!employee) {
    return null
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onCancel}
          className="h-9 w-9"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-2xl font-bold">Employee Details</h1>
      </div>

      <div className="rounded-lg border bg-white p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <DetailItem label="Name" value={employee.name} />
          <DetailItem label="Email" value={employee.email} />
          <DetailItem label="Employee ID" value={employee.employeeId} />
          <DetailItem label="Department" value={employee.department} />
          <DetailItem label="Designation" value={employee.designation} />
          <DetailItem label="Status" value={employee.status} />
          <DetailItem label="Salary" value={employee.salary != null ? `₹ ${employee.salary}` : "-"} />
          <DetailItem
            label="Joining Date"
            value={employee.joiningDate ? employee.joiningDate.split("T")[0] : "-"}
          />
          <DetailItem
            label="Date of Birth"
            value={employee.dateOfBirth ? employee.dateOfBirth.split("T")[0] : "-"}
          />
          <DetailItem label="Phone Number" value={employee.phoneNumber || "-"} />
        </div>
      </div>
    </div>
  )
}

function DetailItem({ label, value }) {
  return (
    <div className="space-y-1">
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
        {label}
      </p>
      <p className="text-sm font-medium text-foreground break-words">
        {value}
      </p>
    </div>
  )
}

