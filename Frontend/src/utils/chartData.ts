import type { Transaction, TransactionType } from '../types/Inventory'

export const TYPES: TransactionType[] = ['SALE', 'PURCHASE', 'RETURN_TO_SUPPLIER']

export function countByType(tx: Transaction[]) {
    return TYPES.map((type) => ({
        type,
        count: tx.filter((t) => t.type === type).length,
    }))
}

export function amountByType(tx: Transaction[]) {
    return TYPES.map((type) => ({
        type,
        amount: tx.filter((t) => t.type === type).reduce((sum, t) => sum + t.totalAmount, 0),
    }))
}

// month = 'YYYY-MM', har din ka amount type ke hisaab se
export function dailyAmount(tx: Transaction[], month: string) {
    const [y, m] = month.split('-').map(Number)
    const days = new Date(y, m, 0).getDate()
    const rows = Array.from({ length: days }, (_, i) => ({
        day: i + 1,
        SALE: 0,
        PURCHASE: 0,
        RETURN_TO_SUPPLIER: 0,
    }))
    tx.forEach((t) => {
        if (t.createdAt.slice(0, 7) === month) {
            const day = Number(t.createdAt.slice(8, 10))
            rows[day - 1][t.type] += t.totalAmount
        }
    })
    return rows
}