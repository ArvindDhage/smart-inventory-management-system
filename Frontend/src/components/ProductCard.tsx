import { useState } from 'react'
import { Box, ChevronRight } from 'lucide-react'
import type { Product } from '../types/Inventory'
import { formatINR } from '../utils/format'
import { Link } from 'react-router'

const LOW_STOCK_LIMIT = 5

interface ProductCardProps {
    product: Product
    categoryName: string
}

export default function ProductCard({ product, categoryName }: ProductCardProps) {
    const [imageBroken, setImageBroken] = useState(false)

    const status =
        product.stock === 0
            ? { label: 'Out of stock', cls: 'text-red-600' }
            : product.stock < LOW_STOCK_LIMIT
              ? { label: 'Low stock', cls: 'text-orange-600' }
              : { label: 'In stock', cls: 'text-emerald-700' }

    return (
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            {/* Image area */}
            <div className="relative flex h-44 items-center justify-center bg-linear-to-br from-gray-100 to-gray-200">
                <span className={`absolute left-4 top-4 rounded-md bg-white px-2 py-1 text-[11px] font-semibold shadow-sm ${status.cls}`}>
                    {status.label}
                </span>

                {product.image && !imageBroken ? (
                    <img
                        src={product.image}
                        alt={product.name}
                        onError={() => setImageBroken(true)}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-gray-600 text-white shadow-xl">
                        <Box size={40} />
                    </div>
                )}
            </div>

            {/* Details */}
            <div className="p-5">
                <p className="text-[11px] font-semibold tracking-widest text-brand">{categoryName.toUpperCase()}</p>
                <h3 className="mt-1 text-lg font-semibold text-gray-900">{product.name}</h3>
                <p className="mt-1 text-xs text-gray-400">{product.sku}</p>

                <div className="mt-4 flex gap-8 border-t border-gray-100 pt-4">
                    <div>
                        <p className="text-[11px] text-gray-400">Price</p>
                        <p className="mt-0.5 text-sm font-semibold text-gray-900">{formatINR(product.price)}</p>
                    </div>
                    <div>
                        <p className="text-[11px] text-gray-400">Available</p>
                        <p className="mt-0.5 text-sm font-semibold text-gray-900">{product.stock} units</p>
                    </div>
                </div>

                <Link
                           to={`/product/${product.id}`}
                             className="mt-4 flex w-full items-center justify-center gap-1 rounded-xl bg-gray-50 py-3 text-sm font-semibold text-brand transition hover:bg-brand-soft">
                            View product <ChevronRight size={16} />
                             </Link>
            </div>
        </div>
    )
}