import { AlertCircle, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router-dom"
import { Card } from "@/components/ui/card"

export default function Unauthorized() {
  const navigate = useNavigate()

  const handleGoHome = () => {
    const role = localStorage.getItem("role")
    if (role === "ADMIN" || role === "admin") {
      navigate("/admin")
    } else {
      navigate("/employee")
    }
  }

  const handleLogout = () => {
    localStorage.clear()
    navigate("/")
  }

  return (
    <div className="h-screen w-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md p-8 shadow-lg">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="h-20 w-20 rounded-full bg-red-100 flex items-center justify-center">
            <AlertCircle className="h-10 w-10 text-red-600" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-gray-900">
              Unauthorized Access
            </h1>
            <p className="text-sm text-gray-600">
              You don't have permission to access this page.
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full pt-4">
            <Button
              onClick={handleGoHome}
              className="w-full bg-blue-600 hover:bg-blue-700"
            >
              <Home className="h-4 w-4 mr-2" />
              Go to Dashboard
            </Button>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="w-full"
            >
              Logout
            </Button>
          </div>
        </div>
      </Card>
    </div>
  )
}
