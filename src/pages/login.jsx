import { Building2, Eye, EyeOff } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:3000",
  
})

export default function Login() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  useEffect(() => {
    const token = localStorage.getItem("token")
    const role = localStorage.getItem("role")
    if (token && role) {
      if (role === "ADMIN" || role === "admin") {
        navigate("/admin", { replace: true })
      } else {
        navigate("/employee", { replace: true })
      }
    }
  }, [navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    if (!email || !password) {
      setError("Please fill in all fields")
      setLoading(false)
      return
    }

    try {
      const res = await api.post("/login", {
        email,
        password,
      })

      const { token, role, employeeId } = res.data

      localStorage.setItem("token", token)
      localStorage.setItem("role", role)
      if (employeeId) {
        localStorage.setItem("employeeId", employeeId)
      }

      if (role === "ADMIN") {
        navigate("/admin")
      } else {
        navigate("/employee")
      }
    } catch (err) {
      setError(err.response?.data?.message || "Invalid email or password")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-white">
      <div className="w-[420px] rounded-3xl bg-white p-8 shadow-xl space-y-6">

        <div className="flex flex-col items-center space-y-2">
          <div className="h-16 w-16 bg-blue-100 rounded-full flex items-center justify-center">
            <Building2 className="h-8 w-8 text-blue-600" />
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-gray-900">
            Welcome Back
          </h1>
          <p className="text-sm text-gray-500">
            Login to your account
          </p>
        </div>

        <div>
          <form className="space-y-5" onSubmit={handleSubmit}>

            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Email address
              </Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="h-11 rounded-xl text-sm placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Password
              </Label>

              <div className="relative">
                <Input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-11 rounded-xl pr-11 text-sm placeholder:text-gray-400"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-sm text-red-500">
                {error}
              </p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-blue-600 text-sm font-semibold text-white hover:bg-blue-700 transition"
            >
              {loading ? "Logging in..." : "Login"}
            </Button>

          </form>
        </div>

      </div>
    </div>
  )
}
