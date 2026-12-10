import { useState } from 'react'
import { toast } from 'react-toastify'
import { ChevronRight, Check, ShoppingCart } from 'lucide-react'
import { mockProducts, mockSuppliers } from '../mock/MockData'

const points = ['Real-time stock update', 'Automatic transaction record', 'Clear inventory audit trail']

const inputCls =
    'w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10'

export default function PurchasePage() {
    const [productId, setProductId] = useState('')
    const [supplierId, setSupplierId] = useState('')
    const [quantity, setQuantity] = useState('')
    const [unitCost, setUnitCost] = useState('')
    const [note, setNote] = useState('')

    const qty = Number(quantity)
    const cost = Number(unitCost)
    const total = qty > 0 && cost > 0 ? qty * cost : 0

    // Product chunte hi uska supplier bhi select ho jaye
    const handleProductChange = (id: string) => {
        setProductId(id)
        const product = mockProducts.find((p) => p.id === Number(id))
        if (product) setSupplierId(String(product.supplierId))
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        if (!productId) return toast.error('Please select a product')
        if (!supplierId) return toast.error('Please select a supplier')
        if (!Number.isInteger(qty) || qty < 1) return toast.error('Quantity must be a whole number, at least 1')
        if (!(cost > 0)) return toast.error('Unit cost must be greater than 0')

        const product = mockProducts.find((p) => p.id === Number(productId))
        toast.success(`Received ${qty} x ${product?.name} (₹${total.toLocaleString('en-IN')})`)

        // Form reset
        setProductId('')
        setSupplierId('')
        setQuantity('')
        setUnitCost('')
        setNote('')
    }

    return (
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            {/* Left: intro */}
            <div className="lg:pl-12">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                    <ShoppingCart size={28} />
                </div>
                <p className="text-xs font-semibold tracking-widest text-gray-500">STOCK IN</p>
                <h2 className="mt-2 text-4xl font-bold tracking-tight text-gray-900">Receive new inventory</h2>
                <p className="mt-4 max-w-md text-lg text-gray-500">
                    Add incoming products to your inventory and keep purchase records accurate.
                </p>

                <ul className="mt-8 space-y-3">
                    {points.map((p) => (
                        <li key={p} className="flex items-center gap-3 text-sm text-gray-700">
                            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                                <Check size={12} />
                            </span>
                            {p}
                        </li>
                    ))}
                </ul>
            </div>

            {/* Right: form card */}
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-xl rounded-3xl border border-gray-100 bg-white p-8 shadow-sm"
            >
                <h3 className="text-xl font-semibold text-gray-900">Purchase details</h3>
                <p className="mt-1 text-xs text-gray-400">Fields marked with * are required.</p>

                <div className="mt-6 space-y-5">
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Product *</label>
                        <select value={productId} onChange={(e) => handleProductChange(e.target.value)} className={inputCls}>
                            <option value="">Select a product</option>
                            {mockProducts.map((p) => (
                                <option key={p.id} value={p.id}>
                                    {p.name} ({p.sku})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Supplier *</label>
                        <select value={supplierId} onChange={(e) => setSupplierId(e.target.value)} className={inputCls}>
                            <option value="">Select a supplier</option>
                            {mockSuppliers.map((s) => (
                                <option key={s.id} value={s.id}>
                                    {s.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">Quantity *</label>
                            <input
                                type="number"
                                min="1"
                                step="1"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                placeholder="0"
                                className={inputCls}
                            />
                        </div>
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">Unit cost *</label>
                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={unitCost}
                                onChange={(e) => setUnitCost(e.target.value)}
                                placeholder="₹0.00"
                                className={inputCls}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">Reference note</label>
                        <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            rows={3}
                            placeholder="Add a short note about this transaction..."
                            className={`${inputCls} resize-y`}
                        />
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-gray-50 px-5 py-4">
                        <span className="text-sm text-gray-500">Estimated total</span>
                        <span className="text-2xl font-bold text-gray-900">
                            ₹{total.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                    </div>

                    <button
                        type="submit"
                        className="flex w-full items-center justify-center gap-1 rounded-xl border border-brand/30 bg-brand-soft py-3.5 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                    >
                        Receive inventory <ChevronRight size={16} />
                    </button>
                </div>
            </form>
        </div>
    )
}