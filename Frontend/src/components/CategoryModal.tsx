import { useState } from 'react'
import { X } from 'lucide-react'

interface CategoryModalProps {
    title: string
    initial?: string
    onClose: () => void
    onSave: (name: string) => void
}

export default function CategoryModal({ title, initial = '', onClose, onSave }: CategoryModalProps) {
    const [name, setName] = useState(initial)

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <form
                onSubmit={(e) => {
                    e.preventDefault()
                    onSave(name)
                }}
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl"
            >
                <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                    <button type="button" onClick={onClose} className="rounded-lg p-1 text-gray-400 hover:bg-gray-100">
                        <X size={18} />
                    </button>
                </div>

                <label htmlFor="categoryName" className="mb-2 block text-sm font-medium text-gray-700">
                    Category name
                </label>
                <input
                    id="categoryName"
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Electronics"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-brand/10"
                />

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
                        Save
                    </button>
                </div>
            </form>
        </div>
    )
}