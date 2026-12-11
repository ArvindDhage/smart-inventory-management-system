import { useState } from 'react'
import { toast } from 'react-toastify'
import { ImagePlus, X } from 'lucide-react'
import { mockCategories, mockSuppliers } from '../mock/MockData'
import { emptyProductForm, type ProductFormValues } from '../utils/productForm'

interface ProductFormModalProps {
    title: string
    submitLabel: string
    initialValues?: ProductFormValues
    onClose: () => void
    onSave: (values: ProductFormValues) => void
}

const inputCls =
    'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10'

const MAX_IMAGE_MB = 2

export default function ProductFormModal({ title, submitLabel, initialValues, onClose, onSave }: ProductFormModalProps) {
    const [values, setValues] = useState<ProductFormValues>(initialValues ?? emptyProductForm)

    const set = (field: keyof ProductFormValues, value: string) =>
        setValues((prev) => ({ ...prev, [field]: value }))

    const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        if (!file.type.startsWith('image/')) {
            toast.error('Please choose an image file')
            return
        }
        if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
            toast.error(`Image must be smaller than ${MAX_IMAGE_MB} MB`)
            return
        }
        setValues((prev) => ({ ...prev, image: URL.createObjectURL(file) }))
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
            <form
                onSubmit={(e) => {
                    e.preventDefault()
                    onSave(values)
                }}
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
            >
                <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                    <button type="button" onClick={onClose} className="rounded-lg p-1 text-gray-400 hover:bg-gray-100">
                        <X size={18} />
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Image */}
                    <div className="sm:col-span-2">
                        <label className="mb-2 block text-sm font-medium text-gray-700">Product image</label>
                        <label className="flex h-40 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 text-gray-400 transition hover:border-brand hover:text-brand">
                            {values.image ? (
                                <img src={values.image} alt="Preview" className="h-full w-full object-cover" />
                            ) : (
                                <span className="flex flex-col items-center gap-2 text-sm">
                                    <ImagePlus size={28} />
                                    Click to upload (max {MAX_IMAGE_MB} MB)
                                </span>
                            )}
                            <input type="file" accept="image/*" onChange={handleImage} className="hidden" />
                        </label>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Product name *</label>
                        <input
                            autoFocus
                            value={values.name}
                            onChange={(e) => set('name', e.target.value)}
                            placeholder="e.g. Bluetooth Speaker"
                            className={inputCls}
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">SKU *</label>
                        <input
                            value={values.sku}
                            onChange={(e) => set('sku', e.target.value)}
                            placeholder="e.g. SKU-1010"
                            className={inputCls}
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Category *</label>
                        <select value={values.categoryId} onChange={(e) => set('categoryId', e.target.value)} className={inputCls}>
                            <option value="">Select a category</option>
                            {mockCategories.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Supplier *</label>
                        <select value={values.supplierId} onChange={(e) => set('supplierId', e.target.value)} className={inputCls}>
                            <option value="">Select a supplier</option>
                            {mockSuppliers.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Price (₹) *</label>
                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={values.price}
                            onChange={(e) => set('price', e.target.value)}
                            placeholder="₹0.00"
                            className={inputCls}
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Opening stock *</label>
                        <input
                            type="number"
                            min="0"
                            step="1"
                            value={values.stock}
                            onChange={(e) => set('stock', e.target.value)}
                            placeholder="0"
                            className={inputCls}
                        />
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
                        {submitLabel}
                    </button>
                </div>
            </form>
        </div>
    )
}