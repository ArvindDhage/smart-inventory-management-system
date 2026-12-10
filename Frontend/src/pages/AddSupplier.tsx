import { useEffect, useState, type FormEvent } from 'react'

export interface NewSupplier {
    name: string
    category: string
    email: string
    phone: string
}

interface AddSupplierModalProps {
    onClose: () => void
    onSave: (supplier: NewSupplier) => void
}

const categories = ['Electronics', 'Furniture', 'General', 'Office']

const emptyForm: NewSupplier = { name: '', category: '', email: '', phone: '' }

type FormErrors = Partial<Record<keyof NewSupplier, string>>

const validate = (f: NewSupplier): FormErrors => {
    const errors: FormErrors = {}
    if (!f.name.trim()) errors.name = 'Enter the supplier name.'
    if (!f.category) errors.category = 'Choose a category.'
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) errors.email = 'Enter a valid email address.'
    if (f.phone.trim() && !/^[+\d\s-]{7,15}$/.test(f.phone.trim())) errors.phone = 'Enter a valid phone number.'
    return errors
}

const inputBase =
    'h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:ring-4'
const inputOk = 'border-slate-200 hover:border-slate-300 focus:border-violet-500 focus:ring-violet-500/10'
const inputErr = 'border-rose-300 focus:border-rose-500 focus:ring-rose-500/10'

export default function AddSupplierModal({ onClose, onSave }: AddSupplierModalProps) {
    const [form, setForm] = useState<NewSupplier>(emptyForm)
    const [errors, setErrors] = useState<FormErrors>({})

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [onClose])

    const update = (field: keyof NewSupplier, value: string) => {
        setForm((f) => ({ ...f, [field]: value }))
        setErrors((e) => ({ ...e, [field]: undefined }))
    }

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()
        const found = validate(form)
        setErrors(found)
        if (Object.keys(found).length > 0) return

        onSave({
            name: form.name.trim(),
            category: form.category,
            email: form.email.trim(),
            phone: form.phone.trim(),
        })
    }

    const fieldClass = (field: keyof NewSupplier) =>
        `${inputBase} ${errors[field] ? inputErr : inputOk}`

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) onClose()
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-supplier-title"
        >
            <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-xl">

                {/* Header */}
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-5">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                <path d="M12 5v14M5 12h14" />
                            </svg>
                        </div>
                        <div>
                            <h2 id="add-supplier-title" className="font-semibold text-slate-900">Add supplier</h2>
                            <p className="mt-0.5 text-xs text-slate-500">Save a new supply partner to your network.</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close"
                        className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M6 6l12 12M18 6 6 18" />
                        </svg>
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} noValidate className="space-y-5 px-6 py-6">

                    <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                        Supplier name
                        <input
                            value={form.name}
                            onChange={(e) => update('name', e.target.value)}
                            placeholder="e.g. Urban Tech Supply"
                            className={fieldClass('name')}
                            autoFocus
                        />
                        {errors.name && <span className="text-xs font-normal text-rose-600">{errors.name}</span>}
                    </label>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                            Category
                            <select
                                value={form.category}
                                onChange={(e) => update('category', e.target.value)}
                                className={fieldClass('category')}
                            >
                                <option value="">Select category</option>
                                {categories.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                            {errors.category && <span className="text-xs font-normal text-rose-600">{errors.category}</span>}
                        </label>

                        <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                            Phone <span className="font-normal text-slate-400"></span>
                            <input
                                type="tel"
                                value={form.phone}
                                onChange={(e) => update('phone', e.target.value)}
                                placeholder="+91 98765 43210"
                                className={fieldClass('phone')}
                            />
                            {errors.phone && <span className="text-xs font-normal text-rose-600">{errors.phone}</span>}
                        </label>
                    </div>

                    <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                        Contact email
                        <input
                            type="email"
                            value={form.email}
                            onChange={(e) => update('email', e.target.value)}
                            placeholder="orders@supplier.com"
                            className={fieldClass('email')}
                        />
                        {errors.email && <span className="text-xs font-normal text-rose-600">{errors.email}</span>}
                    </label>

                    {/* Footer */}
                    <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-violet-700"
                        >
                            Save supplier
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}