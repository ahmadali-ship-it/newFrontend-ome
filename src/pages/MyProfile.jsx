import { useEffect, useState } from "react"
import axios from "axios"
import {
  Mail,
  Briefcase,
  Building2,
  Calendar,
  Phone,
  User,
  Upload,
  Save,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const api = axios.create({
  baseURL: "http://localhost:3000",
})

export default function MyProfile() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(false)
  const [phoneNumber, setPhoneNumber] = useState("")
  const [profileImage, setProfileImage] = useState(null)
  const [previewImage, setPreviewImage] = useState(null)
  const [saving, setSaving] = useState(false)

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
        const userData = res.data.data
        setUser(userData)
        setPhoneNumber(userData.phoneNumber || "")
      } else {
        // Fallback: try alternative endpoint
        try {
          const res = await api.get("/profile", {
            headers: { Authorization: `Bearer ${token}` },
          })
          const userData = res.data.data || res.data
          setUser(userData)
          setPhoneNumber(userData.phoneNumber || "")
        } catch (error) {
          console.error("Failed to fetch profile", error)
        }
      }
    } catch (error) {
      console.error("Failed to fetch profile", error)
    } finally {
      setLoading(false)
    }
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setProfileImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewImage(reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSave = async () => {
    setSaving(true)
    try {
      const token = localStorage.getItem("token")
      const role = localStorage.getItem("role")
      const employeeId = localStorage.getItem("employeeId")
      let avatarKey = null

      // 1) If a new profile image is selected, request a presigned URL and upload to S3
      if (profileImage) {
        // Request presigned URL from backend
        const fileName = encodeURIComponent(profileImage.name)
        const fileType = encodeURIComponent(profileImage.type)
        
        const presignRes = await api.get(
          `/api/presigned-url?fileName=${fileName}&fileType=${fileType}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        )

        const { uploadUrl, key } = presignRes.data
        avatarKey = key

        // Upload the image file directly to S3 using the presigned URL
        await axios.put(uploadUrl, profileImage, {
          headers: {
            "Content-Type": profileImage.type,
          },
        })
      }

      // 2) Prepare payload
      const payload = {}
      if (avatarKey) {
        payload.avatar = avatarKey
      }
      if (phoneNumber !== (user.phoneNumber || "")) {
        payload.phone = phoneNumber
      }

      // If nothing changed, just exit edit mode
      if (Object.keys(payload).length === 0) {
        setEditing(false)
        setProfileImage(null)
        setPreviewImage(null)
        return
      }

      // 3) Update profile - use different endpoint based on role
      if (role === "ADMIN" || role === "admin") {
        // Admin uses admin endpoint with their own ID (from user object)
        const userId = user?.id || employeeId
        if (userId) {
          await api.put(`/admin/employee/${userId}`, payload, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          })
        } else {
          throw new Error("User ID not found")
        }
      } else {
        // Employee uses the protected employee endpoint
        await api.put("/api/update-profile", payload, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
      }

      await fetchUserProfile()
      setEditing(false)
      setProfileImage(null)
      setPreviewImage(null)
    } catch (error) {
      console.error("Failed to update profile", error)
      alert("Failed to update profile. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="max-w-4xl bg-white rounded-lg shadow-lg p-6">
        <p className="text-sm text-gray-500">Loading profile...</p>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="max-w-4xl bg-white rounded-lg shadow-lg p-6">
        <p className="text-sm text-gray-500">Unable to load profile</p>
      </div>
    )
  }

  return (
    <div className='max-w-4xl bg-white rounded-lg shadow-lg'>
      <div className='rounded-xl border bg-background p-6 space-y-6'>
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className='text-3xl font-bold'>My Profile</h1>
          {!editing ? (
            <Button
              onClick={() => setEditing(true)}
              className="bg-blue-500 text-white hover:bg-blue-600"
            >
              Edit Profile
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setEditing(false)
                  setPhoneNumber(user.phoneNumber || "")
                  setProfileImage(null)
                  setPreviewImage(null)
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSave}
                disabled={saving}
                className="bg-blue-500 text-white hover:bg-blue-600"
              >
                {saving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          )}
        </div>

        {/* Profile Photo Section */}
        <div className='flex items-center gap-5'>
          <div className="relative">
            {previewImage || user.profileImageUrl ? (
              <img
                src={previewImage || user.profileImageUrl}
                alt={user.name}
                className='h-24 w-24 rounded-full object-cover border-2 border-gray-200'
              />
            ) : (
              <div className='h-24 w-24 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center shadow-sm border-2 border-gray-200'>
                <span className='text-3xl font-semibold text-blue-700'>
                  {user.name?.charAt(0).toUpperCase() || 'U'}
                </span>
              </div>
            )}
            {editing && (
              <label className="absolute bottom-0 right-0 bg-blue-500 text-white rounded-full p-2 cursor-pointer hover:bg-blue-600">
                <Upload className="h-4 w-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            )}
          </div>

          <div className='flex flex-col justify-center'>
            <p className='text-xl font-semibold text-foreground leading-tight'>
              {user.name || '—'}
            </p>
            <p className='text-sm text-gray-500'>{user.email || '—'}</p>
          </div>
        </div>

        {/* Editable Phone Number */}
        <div className="space-y-2">
          <Label className="flex items-center gap-2">
            <Phone className="h-4 w-4" />
            Phone Number
          </Label>
          {editing ? (
            <Input
              type="tel"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="Enter phone number"
            />
          ) : (
            <div className="p-3 bg-gray-50 rounded-md">
              <p className="font-medium">{user.phoneNumber || "Not set"}</p>
            </div>
          )}
        </div>

        {/* Read-only Information */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
            <ProfileItem
              icon={Mail}
              label='Email'
              value={user.email || 'N/A'}
            />
            <ProfileItem
              icon={User}
              label='Employee ID'
              value={user.employeeId || 'N/A'}
            />
            <ProfileItem
              icon={Building2}
              label='Department'
              value={user.department || 'N/A'}
            />
            <ProfileItem
              icon={Briefcase}
              label='Designation'
              value={user.designation || 'N/A'}
            />
            <ProfileItem
              icon={Calendar}
              label='Joining Date'
              value={user.joiningDate ? new Date(user.joiningDate).toLocaleDateString() : 'N/A'}
            />
            <ProfileItem
              icon={User}
              label='Status'
              value={user.status || 'N/A'}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

function ProfileItem({ icon: Icon, label, value }) {
  return (
    <div className='flex items-start gap-3 rounded-lg bg-muted/40 p-4'>
      <Icon className='h-5 w-5 text-primary mt-1' />
      <div>
        <p className='text-xs text-muted-foreground'>{label}</p>
        <p className='font-medium'>{value}</p>
      </div>
    </div>
  )
}
