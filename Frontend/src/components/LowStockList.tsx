import { Link } from 'react-router'
import { ChevronRight, Package } from 'lucide-react'
import Card from './Card'
import { mockProducts } from '../mock/MockData'

const LOW_STOCK_LIMIT = 5

export default function LowStockList() {
    const items = mockProducts
        .filter((p) => p.stock < LOW_STOCK_LIMIT)
        .sort((a, b) => a.stock - b.stock)
        .slice(0, 4)

    return (
        <Card
            title="Low stock"
            subtitle="Items that need attention"
            action={
                <Link to="/product" className="flex items-center text-sm font-semibold text-brand">
                    View all <ChevronRight size={16} />
                </Link>
            }
        >
            <ul className="space-y-4">
                {items.map((p) => (
                    <li key={p.id} className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-500">
                            <Package size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-900">{p.name}</p>
                            <p className="text-xs text-gray-400">{p.sku}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-semibold text-orange-500">{p.stock} left</p>
                            <p className="text-xs text-gray-400">Reorder soon</p>
                        </div>
                    </li>
                ))}
                {items.length === 0 && <p className="text-sm text-gray-400">All products are well stocked.</p>}
            </ul>
        </Card>
    )
}