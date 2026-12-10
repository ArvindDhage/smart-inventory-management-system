import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import Card from './Card'
import { mockCategories, mockProducts } from '../mock/MockData'

const COLORS = ['#6d5bd0', '#e8894a', '#1fa87a', '#d94f78', '#3b82f6', '#f59e0b', '#14b8a6']

export default function StockByCategory() {
    // Har category ka total stock
    const data = mockCategories
        .map((c) => ({
            name: c.name,
            value: mockProducts.filter((p) => p.categoryId === c.id).reduce((sum, p) => sum + p.stock, 0),
        }))
        .filter((d) => d.value > 0)

    const total = data.reduce((sum, d) => sum + d.value, 0)

    return (
        <Card title="Stock by category" subtitle="Current product distribution">
            <div className="relative h-48">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie data={data} dataKey="value" innerRadius={62} outerRadius={88} paddingAngle={3} stroke="none">
                            {data.map((d, i) => (
                                <Cell key={d.name} fill={COLORS[i % COLORS.length]} />
                            ))}
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-2xl font-bold text-gray-900">{total}</p>
                    <p className="text-xs text-gray-400">Units</p>
                </div>
            </div>

            <ul className="mt-5 space-y-2">
                {data.map((d, i) => (
                    <li key={d.name} className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-2 text-gray-600">
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                            {d.name}
                        </span>
                        <span className="font-semibold text-gray-900">{d.value}</span>
                    </li>
                ))}
            </ul>
        </Card>
    )
}