import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

type TxType = 'purchase' | 'sale'
type Tab = 'all' | TxType

interface HistoryRow {
    invoice: string
    type: TxType
    product: string
    partner: string
    amount: number
    date: string
}

// Sample data. Replace with GET /transactions from your API.
const rows: HistoryRow[] = [
    { invoice: '#INV-1048', type: 'purchase', product: 'MacBook Air M3', partner: 'Urban Tech', amount: 4899, date: 'Today, 10:32' },
    { invoice: '#INV-1047', type: 'sale', product: 'Sony WH-1000XM5', partner: 'Nova Retail', amount: 1049, date: 'Today, 09:18' },
    { invoice: '#INV-1046', type: 'purchase', product: 'Ergonomic Chair', partner: 'Herman Supply', amount: 2760, date: 'Yesterday' },
    { invoice: '#INV-1045', type: 'sale', product: 'iPhone 15 Pro', partner: 'Direct sale', amount: 2398, date: 'Jun 18, 2025' },
    { invoice: '#INV-1044', type: 'purchase', product: 'Webcam 1080p', partner: 'Worklife Co.', amount: 2199, date: 'Jun 16, 2025' },
    { invoice: '#INV-1043', type: 'sale', product: 'Mechanical Keyboard', partner: 'Direct sale', amount: 3499, date: 'Jun 14, 2025' },
]

const tabs: { value: Tab; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'purchase', label: 'Purchases' },
    { value: 'sale', label: 'Sales' },
]

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' })

const columns = 'grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)_minmax(0,1.6fr)_minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1.2fr)] items-center gap-4'

export default function TransactionHistoryPage() {
    const [tab, setTab] = useState<Tab>('all')

    const visible = useMemo(
        () => rows.filter((r) => tab === 'all' || r.type === tab),
        [tab],
    )

    return (
        <div className="mx-auto max-w-6xl pb-10">

            {/* Breadcrumb */}
            <div className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                <span>Inventory</span>
                <span>/</span>
                <span className="font-semibold text-slate-600">Transactions</span>
            </div>

            {/* Header */}
            <header className="mb-8 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">All transactions</h1>
                    <p className="mt-2 text-sm text-slate-500">Track every product movement in one place.</p>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => toast.info('Export report is coming soon')}
                        className="inline-flex items-center gap-2 rounded-xl border border-violet-100 bg-violet-50 px-5 py-2.5 text-sm font-semibold text-violet-700 shadow-sm transition-colors hover:bg-violet-100"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 4v11m0 0-4-4m4 4 4-4M4 19h16" />
                        </svg>
                        Export report
                    </button>

                    <Link
                        to="/transactions"
                        className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-violet-700"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                            <path d="M12 5v14M5 12h14" />
                        </svg>
                        New transaction
                    </Link>
                </div>
            </header>

            {/* Card */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                {/* Tabs */}
                <div className="flex items-center justify-between gap-4 border-b border-slate-100 px-6 py-4">
                    <div className="flex items-center gap-1 rounded-xl bg-slate-50 p-1">
                        {tabs.map((t) => (
                            <button
                                key={t.value}
                                onClick={() => setTab(t.value)}
                                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${tab === t.value
                                        ? 'bg-violet-50 font-semibold text-violet-700 shadow-sm'
                                        : 'text-slate-500 hover:text-slate-800'
                                    }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>

                    <span className="text-sm text-slate-500">
                        {visible.length} {visible.length === 1 ? 'transaction' : 'transactions'}
                    </span>
                </div>

                {/* Table header */}
                <div className={`${columns} border-b border-slate-200 bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500`}>
                    <span>Invoice</span>
                    <span>Type</span>
                    <span>Product</span>
                    <span>Partner</span>
                    <span className="text-right">Amount</span>
                    <span className="text-right">Date</span>
                </div>

                {/* Rows */}
                {visible.map((r) => (
                    <div
                        key={r.invoice}
                        className={`${columns} border-t border-slate-100 px-6 py-4 transition-colors hover:bg-violet-50/40`}
                    >
                        <span className="text-sm font-bold text-slate-900">{r.invoice}</span>

                        <div>
                            <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${r.type === 'purchase'
                                    ? 'bg-violet-100 text-violet-700'
                                    : 'bg-emerald-50 text-emerald-700'
                                }`}>
                                {r.type === 'purchase' ? 'Purchase' : 'Sale'}
                            </span>
                        </div>

                        <span className="text-sm text-slate-700">{r.product}</span>
                        <span className="text-sm text-slate-600">{r.partner}</span>
                        <span className="text-right text-sm font-bold tabular-nums text-slate-900">{inr.format(r.amount)}</span>
                        <span className="text-right text-sm text-slate-400">{r.date}</span>
                    </div>
                ))}

                {visible.length === 0 && (
                    <div className="px-6 py-12 text-center text-sm text-slate-500">
                        No transactions yet. Create one with <span className="font-semibold text-violet-700">New transaction</span>.
                    </div>
                )}
            </section>
        </div>
    )
}