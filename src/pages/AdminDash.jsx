import { useEffect, useState } from "react"
import axios from "axios"

import Card from "@/components/Card"
import { ICONS } from "@/constants/icons"
import EmployeeTable from "../components/common/Table"
import EditEmployeeForm from "../components/EditEmployeeForm"
import ViewEmployeeForm from "../components/ViewEmployeeForm"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"

const api = axios.create({
  baseURL: "http://localhost:3000",
})

export default function AdminDash() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    totalEmployees: 0,
    totalDepartments: 0,
    newJoinsLast30Days: 0,
    totalActiveEmployees: 0,
  })

  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [editingEmployeeId, setEditingEmployeeId] = useState(null)
  const [viewingEmployeeId, setViewingEmployeeId] = useState(null)

  useEffect(() => {
    refreshData()
  }, [])

  const refreshData = async () => {
      setLoading(true)
      try {
        const token = localStorage.getItem("token")
        const res = await api.get("/admin/dash", {
        headers: { Authorization: `Bearer ${token}` },
        })
        const { stats, users } = res.data.data
        setStats({
          totalEmployees: stats.totalEmployees,
          totalDepartments: stats.totalDepartments,
          newJoinsLast30Days: stats.newJoinsLast30Days,
          totalActiveEmployees: stats.totalActiveEmployees,
        })
        setUsers(users)
    } catch {
      // Error handling can be added here if needed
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
            refreshData()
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
      {/* Stats cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          title="Total Employees"
          count={stats.totalEmployees}
          icon={ICONS.totalEmployees}
        />

        <Card
          iconBg="bg-green-100"
          iconColor="text-green-600"
          title="Departments"
          count={stats.totalDepartments}
          icon={ICONS.departments}
        />

        <Card
          iconBg="bg-yellow-100"
          iconColor="text-yellow-600"
          title="New Joins"
          count={stats.newJoinsLast30Days}
          icon={ICONS.newJoins}
        />

        <Card
          iconBg="bg-emerald-100"
          iconColor="text-emerald-600"
          title="Active Employees"
          count={stats.totalActiveEmployees}
          icon={ICONS.activeEmployees}
        />
      </div>

      {/* Action bar */}
      <div className="flex justify-end">
        <Button 
        onClick={() => navigate("/admin/add-employee")}
        className="bg-blue-500 text-white hover:bg-blue-600">
          Add Employee
        </Button>
      </div>

      {/* Table - Show only first 5 records */}
      <div className="rounded-lg border bg-white p-4">
        <EmployeeTable 
          data={users.slice(0, 5)} 
          loading={loading} 
          onEdit={(id) => setEditingEmployeeId(id)}
          onView={(id) => setViewingEmployeeId(id)}
          onRefresh={refreshData}
        />
      </div>
    </div>
  )
}
