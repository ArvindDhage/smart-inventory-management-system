import { useState, type ReactNode } from 'react'
import { ProductContext } from './ProductContext'
import { mockProducts } from '../mock/MockData'
import type { Product } from '../types/Inventory'

export default function ProductProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>(mockProducts)

    const addProduct = (data: Omit<Product, 'id'>) => {
        setProducts((prev) => {
            const nextId = Math.max(0, ...prev.map((p) => p.id)) + 1
            return [{ id: nextId, ...data }, ...prev]
        })
    }

    const updateProduct = (id: number, data: Omit<Product, 'id'>) => {
        setProducts((prev) => prev.map((p) => (p.id === id ? { id, ...data } : p)))
    }

    const deleteProduct = (id: number) => {
        setProducts((prev) => prev.filter((p) => p.id !== id))
    }

    return (
        <ProductContext value={{ products, addProduct, updateProduct, deleteProduct }}>
            {children}
        </ProductContext>
    )
}