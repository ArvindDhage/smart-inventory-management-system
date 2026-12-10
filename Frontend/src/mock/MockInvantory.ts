import type { Category, Supplier, Product, Transaction } from '../types/Inventory'

export const mockCategories: Category[] = [
    { id: 1, name: 'Sports' },
    { id: 2, name: 'Electronics' },
    { id: 3, name: 'Clothing' },
    { id: 4, name: 'Books' },
]

export const mockSuppliers: Supplier[] = [
    { id: 1, name: 'Delhi Supplier' },
    { id: 2, name: 'Lagos Supplier' },
    { id: 3, name: 'London Supplier' },
]

export const mockProducts: Product[] = [
    { id: 1, name: 'Mini Cooper Model', sku: 'SKU-1001', price: 1200, stock: 48, categoryId: 1, supplierId: 1 },
    { id: 2, name: 'Bicycle 2000 Model', sku: 'SKU-1002', price: 8500, stock: 3, categoryId: 1, supplierId: 2 },
    { id: 3, name: 'Adidas Size 44', sku: 'SKU-1003', price: 3200, stock: 22, categoryId: 3, supplierId: 1 },
    { id: 4, name: 'Indian Duvet', sku: 'SKU-1004', price: 2100, stock: 2, categoryId: 3, supplierId: 3 },
    { id: 5, name: 'Bluetooth Speaker', sku: 'SKU-1005', price: 1800, stock: 15, categoryId: 2, supplierId: 2 },
]

export const mockTransactions: Transaction[] = [
    { id: 1, type: 'SALE', status: 'COMPLETED', totalAmount: 5975, totalProducts: 3, userId: 2, createdAt: '2026-12-01T10:15:00Z' },
    { id: 2, type: 'PURCHASE', status: 'COMPLETED', totalAmount: 24000, totalProducts: 20, userId: 1, createdAt: '2026-12-02T09:00:00Z' },
    { id: 3, type: 'SALE', status: 'COMPLETED', totalAmount: 3200, totalProducts: 1, userId: 2, createdAt: '2026-12-03T14:30:00Z' },
    { id: 4, type: 'RETURN_TO_SUPPLIER', status: 'PENDING', totalAmount: 2100, totalProducts: 1, userId: 2, createdAt: '2026-12-05T11:45:00Z' },
    { id: 5, type: 'SALE', status: 'COMPLETED', totalAmount: 8500, totalProducts: 1, userId: 1, createdAt: '2026-12-06T16:20:00Z' },
    { id: 6, type: 'PURCHASE', status: 'COMPLETED', totalAmount: 12500, totalProducts: 10, userId: 2, createdAt: '2026-12-07T10:00:00Z' },
]