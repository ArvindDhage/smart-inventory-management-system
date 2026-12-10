import type { ReactNode } from 'react'
import { MoreHorizontal } from 'lucide-react'

interface CardProps {
    title: string
    subtitle?: string
    action?: ReactNode
    className?: string
    children: ReactNode
}

export default function Card({ title, subtitle, action, className = '', children }: CardProps) {
    return (
        <div className={`rounded-2xl border border-gray-100 bg-white p-6 shadow-sm ${className}`}>
            <div className="mb-5 flex items-start justify-between">
                <div>
                    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
                    {subtitle && <p className="mt-0.5 text-sm text-gray-500">{subtitle}</p>}
                </div>
                {action ?? <MoreHorizontal size={20} className="text-gray-400" />}
            </div>
            {children}
        </div>
    )
}