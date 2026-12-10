import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import Card from './Card'
import { mockTransactions } from '../mock/MockData'
import { formatINR } from '../utils/format'
import type { TransactionType } from '../types/Inventory'

const typeStyle: Record<TransactionType, { label: string; cls: string }> = {
    SALE: { label: 'Sale', cls: 'bg-emerald-50 text-emerald-700' },
    PURCHASE: { label: 'Purchase', cls: 'bg-brand-soft text-brand' },
    RETURN_TO_SUPPLIER: { label: 'Return', cls: 'bg-orange-50 text-orange-600' },
}

export default function RecentTransactions() {
    const recent = [...mockTransactions]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 5)

    return (
        <Card
            title="Recent transactions"
            subtitle="Latest inventory movements"
            className="lg:col-span-2"
            action={
                <Link to="/transactions" className="flex items-center text-sm font-semibold text-brand">
                    View all <ChevronRight size={16} />
                </Link>
            }
        >
            <table className="w-full text-left text-sm">
                <thead>
                    <tr className="text-[11px] tracking-widest text-gray-400">
                        <th className="pb-3 font-semibold">INVOICE</th>
                        <th className="pb-3 font-semibold">TYPE</th>
                        <th className="pb-3 font-semibold">PRODUCT</th>
                        <th className="pb-3 font-semibold">AMOUNT</th>
                        <th className="pb-3 font-semibold">DATE</th>
                    </tr>
                </thead>
                <tbody>
                    {recent.map((t) => (
                        <tr key={t.id} className="border-t border-gray-100">
                            <td className="py-4 font-semibold text-gray-900">#{t.invoice}</td>
                            <td className="py-4">
                                <span className={`rounded-md px-2.5 py-1 text-xs font-semibold ${typeStyle[t.type as TransactionType].cls}`}>
                                    {typeStyle[t.type as TransactionType].label}
                                </span>
                            </td>
                            <td className="py-4 text-gray-600">{t.productName}</td>
                            <td className="py-4 font-semibold text-gray-900">{formatINR(t.totalAmount)}</td>
                            <td className="py-4 text-gray-400">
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
        </Card>
    )
}