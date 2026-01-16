import { useEffect, useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { Calendar, Briefcase, User, Mail, Phone, Building2, IdCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import Card from "@/components/Card"

const api = axios.create({
  baseURL: "http://localhost:3000",
})

export default function EmployeeDash() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchUserProfile()
  }, [])

  const fetchUserProfile = async () => {
    setLoading(true)
    try {
      const token = localStorage.getItem("token")
      const employeeId = localStorage.getItem("employeeId")
      
      if (employeeId) {
        // Fetch full profile using the employee ID from login response
        const res = await api.get(`/admin/employee/${employeeId}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        setUser(res.data.data)
      } else {
        // Fallback: try alternative endpoint if employeeId not available
        try {
          const res = await api.get("/profile", {
            headers: { Authorization: `Bearer ${token}` },
          })
          setUser(res.data.data || res.data)
        } catch {
          // If profile endpoint doesn't work, show basic info
          const role = localStorage.getItem("role")
          if (role) {
            setUser({ role, name: "Employee" })
          }
        }
      }
    } catch (error) {
      console.error("Failed to fetch profile", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-8">
        <p className="text-sm text-gray-500">Loading your dashboard...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="space-y-8">
        <p className="text-sm text-gray-500">Unable to load your profile</p>
      </div>
    )
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good Morning"
    if (hour < 17) return "Good Afternoon"
    return "Good Evening"
  }

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="rounded-xl border bg-gradient-to-r from-blue-50 to-indigo-50 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {getGreeting()}, {user.name || "Employee"}!
            </h1>
            <p className="text-gray-600 mt-1">
              Here's your personal dashboard
            </p>
          </div>
          <Button
            onClick={() => navigate("/employee/profile")}
            className="bg-blue-500 text-white hover:bg-blue-600"
          >
            View Profile
          </Button>
        </div>
      </div>

      {/* Quick Info Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          icon={Briefcase}
          title="Designation"
          count={user.designation || "N/A"}
          iconBg="bg-purple-100"
          iconColor="text-purple-600"
        />
        <Card
          icon={Building2}
          title="Department"
          count={user.department || "N/A"}
          iconBg="bg-green-100"
          iconColor="text-green-600"
        />
        <Card
          icon={IdCard}
          title="Employee ID"
          count={user.employeeId || "N/A"}
          iconBg="bg-orange-100"
          iconColor="text-orange-600"
        />
      </div>

      {/* Profile Details Card */}
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold mb-4">My Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <Mail className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium">{user.email || "N/A"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <Phone className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium">{user.phoneNumber || "Not set"}</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <Calendar className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-sm text-gray-500">Joining Date</p>
              <p className="font-medium">
                {user.joiningDate
                  ? new Date(user.joiningDate).toLocaleDateString()
                  : "N/A"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
            <User className="h-5 w-5 text-gray-500" />
            <div>
              <p className="text-sm text-gray-500">Status</p>
              <p className="font-medium">{user.status || "N/A"}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
