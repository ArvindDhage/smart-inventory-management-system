import { useState } from 'react'
import { toast } from 'react-toastify'
import AddSupplierModal, { type NewSupplier } from '../pages/AddSupplier'

interface SupplierRow {
    name: string
    initials: string
    category: string
    email: string
    orders: number
    spend: string
    highlight?: boolean
}

const stats = [
    { label: 'Active suppliers', value: '4', note: 'Across 8 categories' },
    { label: 'Open orders', value: '14', note: 'Worth ₹18,420' },
    { label: 'Avg. fulfillment', value: '4.2 days', note: '8% faster this month' },
]

const initialSuppliers: SupplierRow[] = [
    { name: 'Urban Tech Supply', initials: 'UT', category: 'Electronics', email: 'hello@urbantech.co', orders: 48, spend: '₹42.8k', highlight: true },
    { name: 'Herman Supply', initials: 'HS', category: 'Furniture', email: 'orders@herman.co', orders: 32, spend: '₹28.4k' },
    { name: 'Nova Distribution', initials: 'ND', category: 'General', email: 'sales@novadist.com', orders: 29, spend: '₹21.6k' },
    { name: 'Worklife Co.', initials: 'WC', category: 'Office', email: 'team@worklife.co', orders: 17, spend: '₹16.2k' },
]

const columns = 'grid grid-cols-[minmax(0,2.2fr)_minmax(0,1.1fr)_minmax(0,1.7fr)_minmax(0,1.3fr)_minmax(0,1fr)_3rem] items-center gap-4'

const makeInitials = (name: string) =>
    name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join('')

export default function SuppliersPage() {
    const [list, setList] = useState<SupplierRow[]>(initialSuppliers)
    const [adding, setAdding] = useState(false)

    const handleSave = (s: NewSupplier) => {
        setList((prev) => [
            {
                name: s.name,
                initials: makeInitials(s.name),
                category: s.category,
                email: s.email,
                orders: 0,
                spend: '₹0',
            },
            ...prev,
        ])
        setAdding(false)
        toast.success(`${s.name} added`)
    }

    return (
        <div className="mx-auto max-w-6xl pb-10">

            {/* Header */}
            <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Suppliers</h1>
                    <p className="mt-2 text-sm text-slate-500">
                        Keep your supply network organized and reliable.
                    </p>
                </div>

                <button
                    onClick={() => setAdding(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-violet-100 bg-violet-50 px-5 py-2.5 text-sm font-semibold text-violet-700 shadow-sm transition-colors hover:bg-violet-100"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                    </svg>
                    Add supplier
                </button>
            </header>

            {/* Stats */}
            <section className="grid grid-cols-1 divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-3 md:divide-x md:divide-y-0">
                {stats.map((s) => (
                    <div key={s.label} className="px-6 py-5">
                        <p className="text-xs text-slate-500">{s.label}</p>
                        <p className="mt-2 text-2xl font-bold tracking-tight text-slate-900">{s.value}</p>
                        <p className="mt-1 text-[11px] text-slate-400">{s.note}</p>
                    </div>
                ))}
            </section>

            {/* Table */}
            <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                <div className={`${columns} border-b border-slate-200 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400`}>
                    <span>Supplier</span>
                    <span>Category</span>
                    <span>Contact</span>
                    <span>Order history</span>
                    <span>Total spend</span>
                    <span />
                </div>

                {list.map((s, index) => (
                    <div
                        key={`${s.name}-${index}`}
                        className={`${columns} border-t border-slate-100 px-6 py-4 transition-colors first:border-t-0 hover:bg-violet-50/40`}
                    >
                        <div className="flex items-center gap-3">
                            <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${s.highlight ? 'bg-emerald-50 text-emerald-700' : 'bg-violet-50 text-violet-700'}`}>
                                {s.initials}
                            </div>
                            <span className="text-sm font-semibold text-slate-900">{s.name}</span>
                        </div>

                        <div>
                            <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                                {s.category}
                            </span>
                        </div>

                        <span className="truncate text-sm text-slate-500">{s.email}</span>

                        <span className="text-sm text-slate-600">{s.orders} orders</span>

                        <span className="text-sm font-semibold tabular-nums text-slate-900">{s.spend}</span>

                        <button
                            onClick={() => toast.info(`${s.name} details are coming soon`)}
                            title="View supplier"
                            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m9 6 6 6-6 6" />
                            </svg>
                        </button>
                    </div>
                ))}

            </section>

            {adding && (
                <AddSupplierModal onClose={() => setAdding(false)} onSave={handleSave} />
            )}
        </div>
    )
}