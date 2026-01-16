import EmployeeDetailsForm from "../components/E-DetailsEdit"
import PasswordResetForm from "../components/ResetPassword"

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"

export default function EditEmployee({ employee }) {
  const onSave = (data) => {
    console.log("Employee Update:", data)
  }

  return (
    <div className="max-w-6xl">
      <Tabs defaultValue="details" className="w-full">
        {/* Tabs Header */}
        <TabsList className="mb-6">
          <TabsTrigger className="bg-blue-500 text-white hover:bg-blue-600" value="details">Employee Details</TabsTrigger>
          <TabsTrigger className="bg-blue-500 text-white hover:bg-blue-600" value="password">Reset Password</TabsTrigger>
        </TabsList>

        {/* Employee Details */}
        <TabsContent value="details">
          <EmployeeDetailsForm employee={employee} onSave={onSave} />
        </TabsContent>

        {/* Reset Password */}
        <TabsContent value="password">
          <PasswordResetForm />
        </TabsContent>
      </Tabs>
    </div>
  )
}
