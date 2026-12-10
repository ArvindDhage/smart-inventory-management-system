import { useState } from 'react'
import { toast } from 'react-toastify'
import { Check, Pencil } from 'lucide-react'
import { useUser } from '../context/UserContext'
import EditProfileModal from '../components/EditProfileModal'

// "9876543210" -> "+91 98765 43210"
function formatPhone(phone?: string) {
    if (phone && phone.length === 10) return `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`
    return phone || '-'
}

function Field({ label, value }: { label: string; value: string }) {
    return (
        <div>
            <p className="text-xs text-gray-400">{label}</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">{value}</p>
        </div>
    )
}

export default function ProfilePage() {
    const { user, setUser } = useUser()
    const [lastLogin] = useState(() => new Date())
    const [editing, setEditing] = useState(false)

    if (!user) return null

    const handleSave = ({ name, phoneNumber }: { name: string; phoneNumber: string }) => {
        const trimmed = name.trim()
        if (trimmed.length < 2) {
            toast.error('Name must be at least 2 characters')
            return
        }
        if (phoneNumber.length !== 10) {
            toast.error('Phone number must be 10 digits')
            return
        }

        setUser({ ...user, name: trimmed, phoneNumber })
        sessionStorage.setItem('username', trimmed)
        toast.success('Profile updated')
        setEditing(false)
    }

    const isAdmin = user.role === 'Admin'
    const roleLabel = isAdmin ? 'Administrator' : 'Manager'

    const initials = user.name
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()

    const memberSince = new Date(user.createdAt).toLocaleDateString('en-US', {
        month: 'long',
        year: 'numeric',
    })
    const lastLoginText =
        'Today, ' + lastLogin.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })

    return (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Left: profile card */}
            <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:col-span-2">
                {/* Banner */}
                <div className="relative h-36 bg-[#1d4d42]">
                    <div className="absolute right-24 top-0 h-24 w-24 rounded-full bg-emerald-400/30" />
                </div>

                {/* Avatar + name + edit */}
                <div className="flex items-end justify-between px-8 pb-6">
                    <div className="flex items-end gap-4">
                        <div className="relative z-10 -mt-12 flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white bg-amber-100 text-3xl font-bold text-amber-900 shadow-sm">
                            {initials}
                        </div>
                        <div className="pb-1">
                            <h3 className="text-xl font-semibold text-gray-900">{user.name}</h3>
                            <p className="text-sm text-gray-500">Inventory {roleLabel}</p>
                        </div>
                    </div>

                    <button
                        onClick={() => setEditing(true)}
                        className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-800 transition hover:bg-gray-50"
                    >
                        <Pencil size={16} />
                        Edit profile
                    </button>
                </div>

                {/* Personal information */}
                <div className="border-t border-gray-100 px-8 py-6">
                    <h4 className="text-lg font-semibold text-gray-900">Personal information</h4>
                    <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-6 sm:grid-cols-2">
                        <Field label="Full name" value={user.name} />
                        <Field label="Email address" value={user.email} />
                        <Field label="Phone number" value={formatPhone(user.phoneNumber)} />
                        <Field label="Role" value={roleLabel} />
                    </div>
                </div>
            </div>

            {/* Right column */}
            <div className="space-y-6">
                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                    <h4 className="text-lg font-semibold text-gray-900">Account access</h4>
                    <p className="mt-1 text-sm text-gray-500">
                        {isAdmin
                            ? 'You have full administrator permissions.'
                            : 'You have limited manager permissions.'}
                    </p>
                    <div className="mt-5 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                            <Check size={18} />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-900">{roleLabel}</p>
                            <p className="text-xs text-gray-400">
                                {isAdmin ? 'Full workspace access' : 'Limited workspace access'}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                    <h4 className="text-lg font-semibold text-gray-900">Workspace</h4>
                    <p className="mt-1 text-sm text-gray-500">Central Warehouse</p>

                    <div className="mt-5 border-t border-gray-100 pt-4">
                        <p className="text-xs text-gray-400">Member since</p>
                        <p className="mt-1 text-sm font-semibold text-gray-900">{memberSince}</p>
                    </div>
                    <div className="mt-4 border-t border-gray-100 pt-4">
                        <p className="text-xs text-gray-400">Last login</p>
                        <p className="mt-1 text-sm font-semibold text-gray-900">{lastLoginText}</p>
                    </div>
                </div>
            </div>

            {/* Edit profile modal */}
            {editing && (
                <EditProfileModal
                    initialName={user.name}
                    initialPhone={user.phoneNumber}
                    email={user.email}
                    onClose={() => setEditing(false)}
                    onSave={handleSave}
                />
            )}
        </div>
    )
}