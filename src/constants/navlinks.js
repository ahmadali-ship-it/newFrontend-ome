import { Users, Home, UserCircle } from "lucide-react"

export const getNavLinks = () => {
  const role = localStorage.getItem("role")
  const isAdmin = role === "ADMIN" || role === "admin"

  return [
    {
      title: "Home",
      path: isAdmin ? "/admin" : "/employee",
      icon: Home,
    },
    {
      title: "Employees Directory",
      path: isAdmin ? "/admin/employees-directory" : "/employee/employees-directory",
      icon: Users,
    },
    {
      title: "My Profile",
      path: isAdmin ? "/admin/profile" : "/employee/profile",
      icon: UserCircle,
    },
  ]
}
