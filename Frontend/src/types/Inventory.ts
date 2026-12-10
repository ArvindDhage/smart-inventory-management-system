export type TransactionType = 'SALE' | 'PURCHASE' | 'RETURN_TO_SUPPLIER'

export interface Category {
    id: number
    name: string
}

export interface Supplier {
    id: number
    name: string
}

export interface Product {
    id: number
    name: string
    sku: string
    price: number
    stock: number
    categoryId: number
    supplierId: number
}

export interface Transaction {
    id: number
    type: TransactionType
    status: 'COMPLETED' | 'PENDING'
    totalAmount: number
    totalProducts: number
    userId: number        // 1 = Admin, 2 = Manager
    createdAt: string     // ISO date
}