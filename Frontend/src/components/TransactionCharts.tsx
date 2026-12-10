import { useState } from 'react'
import {
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, Legend, PieChart, Pie, Cell,
} from 'recharts'
import type { Transaction } from '../types/Inventory'
import { countByType, amountByType, dailyAmount } from '../utils/chartData'

const COLORS = {
    SALE: '#008080',
    PURCHASE: '#3b82f6',
    RETURN_TO_SUPPLIER: '#f59e0b',
}

export default function TransactionCharts({ transactions }: { transactions: Transaction[] }) {
    const [month, setMonth] = useState('2026-12')

    const counts = countByType(transactions)
    const amounts = amountByType(transactions)
    const daily = dailyAmount(transactions, month)

    return (
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Chart A: Count by type */}
            <div className="rounded-xl bg-white p-5 shadow">
                <h2 className="mb-4 font-semibold text-gray-700">Transaction Counts by Type</h2>
                <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={counts}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="type" fontSize={12} />
                            <YAxis allowDecimals={false} />
                            <Tooltip />
                            <Bar dataKey="count" fill="#008080" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Chart B: Amount by type (pie) */}
            <div className="rounded-xl bg-white p-5 shadow">
                <h2 className="mb-4 font-semibold text-gray-700">Total Transaction Amount by Type</h2>
                <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie data={amounts} dataKey="amount" nameKey="type" outerRadius={100}>
                                {amounts.map((a) => (
                                    <Cell key={a.type} fill={COLORS[a.type]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Chart C: Monthly (din ke hisaab se) */}
            <div className="rounded-xl bg-white p-5 shadow lg:col-span-2">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="font-semibold text-gray-700">Monthly Transaction Chart</h2>
                    <input
                        type="month"
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        className="rounded border border-gray-300 px-2 py-1 text-sm"
                    />
                </div>
                <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={daily}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="day" fontSize={12} />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="SALE" fill={COLORS.SALE} />
                            <Bar dataKey="PURCHASE" fill={COLORS.PURCHASE} />
                            <Bar dataKey="RETURN_TO_SUPPLIER" fill={COLORS.RETURN_TO_SUPPLIER} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    )
}