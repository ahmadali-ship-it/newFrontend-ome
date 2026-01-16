// constants/tableActions.js
import { EyeIcon, PencilIcon, Trash2Icon } from "lucide-react"

export const TABLE_ACTIONS = [
  {
    key: "view",
    path: "/admin/view-employee",
    icon: EyeIcon,
    className: "text-blue-600 hover:bg-blue-50",
  },
  {
    key: "edit",
    path: "/profile/edit",
    icon: PencilIcon,
    className: "text-emerald-600 hover:bg-emerald-50",
  },
  {
    key: "delete",
    path: "/admin/delete-employee",
    icon: Trash2Icon,
    className: "text-red-600 hover:bg-red-50",
  },
]
