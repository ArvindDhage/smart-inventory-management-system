import type { Product } from '../types/Inventory'

export interface ProductFormValues {
    name: string
    sku: string
    categoryId: string
    supplierId: string
    price: string
    stock: string
    image?: string
}

export const emptyProductForm: ProductFormValues = {
    name: '',
    sku: '',
    categoryId: '',
    supplierId: '',
    price: '',
    stock: '',
    image: undefined,
}

export function productToForm(p: Product): ProductFormValues {
    return {
        name: p.name,
        sku: p.sku,
        categoryId: String(p.categoryId),
        supplierId: String(p.supplierId),
        price: String(p.price),
        stock: String(p.stock),
        image: p.image,
    }
}

// Form ko check karke Product data banata hai. ignoreId = edit karte waqt wo product jise SKU check me chhodna hai.
export function parseProductForm(
    v: ProductFormValues,
    products: Product[],
    ignoreId?: number
): { error: string } | { data: Omit<Product, 'id'> } {
    const name = v.name.trim()
    const sku = v.sku.trim().toUpperCase()
    const price = Number(v.price)
    const stock = Number(v.stock)

    if (!name) return { error: 'Product name is required' }
    if (!sku) return { error: 'SKU is required' }
    if (products.some((p) => p.id !== ignoreId && p.sku.toUpperCase() === sku))
        return { error: 'This SKU already exists' }
    if (!v.categoryId) return { error: 'Please select a category' }
    if (!v.supplierId) return { error: 'Please select a supplier' }
    if (!(price > 0)) return { error: 'Price must be greater than 0' }
    if (v.stock === '' || !Number.isInteger(stock) || stock < 0)
        return { error: 'Stock must be a whole number, 0 or more' }

    return {
        data: {
            name,
            sku,
            price,
            stock,
            categoryId: Number(v.categoryId),
            supplierId: Number(v.supplierId),
            image: v.image,
        },
    }
}