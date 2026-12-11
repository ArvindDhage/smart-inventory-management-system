import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { toast } from 'react-toastify'
import { ArrowLeft, Box, MonitorUp, Pencil, ShoppingCart, Trash2 } from 'lucide-react'
import ProductFormModal from '../components/ProductFormModal'
import { useUser } from '../context/UserContext'
import { useProducts } from '../context/ProductContext'
import { mockCategories, mockSuppliers, mockTransactions } from '../mock/MockData'
import { formatINR } from '../utils/format'
import { parseProductForm, productToForm, type ProductFormValues } from '../utils/productForm'
import type { TransactionType } from '../types/Inventory'

const LOW_STOCK_LIMIT = 5

const typeStyle: Record<TransactionType, { label: string; cls: string }> = {
    SALE: { label: 'Sale', cls: 'bg-emerald-50 text-emerald-700' },
    PURCHASE: { label: 'Purchase', cls: 'bg-brand-soft text-brand' },
    RETURN_TO_SUPPLIER: { label: 'Return', cls: 'bg-orange-50 text-orange-600' },
}

export default function ProductDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const { user } = useUser()
    const { products, updateProduct, deleteProduct } = useProducts()
    const [editing, setEditing] = useState(false)
    const [imageBroken, setImageBroken] = useState(false)

    const product = products.find((p) => p.id === Number(id))

    if (!product) {
        return (
            <div className="py-20 text-center">
                <p className="text-lg font-semibold text-gray-900">Product not found</p>
                <Link to="/product" className="mt-3 inline-block text-sm font-semibold text-brand">
                    Back to products
                </Link>
            </div>
        )
    }

    const isAdmin = user?.role === 'Admin'
    const category = mockCategories.find((c) => c.id === product.categoryId)?.name ?? 'Uncategorized'
    const supplier = mockSuppliers.find((s) => s.id === product.supplierId)?.name ?? '-'

    const status =
        product.stock === 0
            ? { label: 'Out of stock', cls: 'bg-red-50 text-red-600' }
            : product.stock < LOW_STOCK_LIMIT
              ? { label: 'Low stock', cls: 'bg-orange-50 text-orange-600' }
              : { label: 'In stock', cls: 'bg-emerald-50 text-emerald-700' }

    // Admin ko is product ki sabki transactions, Manager ko sirf apni
    const activity = mockTransactions
        .filter((t) => t.productName === product.name && (isAdmin || t.userId === user?.id))
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))

    const handleEdit = (v: ProductFormValues) => {
        const result = parseProductForm(v, products, product.id)
        if ('error' in result) {
            toast.error(result.error)
            return
        }
        updateProduct(product.id, result.data)
        setImageBroken(false)
        toast.success('Product updated')
        setEditing(false)
    }

    const handleDelete = () => {
        if (window.confirm(`Delete "${product.name}"? This cannot be undone.`)) {
            deleteProduct(product.id)
            toast.success('Product deleted')
            navigate('/product')
        }
    }

    return (
        <div>
            <Link to="/product" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-brand">
                <ArrowLeft size={16} />
                Back to products
            </Link>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
                {/* Image */}
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:col-span-2">
                    <div className="flex h-80 items-center justify-center bg-linear-to-br from-gray-100 to-gray-200">
                        {product.image && !imageBroken ? (
                            <img
                                src={product.image}
                                alt={product.name}
                                onError={() => setImageBroken(true)}
                                className="h-full w-full object-cover"
                            />
                        ) : (
                            <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gray-600 text-white shadow-xl">
                                <Box size={48} />
                            </div>
                        )}
                    </div>
                </div>

                {/* Details */}
                <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm lg:col-span-3">
                    <div className="flex items-start justify-between">
                        <div>
                            <p className="text-[11px] font-semibold tracking-widest text-brand">{category.toUpperCase()}</p>
                            <h2 className="mt-1 text-3xl font-bold tracking-tight text-gray-900">{product.name}</h2>
                            <p className="mt-1 text-sm text-gray-400">{product.sku}</p>
                        </div>
                        <span className={`rounded-md px-3 py-1 text-xs font-semibold ${status.cls}`}>{status.label}</span>
                    </div>

                    <p className="mt-6 text-4xl font-bold text-gray-900">{formatINR(product.price)}</p>

                    <div className="mt-8 grid grid-cols-2 gap-6 border-t border-gray-100 pt-6">
                        <div>
                            <p className="text-xs text-gray-400">Available</p>
                            <p className="mt-1 text-lg font-semibold text-gray-900">{product.stock} units</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400">Stock value</p>
                            <p className="mt-1 text-lg font-semibold text-gray-900">{formatINR(product.price * product.stock)}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400">Category</p>
                            <p className="mt-1 text-lg font-semibold text-gray-900">{category}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-400">Supplier</p>
                            <p className="mt-1 text-lg font-semibold text-gray-900">{supplier}</p>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex flex-wrap gap-3 border-t border-gray-100 pt-6">
                        <Link
                            to="/purchase"
                            className="flex items-center gap-2 rounded-xl bg-brand-soft px-5 py-3 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white"
                        >
                            <ShoppingCart size={16} /> Purchase
                        </Link>
                        <Link
                            to="/sell"
                            className="flex items-center gap-2 rounded-xl bg-emerald-50 px-5 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                        >
                            <MonitorUp size={16} /> Sell
                        </Link>

                        {isAdmin && (
                            <>
                                <button
                                    onClick={() => setEditing(true)}
                                    className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                                >
                                    <Pencil size={16} /> Edit
                                </button>
                                <button
                                    onClick={handleDelete}
                                    className="flex items-center gap-2 rounded-xl border border-red-100 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                                >
                                    <Trash2 size={16} /> Delete
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Activity */}
            <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900">Recent activity</h3>
                <p className="mt-0.5 text-sm text-gray-500">Transactions for this product</p>

                {activity.length === 0 ? (
                    <p className="mt-6 text-sm text-gray-400">No transactions yet.</p>
                ) : (
                    <table className="mt-5 w-full text-left text-sm">
                        <thead>
                            <tr className="text-[11px] tracking-widest text-gray-400">
                                <th className="pb-3 font-semibold">INVOICE</th>
                                <th className="pb-3 font-semibold">TYPE</th>
                                <th className="pb-3 font-semibold">QTY</th>
                                <th className="pb-3 font-semibold">AMOUNT</th>
                                <th className="pb-3 font-semibold">DATE</th>
                            </tr>
                        </thead>
                        <tbody>
                            {activity.map((t) => (
                                <tr key={t.id} className="border-t border-gray-100">
                                    <td className="py-3 font-semibold text-gray-900">#{t.invoice}</td>
                                    <td className="py-3">
                                        <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${typeStyle[t.type as TransactionType].cls}`}>
                                            {typeStyle[t.type as TransactionType].label}
                                        </span>
                                    </td>
                                    <td className="py-3 text-gray-600">{t.totalProducts}</td>
                                    <td className="py-3 font-semibold text-gray-900">{formatINR(t.totalAmount)}</td>
                                    <td className="py-3 text-gray-400">
                                        {new Date(t.createdAt).toLocaleDateString('en-IN', {
                                            day: 'numeric',
                                            month: 'short',
                                            year: 'numeric',
                                        })}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {editing && (
                <ProductFormModal
                    title="Edit product"
                    submitLabel="Save changes"
                    initialValues={productToForm(product)}
                    onClose={() => setEditing(false)}
                    onSave={handleEdit}
                />
            )}
        </div>
    )
}