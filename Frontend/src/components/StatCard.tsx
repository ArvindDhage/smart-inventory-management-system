interface StatCardProps {
    label: string
    value: string | number
    alert?: boolean   // true ho to lal rang (low stock ke liye)
}

export default function StatCard({ label, value, alert = false }: StatCardProps) {
    return (
        <div className="rounded-xl bg-white p-5 shadow">
            <p className="text-sm text-gray-500">{label}</p>
            <p className={`mt-2 text-3xl font-bold ${alert ? 'text-red-600' : 'text-brand'}`}>
                {value}
            </p>
        </div>
    )
}