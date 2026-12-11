import { createContext, useContext } from 'react'
import type { Product } from '../types/Inventory'

type ProductContextType = {
    products: Product[]
    addProduct: (data: Omit<Product, 'id'>) => void
    updateProduct: (id: number, data: Omit<Product, 'id'>) => void
    deleteProduct: (id: number) => void
}

export const ProductContext = createContext<ProductContextType | undefined>(undefined)

export function useProducts() {
    const ctx = useContext(ProductContext)
    if (!ctx) throw new Error('useProducts must be used inside ProductProvider')
    return ctx
}