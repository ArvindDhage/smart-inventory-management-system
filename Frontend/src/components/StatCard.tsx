import type { LucideIcon } from 'lucide-react'

const tones = {
    purple: 'bg-brand-soft text-brand',
    blue: 'bg-sky-50 text-sky-600',
    orange: 'bg-orange-50 text-orange-500',
    green: 'bg-emerald-50 text-emerald-600',
}

interface StatCardProps {
    icon: LucideIcon
    tone: keyof typeof tones
    badge: string
    badgeType?: 'up' | 'down'
    label: string
    value: string | number
}

export default function StatCard({ icon: Icon, tone, badge, badgeType = 'up', label, value }: StatCardProps) {
    return (
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <div className="flex items-start justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tones[tone]}`}>
                    <Icon size={20} />
                </div>
                <span
                    className={`rounded-md px-2 py-0.5 text-xs font-semibold ${
                        badgeType === 'up' ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-orange-600'
                    }`}
                >
                    {badge}
                </span>
            </div>
            <p className="mt-5 text-sm text-gray-500">{label}</p>
            <p className="mt-1 text-3xl font-bold tracking-tight text-gray-900">{value}</p>
            <p className="mt-4 text-xs text-gray-400">Compared to last month</p>
        </div>
    )
}