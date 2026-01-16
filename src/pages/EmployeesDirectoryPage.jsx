import { useEffect, useState } from "react"
import axios from "axios"
import EmployeeDirectory from "../components/common/EmployeeDirectory"
import EditEmployeeForm from "../components/EditEmployeeForm"
import ViewEmployeeForm from "../components/ViewEmployeeForm"

const api = axios.create({
  baseURL: "http://localhost:3000",
})

export default function EmployeesDirectoryPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [editingEmployeeId, setEditingEmployeeId] = useState(null)
  const [viewingEmployeeId, setViewingEmployeeId] = useState(null)

  useEffect(() => {
    fetchEmployees()
  }, [])

  const fetchEmployees = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem("token")
      const res = await api.get("/admin/dash", {
        headers: { Authorization: `Bearer ${token}` },
      })
      setUsers(res.data.data.users)
    } catch (error) {
      console.error("Failed to fetch employees", error)
    } finally {
      setLoading(false)
    }
  }

  if (editingEmployeeId) {
    return (
      <div className="space-y-8">
        <EditEmployeeForm
          employeeId={editingEmployeeId}
          onCancel={() => setEditingEmployeeId(null)}
          onSuccess={() => {
            fetchEmployees()
            setEditingEmployeeId(null)
          }}
        />
      </div>
    )
  }

  if (viewingEmployeeId) {
    return (
      <div className="space-y-8">
        <ViewEmployeeForm
          employeeId={viewingEmployeeId}
          onCancel={() => setViewingEmployeeId(null)}
        />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold mb-6">Employees Directory</h1>
      </div>
      <div className="rounded-lg border bg-white p-4">
        <EmployeeDirectory
          data={users}
          loading={loading}
          onEdit={(id) => setEditingEmployeeId(id)}
          onView={(id) => setViewingEmployeeId(id)}
          onRefresh={fetchEmployees}
        />
      </div>
    </div>
  )
}
