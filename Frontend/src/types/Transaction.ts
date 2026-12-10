export type Transaction = 'purchase' | 'sale';

export interface TransactionItem {
    id?: number;
    productId: number;
    unitPrice: number;
    qty: number;
    lineTotal?: number;
}

export interface TransactionRecord {
    id: number;
    type: Transaction;
    supplierId?: number | null;
    items: TransactionItem[];
    totalAmount: number;
    totalUnits: number;
    note?: string | null;
    transactionDate: string;
}