import type { Category, Supplier, Product, Transaction } from '../types/Inventory'


export const mockSuppliers: Supplier[] = [
    { id: 1, name: 'Delhi Supplier', active: true },
    { id: 2, name: 'Lagos Supplier', active: true },
    { id: 3, name: 'London Supplier', active: false },
]

export const mockProducts: Product[] = [
    { id: 1, name: 'Mini Cooper Model', sku: 'SKU-1001', price: 1200, stock: 48, categoryId: 1, supplierId: 1, image: '/images/products/mini-cooper.jpg' },
    { id: 2, name: 'Bicycle 2000 Model', sku: 'SKU-1002', price: 8500, stock: 3, categoryId: 1, supplierId: 2, image: '/images/products/bicycle.jpg' },
    { id: 3, name: 'Adidas Size 44', sku: 'SKU-1003', price: 3200, stock: 22, categoryId: 3, supplierId: 1, image: '/images/products/adidas-shoes.jpg' },
    { id: 4, name: 'Indian Duvet', sku: 'SKU-1004', price: 2100, stock: 2, categoryId: 5, supplierId: 3, image: '/images/products/duvet.jpg' },
    { id: 5, name: 'Bluetooth Speaker', sku: 'SKU-1005', price: 1800, stock: 15, categoryId: 2, supplierId: 2, image: '/images/products/bluetooth-speaker.jpg' },
    { id: 6, name: 'Gold Necklace', sku: 'SKU-1006', price: 45000, stock: 4, categoryId: 6, supplierId: 1, image: '/images/products/gold-necklace.jpg' },
    { id: 7, name: 'Paracetamol 500mg', sku: 'SKU-1007', price: 30, stock: 1, categoryId: 7, supplierId: 3, image: '/images/products/paracetamol.jpg' },
    { id: 8, name: 'Novel Book Set', sku: 'SKU-1008', price: 950, stock: 30, categoryId: 4, supplierId: 2, image: '/images/products/novel-books.jpg' },
    { id: 9, name: 'Sony Headphones', sku: 'SKU-1009', price: 24990, stock: 18, categoryId: 2, supplierId: 2, image: '/images/products/sony-headphones.jpg' },
]

export const mockTransactions: Transaction[] = [
    { id: 1, invoice: 'INV-1001', productName: 'Adidas Size 44', type: 'SALE', status: 'COMPLETED', totalAmount: 5975, totalProducts: 3, userId: 2, createdAt: '2026-12-01T10:15:00Z' },
    { id: 2, invoice: 'INV-1002', productName: 'Bluetooth Speaker', type: 'PURCHASE', status: 'COMPLETED', totalAmount: 24000, totalProducts: 20, userId: 1, createdAt: '2026-12-02T09:00:00Z' },
    { id: 3, invoice: 'INV-1003', productName: 'Adidas Size 44', type: 'SALE', status: 'COMPLETED', totalAmount: 3200, totalProducts: 1, userId: 2, createdAt: '2026-12-03T14:30:00Z' },
    { id: 4, invoice: 'INV-1004', productName: 'Indian Duvet', type: 'RETURN_TO_SUPPLIER', status: 'PENDING', totalAmount: 2100, totalProducts: 1, userId: 2, createdAt: '2026-12-05T11:45:00Z' },
    { id: 5, invoice: 'INV-1005', productName: 'Bicycle 2000 Model', type: 'SALE', status: 'COMPLETED', totalAmount: 8500, totalProducts: 1, userId: 1, createdAt: '2026-12-06T16:20:00Z' },
    { id: 6, invoice: 'INV-1006', productName: 'Sony Headphones', type: 'PURCHASE', status: 'COMPLETED', totalAmount: 74970, totalProducts: 3, userId: 2, createdAt: '2026-12-09T10:00:00Z' },
]

// Inventory overview chart ke liye (pichle 7 mahine ki stock value)
export const mockInventoryTrend = [
    { month: 'Jun', value: 210000 },
    { month: 'Jul', value: 290000 },
    { month: 'Aug', value: 340000 },
    { month: 'Sep', value: 420000 },
    { month: 'Oct', value: 560000 },
    { month: 'Nov', value: 690000 },
    { month: 'Dec', value: 843050 },
]
export const mockCategories: Category[] = [
    { id: 1, name: 'Sports' },
    { id: 2, name: 'Electronics' },
    { id: 3, name: 'Clothing' },
    { id: 4, name: 'Books' },
    { id: 5, name: 'Bedding' },
    { id: 6, name: 'Jewelry' },
    { id: 7, name: 'Pharmaceuticals' },
]