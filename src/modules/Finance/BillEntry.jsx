import React, { useState } from 'react';
import { useERP } from '../../context/ERPContext';
import { Plus, Save } from 'lucide-react';

const BillEntry = ({ onSuccess }) => {
    const { state, createBill } = useERP();

    const [vendorId, setVendorId] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [dueDate, setDueDate] = useState('');
    const [invoiceNo, setInvoiceNo] = useState('');
    const [expenseAccountId, setExpenseAccountId] = useState('');
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        const vendor = state.vendors.find(v => v.id === vendorId);

        setTimeout(() => {
            createBill({
                vendorId,
                vendorName: vendor?.name || 'Unknown',
                date,
                dueDate,
                invoiceNo,
                expenseAccountId,
                amount: parseFloat(amount)
            });
            setLoading(false);
            if (onSuccess) onSuccess();
        }, 500); // Fake delay
    };

    // Filter for Expense accounts only
    const expenseAccounts = state.accounts.filter(a => a.type === 'Expense');

    return (
        <div className="card max-w-2xl mx-auto">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <div className="p-1.5 bg-indigo-100 rounded text-indigo-600">
                    <Plus size={18} />
                </div>
                Record New Bill
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="label">Vendor</label>
                        <select
                            className="input"
                            required
                            value={vendorId}
                            onChange={e => setVendorId(e.target.value)}
                        >
                            <option value="">Select Vendor</option>
                            {state.vendors.map(v => (
                                <option key={v.id} value={v.id}>{v.name}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="label">Invoice #</label>
                        <input
                            type="text"
                            className="input"
                            required
                            value={invoiceNo}
                            onChange={e => setInvoiceNo(e.target.value)}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="label">Bill Date</label>
                        <input
                            type="date"
                            className="input"
                            required
                            value={date}
                            onChange={e => setDate(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="label">Due Date</label>
                        <input
                            type="date"
                            className="input"
                            required
                            value={dueDate}
                            onChange={e => setDueDate(e.target.value)}
                        />
                    </div>
                </div>

                <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                    <h4 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wider">Expense Details</h4>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-2">
                            <label className="label text-xs">Expense Account (Debit)</label>
                            <select
                                className="input"
                                required
                                value={expenseAccountId}
                                onChange={e => setExpenseAccountId(e.target.value)}
                            >
                                <option value="">Select Account</option>
                                {expenseAccounts.map(a => (
                                    <option key={a.id} value={a.id}>{a.code} - {a.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="label text-xs">Amount</label>
                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                placeholder="0.00"
                                className="input text-right font-medium"
                                required
                                value={amount}
                                onChange={e => setAmount(e.target.value)}
                            />
                        </div>
                    </div>
                    <p className="mt-2 text-xs text-slate-500 italic">
                        * This will also Credit Accounts Payable (Liabilities) automatically.
                    </p>
                </div>

                <div className="flex justify-end pt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary px-8"
                    >
                        {loading ? 'Processing...' : 'Save Bill'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default BillEntry;
