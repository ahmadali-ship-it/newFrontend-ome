import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const api = axios.create({
  baseURL: "http://localhost:3000",
})

const DEPARTMENTS = [
  "HR",
  "ENGINEERING",
  "SALES",
  "MARKETING",
  "FINANCE",
]

const DESIGNATIONS = [
  "INTERN",
  "JUNIOR",
  "SENIOR",
  "LEAD",
  "MANAGER",
]

export default function AddEmployee() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    employeeId: "",
    salary: "",
    dateOfBirth: "",
    joiningDate: "",
    department: "",
    designation: "",
    password: "",
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setSuccess(false)
    setLoading(true)

    try {
      const token = localStorage.getItem("token")

      await api.post(
        "/admin/create",
        form,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      )

      // Show success message
      setSuccess(true)

      // Redirect to employees directory after a short delay
      setTimeout(() => {
        navigate("/admin")
      }, 1500)

    } catch (err) {
      setError(
        err.response?.data?.message || err.response?.data?.error || "Failed to add employee. Please try again."
      )
      setSuccess(false)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
      <div className="grid grid-cols-2 gap-4">

        <div>
          <Label>Name</Label>
          <Input
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
        </div>

        <div>
          <Label>Email</Label>
          <Input
            type="email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />
        </div>

        <div>
          <Label>Phone</Label>
          <Input
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
          />
        </div>

        <div>
          <Label>Employee ID</Label>
          <Input
            value={form.employeeId}
            onChange={(e) => handleChange("employeeId", e.target.value)}
          />
        </div>

        <div>
          <Label>Salary</Label>
          <Input
            value={form.salary}
            onChange={(e) => handleChange("salary", e.target.value)}
          />
        </div>

        <div>
          <Label>Date of Birth</Label>
          <Input
            type="date"
            value={form.dateOfBirth}
            onChange={(e) => handleChange("dateOfBirth", e.target.value)}
          />
        </div>

        <div>
          <Label>Joining Date</Label>
          <Input
            type="date"
            value={form.joiningDate}
            onChange={(e) => handleChange("joiningDate", e.target.value)}
          />
        </div>

        <div>
          <Label>Department</Label>
          <Select
          
            value={form.department}
            onValueChange={(v) => handleChange("department", v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select department" />
            </SelectTrigger>
            <SelectContent>
              {DEPARTMENTS.map(d => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>Designation</Label>
          <Select
            value={form.designation}
            onValueChange={(v) => handleChange("designation", v)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select designation" />
            </SelectTrigger>
            <SelectContent>
              {DESIGNATIONS.map(d => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="col-span-2">
          <Label>Password</Label>
          <Input
            type="password"
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
          />
        </div>
      </div>

      {success && (
        <div className="p-4 bg-green-50 border border-green-200 rounded-md">
          <p className="text-sm text-green-700 font-medium">
            ✓ Employee added successfully! Redirecting to Employees Directory...
          </p>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-700 font-medium">{error}</p>
        </div>
      )}

      <Button
        type="submit"
        disabled={loading || success}
        className="bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Adding Employee..." : success ? "Employee Added!" : "Add Employee"}
      </Button>
    </form>
  )
}
