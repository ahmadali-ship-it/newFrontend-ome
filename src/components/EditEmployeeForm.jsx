import { useState, useEffect } from "react"
import axios from "axios"
import EmployeeDetailsForm from "./E-DetailsEdit"
import PasswordResetForm from "./ResetPassword"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

const api = axios.create({
  baseURL: "http://localhost:3000",
})

export default function EditEmployeeForm({ employeeId, onCancel, onSuccess }) {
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

  const handleDetailsSave = async (data) => {
    try {
      const token = localStorage.getItem("token")
      await api.put(
        `/admin/employee/${employeeId}`,
        data,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      fetchEmployee()
      if (onSuccess) onSuccess()
    } catch (error) {
      console.error("Failed to update employee", error)
      throw error
    }
  }

  const handlePasswordReset = async (data) => {
    try {
      const token = localStorage.getItem("token")
      const response = await api.put(
        `/admin/employee/${employeeId}/password`,
        { newPassword: data.newPassword },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      )
      if (onSuccess) onSuccess()
      return response
    } catch (error) {
      console.error("Failed to reset password", error)
      console.error("Error details:", {
        message: error.response?.data?.message || error.message,
        status: error.response?.status,
        statusText: error.response?.statusText,
        url: error.config?.url,
      })
      throw error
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
        <h1 className="text-2xl font-bold">Edit Employee</h1>
      </div>

      <div className="rounded-lg border bg-white p-6">
        <Tabs defaultValue="details" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="details">Employee Details</TabsTrigger>
            <TabsTrigger value="password">Reset Password</TabsTrigger>
          </TabsList>
          <TabsContent value="details">
            <EmployeeDetailsForm employee={employee} onSave={handleDetailsSave} />
          </TabsContent>
          <TabsContent value="password">
            <PasswordResetForm employeeId={employeeId} onSave={handlePasswordReset} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
