import { Building2, LogOut } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { useNavigate } from "react-router-dom"
import { getNavLinks } from "@/constants/navlinks"

export function AppSidebar() {
  const NavLinks = getNavLinks()
  const role = localStorage.getItem("role")
  const isAdmin = role === "ADMIN" || role === "admin"
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.clear()
    navigate("/", { replace: true })
  }

  return (
    <Sidebar className="bg-background ">
      {/* Header */}
      <SidebarHeader className="px-4 py-5 ">
        <div className="flex items-center  gap-4">
          {/* Logo */}
          <div className="h-14 w-14 rounded-full bg-blue-100 flex items-center justify-center">
            <Building2 className="h-7 w-7 text-blue-600" />
          </div>

          {/* Text */}
          <div className="flex flex-col leading-tight">
            <span className="text-base font-semibold tracking-tight">
              Office Management
            </span>
            <span className="text-xs text-muted-foreground">
              {isAdmin ? "Admin Panel" : "Employee Portal"}
            </span>
          </div>
        </div>
      </SidebarHeader>

      {/* Menu */}
      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu className="gap-1">
              {NavLinks.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    asChild
                    className="h-10 rounded-lg px-3 hover:bg-blue-50 hover:text-blue-600 data-[active=true]:bg-blue-100 data-[active=true]:text-blue-700"
                  >
                    <a href={item.path} className="flex items-center gap-3">
                      <item.icon className="h-4 w-4" />
                      <span className="text-sm font-medium">
                        {item.title}
                      </span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenuButton
          onClick={handleLogout}
          className="h-10 rounded-lg px-3 hover:bg-red-50 hover:text-red-600 w-full flex items-center gap-3"
        >
          <LogOut className="h-4 w-4" />
          <span className="text-sm font-medium">Logout</span>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  )
}
