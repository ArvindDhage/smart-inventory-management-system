import { useState } from 'react'
import { toast } from 'react-toastify'
import { Plus } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import ProductFormModal from '../components/ProductFormModal'
import { useUser } from '../context/UserContext'
import { useProducts } from '../context/ProductContext'
import { mockCategories } from '../mock/MockData'
import { parseProductForm, type ProductFormValues } from '../utils/productForm'

const LOW_STOCK_LIMIT = 5

type Tab = 'all' | 'low' | 'out'

const tabs: { key: Tab; label: string }[] = [
    { key: 'all', label: 'All products' },
    { key: 'low', label: 'Low stock' },
    { key: 'out', label: 'Out of stock' },
]

export default function ProductPage() {
    const { user } = useUser()
    const { products, addProduct } = useProducts()
    const [adding, setAdding] = useState(false)
    const [tab, setTab] = useState<Tab>('all')
    const [categoryId, setCategoryId] = useState('all')

    const handleAdd = (v: ProductFormValues) => {
        const result = parseProductForm(v, products)
        if ('error' in result) {
            toast.error(result.error)
            return
        }
        addProduct(result.data)
        toast.success('Product added')
        setAdding(false)
        setTab('all')
        setCategoryId('all')
    }

    const visible = products.filter((p) => {
        if (categoryId !== 'all' && p.categoryId !== Number(categoryId)) return false
        if (tab === 'low') return p.stock > 0 && p.stock < LOW_STOCK_LIMIT
        if (tab === 'out') return p.stock === 0
        return true
    })

    return (
        <div>
            <div className="mb-8 flex items-start justify-between">
                <div>
                    <h2 className="text-3xl font-semibold tracking-tight text-gray-900">Product catalog</h2>
                    <p className="mt-2 text-gray-500">Manage product details, pricing, and stock levels.</p>
                </div>

                {user?.role === 'Admin' && (
                    <button
                        onClick={() => setAdding(true)}
                        className="flex items-center gap-2 rounded-xl border border-brand/30 bg-brand-soft/60 px-5 py-3 text-sm font-semibold text-brand shadow-sm transition hover:bg-brand-soft"
                    >
                        <Plus size={18} />
                        Add product
                    </button>
                )}
            </div>

            <div className="mb-6 flex items-center justify-between">
                <div className="flex gap-2">
                    {tabs.map((t) => (
                        <button
                            key={t.key}
                            onClick={() => setTab(t.key)}
                            className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                                tab === t.key ? 'bg-brand-soft text-brand' : 'text-gray-500 hover:bg-gray-100'
                            }`}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>

                <label className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600">
                    Category:
                    <select
                        value={categoryId}
                        onChange={(e) => setCategoryId(e.target.value)}
                        className="bg-transparent font-medium text-gray-900 outline-none"
                    >
                        <option value="all">All</option>
                        {mockCategories.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {visible.map((p) => (
                    <ProductCard
                        key={p.id}
                        product={p}
                        categoryName={mockCategories.find((c) => c.id === p.categoryId)?.name ?? 'Uncategorized'}
                    />
                ))}
            </div>

            {visible.length === 0 && <p className="mt-10 text-center text-gray-400">No products found.</p>}

            {adding && (
                <ProductFormModal
                    title="Add product"
                    submitLabel="Add product"
                    onClose={() => setAdding(false)}
                    onSave={handleAdd}
                />
            )}
        </div>
    )
}