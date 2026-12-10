import { useState } from 'react'
import { X } from 'lucide-react'

interface EditProfileModalProps {
    initialName: string
    initialPhone: string
    email: string
    onClose: () => void
    onSave: (data: { name: string; phoneNumber: string }) => void
}

const inputCls =
    'w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/10'

export default function EditProfileModal({
    initialName,
    initialPhone,
    email,
    onClose,
    onSave,
}: EditProfileModalProps) {
    const [name, setName] = useState(initialName)
    const [phone, setPhone] = useState(initialPhone)

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <form
                onSubmit={(e) => {
                    e.preventDefault()
                    onSave({ name, phoneNumber: phone })
                }}
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            >
                <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Edit profile</h3>
                    <button type="button" onClick={onClose} className="rounded-lg p-1 text-gray-400 hover:bg-gray-100">
                        <X size={18} />
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label htmlFor="pname" className="mb-2 block text-sm font-medium text-gray-700">
                            Full name
                        </label>
                        <input
                            id="pname"
                            autoFocus
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className={inputCls}
                        />
                    </div>

                    <div>
                        <label htmlFor="pphone" className="mb-2 block text-sm font-medium text-gray-700">
                            Phone number
                        </label>
                        <input
                            id="pphone"
                            inputMode="numeric"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                            placeholder="10 digit number"
                            className={inputCls}
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Email address</label>
                        <input value={email} disabled className={`${inputCls} cursor-not-allowed bg-gray-50 text-gray-400`} />
                        <p className="mt-1 text-xs text-gray-400">Email and role can't be changed here.</p>
                    </div>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-xl border border-gray-200 px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="rounded-xl bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
                    >
                        Save changes
                    </button>
                </div>
            </form>
        </div>
    )
}