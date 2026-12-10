import StatCard from '../components/StatCard'
import { mockProducts, mockCategories, mockSuppliers } from '../mock/MockInvantory'

const LOW_STOCK_LIMIT = 5

export default function AdminDashboard() {
    const lowStockCount = mockProducts.filter((p) => p.stock < LOW_STOCK_LIMIT).length

    return (
        <div>
            <h1 className="mb-6 text-2xl font-bold text-gray-800">Admin Dashboard</h1>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard label="Total Products" value={mockProducts.length} />
                <StatCard label="Categories" value={mockCategories.length} />
                <StatCard label="Suppliers" value={mockSuppliers.length} />
                <StatCard label="Low Stock Items" value={lowStockCount} alert={lowStockCount > 0} />
            </div>
        </div>
    )
}