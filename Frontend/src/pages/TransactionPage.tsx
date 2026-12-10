import { useState } from 'react'
import { mockProducts, mockSuppliers } from '../mock/MockInvantory';

interface Line {
    key: string;
    productId: string;
    unitPrice: number;
    qty: number;
}

const newLine = (): Line => ({ key: crypto.randomUUID(), productId: '', unitPrice: 0, qty: 1 });

const control =
    'h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 transition-all duration-200 hover:border-slate-300 focus:border-violet-500 focus:outline-none focus:ring-4 focus:ring-violet-500/10';

const lineGrid =
    'grid grid-cols-[minmax(0,2.4fr)_1fr_5rem_1fr_4.5rem] items-center gap-3';

const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });


export default function TransactionPage() {
    const [type, setType] = useState<'purchase' | 'sale'>('purchase');
    const [supplierId, setSupplierId] = useState('');
    const [note, setNote] = useState('');
    const [lines, setLines] = useState<Line[]>([newLine()]);
    const [submitted, setSubmitted] = useState(false);

    const updateLine = (key: string, patch: Partial<Line>) =>
        setLines((ls) => ls.map((l) => (l.key === key ? { ...l, ...patch } : l)));

    const selectProduct = (key: string, productId: string) => {
        const p = mockProducts.find((x) => x.id === Number(productId));
        const unitPrice = p ? (type === 'purchase' ? p.price : p.price) : 0;
        updateLine(key, { productId, unitPrice });
    };

    const valid = lines.filter((l) => l.productId && l.qty > 0);
    const units = valid.reduce((sum, l) => sum + l.qty, 0);
    const total = valid.reduce((sum, l) => sum + l.qty * l.unitPrice, 0);
    const canSubmit = valid.length > 0 && (type === 'sale' || supplierId !== '');

    const handleSubmit = () => {
        const payload = {
            type,
            supplierId: type === 'purchase' ? supplierId : null,
            note: note.trim() || null,
            items: valid.map(({ productId, unitPrice, qty }) => ({ productId, unitPrice, qty })),
        };
        console.log('Submit transaction', payload); // TODO: POST to your API
        setSubmitted(true);
    };

    const isPurchase = type === 'purchase';

    return (
        <div className="mx-auto max-w-6xl pb-10">

            {/* Page Header */}
            <header className="mb-8 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-slate-400">
                    <span>Inventory</span>
                    <span>/</span>
                    <span className="font-semibold text-slate-600">Transactions</span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                            New transaction
                        </h1>
                        <p className="mt-2 text-sm text-slate-500">
                            Manage stock purchases and sales in one place.
                        </p>
                    </div>

                    <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-500 shadow-sm">
                        Inventory Management
                    </div>
                </div>
            </header>

            <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">

                {/* Main Form */}
                <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

                    {/* Form Header */}
                    <div className="border-b border-slate-100 px-6 py-5">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                                <svg xmlns="http://www.w3.org/2000/svg" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 5v14M5 12h14" />
                                </svg>
                            </div>
                            <div>
                                <h2 className="font-semibold text-slate-900">Transaction details</h2>
                                <p className="mt-0.5 text-xs text-slate-500">Enter the basic transaction information.</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6">

                        {/* Type and Supplier */}
                        <div className="grid gap-5 md:grid-cols-2">

                            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                                Transaction type

                                <select
                                    value={type}
                                    onChange={(e) => setType(e.target.value as 'purchase' | 'sale')}
                                    className={control}
                                >
                                    <option value="purchase">Purchase (Stock IN)</option>
                                    <option value="sale">Sale (Stock OUT)</option>
                                </select>
                            </label>

                            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                                Supplier

                                <select
                                    value={supplierId}
                                    onChange={(e) => setSupplierId(e.target.value)}
                                    className={control}
                                >
                                    <option value="">Select supplier</option>
                                    {mockSuppliers.map((s) => (
                                        <option key={s.id} value={s.id}>
                                            {s.name}
                                        </option>
                                    ))}
                                </select>
                            </label>

                        </div>

                        {/* Transaction Type Info */}
                        <div className={`mt-5 flex items-center gap-3 rounded-xl border p-4 ${isPurchase
                                ? 'border-violet-100 bg-violet-50/70'
                                : 'border-emerald-100 bg-emerald-50/70'
                            }`}>
                            <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${isPurchase
                                    ? 'bg-violet-100 text-violet-700'
                                    : 'bg-emerald-100 text-emerald-700'
                                }`}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    {isPurchase ? (
                                        <path d="M12 19V5m-7 7 7-7 7 7" />
                                    ) : (
                                        <path d="M12 5v14m-7-7 7 7 7-7" />
                                    )}
                                </svg>
                            </div>
                            <div>
                                <p className={`text-sm font-semibold ${isPurchase ? 'text-violet-800' : 'text-emerald-800'
                                    }`}>
                                    {isPurchase ? 'Stock incoming' : 'Stock outgoing'}
                                </p>
                                <p className="mt-0.5 text-xs text-slate-600">
                                    {isPurchase
                                        ? 'Products will be added to your inventory.'
                                        : 'Products will be deducted from your inventory.'}
                                </p>
                            </div>
                        </div>

                        {/* Products Section */}
                        <div className="mt-9">

                            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-lg font-semibold text-slate-900">
                                        Products
                                    </h2>
                                    <p className="mt-1 text-xs text-slate-500">
                                        Add products and specify their quantities.
                                    </p>
                                </div>

                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                                    {lines.length} {lines.length === 1 ? 'Item' : 'Items'}
                                </span>
                            </div>

                            <div className="overflow-x-auto rounded-xl border border-slate-200">

                                <div className="min-w-[650px]">

                                    {/* Table Header */}
                                    <div className={`${lineGrid} border-b border-slate-200 bg-white px-4 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500`}>
                                        <span>Product</span>
                                        <span>Unit price</span>
                                        <span>Qty</span>
                                        <span className="text-right">Line total</span>
                                        <span />
                                    </div>

                                    {/* Product Rows */}
                                    {lines.map((l, index) => (
                                        <div
                                            key={l.key}
                                            className={`${lineGrid} border-t border-slate-100 px-4 py-4 transition-colors hover:bg-violet-50/40`}
                                        >
                                            <div className="flex flex-col gap-1">
                                                <span className="text-[10px] font-medium text-slate-400">
                                                    ITEM {String(index + 1).padStart(2, '0')}
                                                </span>

                                                <select
                                                    value={l.productId}
                                                    onChange={(e) => selectProduct(l.key, e.target.value)}
                                                    className={control}
                                                >
                                                    <option value="">Select product</option>
                                                    {mockProducts.map((p) => (
                                                        <option key={p.id} value={p.id}>
                                                            {p.name}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <input
                                                type="number"
                                                min={0}
                                                value={l.unitPrice}
                                                onChange={(e) => updateLine(l.key, { unitPrice: Number(e.target.value) })}
                                                className={control}
                                            />

                                            <input
                                                type="number"
                                                min={0}
                                                value={l.qty}
                                                onChange={(e) => updateLine(l.key, { qty: Math.max(0, Number(e.target.value)) })}
                                                className={`${control} text-right`}
                                            />

                                            <span className="text-right text-sm font-semibold tabular-nums text-slate-900">
                                                {inr.format(l.qty * l.unitPrice)}
                                            </span>

                                            <button
                                                onClick={() => setLines((ls) => ls.filter((x) => x.key !== l.key))}
                                                className="flex items-center justify-center rounded-lg p-2 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                                                title="Remove product"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                                    <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" />
                                                </svg>
                                            </button>
                                        </div>
                                    ))}

                                </div>
                            </div>

                            {/* Add Product */}
                            <button
                                onClick={() => setLines((ls) => [...ls, newLine()])}
                                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-dashed border-violet-300 px-4 py-2.5 text-sm font-semibold text-violet-700 transition-all hover:border-violet-400 hover:bg-violet-50"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                                    <path d="M12 5v14M5 12h14" />
                                </svg>
                                Add another product
                            </button>

                        </div>
                    </div>
                </section>

                {/* Summary Sidebar */}
                <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-10">

                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="font-semibold text-slate-900">Order summary</h2>
                            <p className="text-xs text-slate-500">Transaction overview</p>
                        </div>
                    </div>

                    {/* Summary Details */}
                    <dl className="mt-7 space-y-4 text-sm">

                        <div className="flex items-center justify-between">
                            <dt className="text-slate-500">Products</dt>
                            <dd className="font-semibold tabular-nums text-slate-900">{valid.length}</dd>
                        </div>

                        <div className="flex items-center justify-between">
                            <dt className="text-slate-500">Total units</dt>
                            <dd className="font-semibold tabular-nums text-slate-900">{units}</dd>
                        </div>

                        <div className="flex items-center justify-between">
                            <dt className="text-slate-500">Transaction type</dt>
                            <dd className={`rounded-md px-2.5 py-1 text-xs font-semibold ${isPurchase
                                    ? 'bg-violet-100 text-violet-700'
                                    : 'bg-emerald-50 text-emerald-700'
                                }`}>
                                {isPurchase ? 'Purchase' : 'Sale'}
                            </dd>
                        </div>

                    </dl>

                    {/* Total */}
                    <div className="mt-7 rounded-xl bg-slate-50 p-4">
                        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                            Grand total
                        </p>

                        <div className="mt-2 text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
                            {inr.format(total)}
                        </div>
                    </div>

                    {/* Note */}
                    <label className="mt-6 flex flex-col gap-2 text-sm font-semibold text-slate-700">
                        Transaction note

                        <input
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Add a note (optional)"
                            className={control}
                        />
                    </label>

                    {/* Submit */}
                    <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={!canSubmit}
                        className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-violet-700 active:bg-violet-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600"
                    >
                        Submit transaction

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M5 12h14m-7-7 7 7-7 7" />
                        </svg>
                    </button>

                    {isPurchase && !supplierId && valid.length > 0 && (
                        <p className="mt-3 flex items-start gap-2 text-xs text-amber-700">
                            <span>ⓘ</span>
                            Select a supplier to submit a purchase.
                        </p>
                    )}

                    {submitted && (
                        <p className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-3 py-3 text-sm font-medium text-emerald-700">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="m5 12 4 4L19 6" />
                            </svg>
                            Transaction submitted.
                        </p>
                    )}

                    {/* Footer */}
                    <p className="mt-5 border-t border-slate-100 pt-4 text-center text-xs text-slate-400">
                        Please verify transaction details before submitting.
                    </p>

                </aside>
            </div>
        </div>
    )
}