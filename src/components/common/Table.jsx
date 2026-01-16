import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { TABLE_ACTIONS } from '@/constants/tablebuttons'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import axios from 'axios'
import { useEffect, useState } from 'react'
import ConfirmDelete from '../modal/DelModal'

export default function EmployeeTable({ data = [], loading, onEdit, onView, onRefresh }) {
  const navigate = useNavigate()

  const [employees, setEmployees] = useState([])
  const [open, setOpen] = useState(false)
  const [selectedId, setSelectedId] = useState(null)

  // Determine if current user is admin to control action visibility
  const role = typeof window !== 'undefined' ? localStorage.getItem('role') : null
  const isAdmin = role === 'ADMIN' || role === 'admin'

  useEffect(() => {
    setEmployees(data)
  }, [data])

  const handleDelete = async () => {
    try {
      const token = localStorage.getItem("token")

      await axios.delete(
        `http://localhost:3000/admin/employee/${selectedId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      setOpen(false)
      setSelectedId(null)
      if (onRefresh) onRefresh()
    } catch (error) {
      console.error("Delete failed", error)
    }
  }

  if (loading) {
    return (
      <p className="text-sm text-gray-500">
        Loading employees...
      </p>
    )
  }

  if (!employees.length) {
    return (
      <p className="text-sm text-gray-500">
        No employees found
      </p>
    )
  }

  return (
    <>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[50px]"></TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Department</TableHead>
            <TableHead>Designation</TableHead>
            <TableHead>Joining Date</TableHead>
            {isAdmin && <TableHead className="text-left">Action</TableHead>}
          </TableRow>
        </TableHeader>

        <TableBody>
          {employees.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                {user.profileImageUrl ? (
                  <img
                    src={user.profileImageUrl}
                    alt={user.name}
                    className="h-8 w-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="h-8 w-8 rounded-full bg-gray-200" />
                )}
              </TableCell>

              <TableCell className="font-medium">
                {user.name}
              </TableCell>

              <TableCell>{user.email}</TableCell>
              <TableCell>{user.department}</TableCell>
              <TableCell>{user.designation}</TableCell>
              <TableCell>
                {user.joiningDate 
                  ? new Date(user.joiningDate).toLocaleDateString() 
                  : "-"}
              </TableCell>

              {isAdmin && (
                <TableCell className="text-right">
                  <div className="flex justify-left gap-2">
                    {TABLE_ACTIONS.map(({ key, path, icon: Icon, className }) => (
                      <Button
                        key={key}
                        size="icon"
                        variant="ghost"
                        className={`h-8 w-6 ${className}`}
                        onClick={() => {
                          if (key === "delete") {
                            setSelectedId(user.id)
                            setOpen(true)
                          } else if (key === "edit") {
                            if (onEdit) onEdit(user.id)
                          } else if (key === "view") {
                            if (onView) onView(user.id)
                          } else {
                            navigate(path)
                          }
                        }}
                      >
                        <Icon className="h-4 w-4" />
                      </Button>
                    ))}
                  </div>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* ✅ Confirm Delete Modal */}
      <ConfirmDelete
        open={open}
        onClose={() => {
          setOpen(false)
          setSelectedId(null)
        }}
        onConfirm={handleDelete}
      />
    </>
  )
}
