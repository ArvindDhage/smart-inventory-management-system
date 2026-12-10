import { useState } from 'react'
import { toast } from 'react-toastify'
import { MoreHorizontal, Package, Plus, Tag, Pencil, Trash2 } from 'lucide-react'
import CategoryModal from '../components/CategoryModal'
import { mockCategories, mockProducts } from '../mock/MockData'
import type { Category } from '../types/Inventory'

const tones = [
    { icon: 'bg-brand-soft text-brand', bar: 'bg-brand', Icon: Package },
    { icon: 'bg-orange-50 text-orange-500', bar: 'bg-orange-400', Icon: Tag },
    { icon: 'bg-emerald-50 text-emerald-600', bar: 'bg-emerald-500', Icon: Package },
    { icon: 'bg-rose-50 text-rose-500', bar: 'bg-rose-500', Icon: Tag },
    { icon: 'bg-sky-50 text-sky-600', bar: 'bg-sky-500', Icon: Package },
    { icon: 'bg-amber-50 text-amber-600', bar: 'bg-amber-500', Icon: Tag },
    { icon: 'bg-teal-50 text-teal-600', bar: 'bg-teal-500', Icon: Package },
]

type ModalState = { mode: 'add' } | { mode: 'edit'; category: Category } | null

export default function CategoryPage() {
    const [categories, setCategories] = useState<Category[]>(mockCategories)
    const [modal, setModal] = useState<ModalState>(null)
    const [menuId, setMenuId] = useState<number | null>(null)

    const totalUnits = mockProducts.reduce((sum, p) => sum + p.stock, 0)

    const handleSave = (name: string) => {
        const trimmed = name.trim()
        if (!trimmed) {
            toast.error('Category name is required')
            return
        }

        const editingId = modal?.mode === 'edit' ? modal.category.id : null
        const duplicate = categories.some(
            (c) => c.name.toLowerCase() === trimmed.toLowerCase() && c.id !== editingId
        )
        if (duplicate) {
            toast.error('Category already exists')
            return
        }

        if (editingId !== null) {
            setCategories((prev) => prev.map((c) => (c.id === editingId ? { ...c, name: trimmed } : c)))
            toast.success('Category updated')
        } else {
            const nextId = Math.max(0, ...categories.map((c) => c.id)) + 1
            setCategories((prev) => [...prev, { id: nextId, name: trimmed }])
            toast.success('Category added')
        }
        setModal(null)
    }

    const handleDelete = (category: Category) => {
        setMenuId(null)
        const count = mockProducts.filter((p) => p.categoryId === category.id).length
        if (count > 0) {
            toast.error(`Cannot delete: ${count} product(s) use this category`)
            return
        }
        if (window.confirm(`Delete "${category.name}"?`)) {
            setCategories((prev) => prev.filter((c) => c.id !== category.id))
            toast.success('Category deleted')
        }
    }

    return (
        <div>
            {/* Title + New category */}
            <div className="mb-8 flex items-start justify-between">
                <div>
                    <h2 className="text-3xl font-semibold tracking-tight text-gray-900">Product categories</h2>
                    <p className="mt-2 text-gray-500">Organize your catalog into clear, useful groups.</p>
                </div>

                <button
                    onClick={() => setModal({ mode: 'add' })}
                    className="flex items-center gap-2 rounded-xl border border-brand/30 bg-brand-soft/60 px-5 py-3 text-sm font-semibold text-brand shadow-sm transition hover:bg-brand-soft"
                >
                    <Plus size={18} />
                    New category
                </button>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                {categories.map((c) => {
                    const tone = tones[c.id % tones.length]
                    const units = mockProducts.filter((p) => p.categoryId === c.id).reduce((s, p) => s + p.stock, 0)
                    const productCount = mockProducts.filter((p) => p.categoryId === c.id).length
                    const percent = totalUnits ? Math.round((units / totalUnits) * 100) : 0

                    return (
                        <div
                            key={c.id}
                            className="relative rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                        >
                            <div className="flex items-start justify-between">
                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone.icon}`}>
                                    <tone.Icon size={20} />
                                </div>
                                <button
                                    onClick={() => setMenuId(menuId === c.id ? null : c.id)}
                                    className="rounded-lg p-1 text-gray-400 hover:bg-gray-100"
                                >
                                    <MoreHorizontal size={20} />
                                </button>
                            </div>

                            {/* Dropdown menu */}
                            {menuId === c.id && (
                                <>
                                    <div className="fixed inset-0 z-10" onClick={() => setMenuId(null)} />
                                    <div className="absolute right-6 top-14 z-20 w-36 overflow-hidden rounded-xl border border-gray-100 bg-white py-1 shadow-lg">
                                        <button
                                            onClick={() => {
                                                setMenuId(null)
                                                setModal({ mode: 'edit', category: c })
                                            }}
                                            className="flex w-full items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                                        >
                                            <Pencil size={14} /> Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(c)}
                                            className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                        >
                                            <Trash2 size={14} /> Delete
                                        </button>
                                    </div>
                                </>
                            )}

                            <h3 className="mt-5 text-lg font-semibold text-gray-900">{c.name}</h3>
                            <p className="mt-1 text-sm text-gray-400">
                                {productCount} {productCount === 1 ? 'product' : 'products'}
                            </p>

                            <p className="mt-5 text-xs text-gray-400">{percent}% of total stock</p>
                            <div className="mt-2 h-1.5 w-full rounded-full bg-gray-100">
                                <div className={`h-1.5 rounded-full ${tone.bar}`} style={{ width: `${percent}%` }} />
                            </div>
                        </div>
                    )
                })}
            </div>

            {categories.length === 0 && (
                <p className="mt-10 text-center text-gray-400">No categories yet. Click "New category" to add one.</p>
            )}

            {/* Add / Edit modal (key se naya form har baar fresh khulta hai) */}
            {modal && (
                <CategoryModal
                    key={modal.mode === 'edit' ? modal.category.id : 'new'}
                    title={modal.mode === 'edit' ? 'Edit category' : 'New category'}
                    initial={modal.mode === 'edit' ? modal.category.name : ''}
                    onClose={() => setModal(null)}
                    onSave={handleSave}
                />
            )}
        </div>
    )
}