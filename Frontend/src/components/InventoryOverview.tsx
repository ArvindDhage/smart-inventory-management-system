import { ResponsiveContainer, AreaChart, Area, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts'
import Card from './Card'
import { mockInventoryTrend } from '../mock/MockData'
import { formatINR } from '../utils/format'

export default function InventoryOverview() {
    return (
        <Card title="Inventory overview" subtitle="Stock value across the last 7 months" className="lg:col-span-2">
            <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={mockInventoryTrend} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="invGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6d5bd0" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#6d5bd0" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid vertical={false} stroke="#f0f0f0" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={12} />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            fontSize={12}
                            tickFormatter={(v) => `₹${v / 1000}k`}
                        />
                        <Tooltip formatter={(value) => formatINR(Number(value))} />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#6d5bd0"
                            strokeWidth={3}
                            fill="url(#invGradient)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    )
}