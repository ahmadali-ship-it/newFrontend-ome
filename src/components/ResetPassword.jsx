import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Lock, Eye, EyeOff } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { useState } from "react"

const passwordSchema = z.object({
  newPassword: z.string().min(8),
  confirmPassword: z.string().min(1),
}).refine(d => d.newPassword === d.confirmPassword, {
  path: ["confirmPassword"],
  message: "Passwords do not match",
})

export default function PasswordResetForm({ employeeId, onSave }) {
  const [show, setShow] = useState(false)

  const form = useForm({
    resolver: zodResolver(passwordSchema),
  })

  const onSubmit = async (data) => {
    try {
      if (onSave) {
        await onSave(data)
    form.reset()
      }
    } catch (error) {
      console.error("Password reset failed", error)
    }
  }

  return (
    <div className="rounded-xl border bg-background p-6 space-y-6 shadow-md">
      <div>
        <h2 className="text-2xl font-bold">Reset Password</h2>
        <p className="text-sm text-muted-foreground">
          Change account password
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          {["newPassword", "confirmPassword"].map((f) => (
            <FormField
              key={f}
              control={form.control}
              name={f}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{f.replace(/([A-Z])/g, " $1")}</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4" />
                      <Input
                        type={show ? "text" : "password"}
                        className="pl-9 pr-9"
                        {...field}
                      />
                      <button
                        type="button"
                        onClick={() => setShow(!show)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                      >
                        {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}

          <Button 
            type="submit" 
            disabled={form.formState.isSubmitting}
            className="bg-blue-500 text-white hover:bg-blue-600"
          >
            {form.formState.isSubmitting ? "Resetting..." : "Reset Password"}
          </Button>
        </form>
      </Form>
    </div>
  )
}
