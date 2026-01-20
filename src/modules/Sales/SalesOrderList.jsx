import React, { useState } from 'react';
import { useERP } from '../../context/ERPContext';
import { formatCurrency } from '../../lib/utils';
import { Box, Send, FileText, CheckCircle, Tag } from 'lucide-react';
import TransactionExplainer from '../../components/TransactionExplainer';
import ModuleGuide from '../../components/ui/ModuleGuide';

const SalesOrderList = () => {
    const { state, createSO, fulfillSO, invoiceSO } = useERP();
    const [showForm, setShowForm] = useState(false);

    // Form State
    const [customerId, setCustomerId] = useState('');
    const [items, setItems] = useState([{ itemId: '', qty: 1, discount: 0 }]);

    // Transaction Feedback
    const [recentTxn, setRecentTxn] = useState(null);

    // Check if Discounts are enabled in Config
    const discountEnabled = !!state.systemConfig?.discountAccountId;

    const handleSubmit = (e) => {
        e.preventDefault();
        const customer = state.customers.find(c => c.id === customerId);
        const lineItems = items.map(line => {
            const product = state.items.find(i => i.id === line.itemId);
            return {
                ...line,
                price: product.price,
                name: product.name
            };
        });

        createSO({
            customerId,
            customerName: customer.name,
            date: new Date().toISOString().split('T')[0],
            lines: lineItems
        });
        setShowForm(false);
        setItems([{ itemId: '', qty: 1, discount: 0 }]);
    };

    const handleFulfill = (soId) => {
        const txn = fulfillSO(soId);
        if (txn) setRecentTxn(txn);
    };

    const handleInvoice = (soId) => {
        const txn = invoiceSO(soId);
        if (txn) setRecentTxn(txn);
    };

    const addItemLine = () => setItems([...items, { itemId: '', qty: 1, discount: 0 }]);

    return (
        <div className="space-y-6">
            <TransactionExplainer transaction={recentTxn} onClose={() => setRecentTxn(null)} />

            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Sales (OTC)</h1>
                    <p className="text-slate-500">Manage Orders, Fulfillment, and Invoicing.</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
                    {showForm ? 'Cancel' : '+ New Sales Order'}
                </button>
            </div>

            {showForm && (
                <div className="card border-indigo-100 bg-indigo-50/50">
                    <h3 className="font-bold mb-4">Create Sales Order</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="label">Customer</label>
                                <select className="input" required onChange={e => setCustomerId(e.target.value)}>
                                    <option value="">Select Customer</option>
                                    {state.customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="space-y-2 mb-4">
                            <label className="label">Items</label>
                            {items.map((line, idx) => (
                                <div key={idx} className="flex gap-2">
                                    <select className="input flex-1" required onChange={e => {
                                        const newItems = [...items];
                                        newItems[idx].itemId = e.target.value;
                                        setItems(newItems);
                                    }}>
                                        <option value="">Select Item</option>
                                        {state.items.map(i => <option key={i.id} value={i.id}>{i.sku} - {i.name}</option>)}
                                    </select>
                                    <input placeholder="Qty" type="number" className="input w-20" min="1" value={line.qty} onChange={e => {
                                        const newItems = [...items];
                                        newItems[idx].qty = parseInt(e.target.value);
                                        setItems(newItems);
                                    }} />

                                    {discountEnabled && (
                                        <div className="relative">
                                            <input
                                                placeholder="Disc ($)"
                                                type="number"
                                                className="input w-24 pl-8 border-amber-300 bg-amber-50"
                                                min="0"
                                                value={line.discount}
                                                onChange={e => {
                                                    const newItems = [...items];
                                                    newItems[idx].discount = parseFloat(e.target.value);
                                                    setItems(newItems);
                                                }}
                                            />
                                            <Tag size={14} className="absolute left-2.5 top-3 text-amber-500" />
                                        </div>
                                    )}
                                </div>
                            ))}
                            <button type="button" onClick={addItemLine} className="text-sm text-indigo-600 font-medium">+ Add Item</button>
                        </div>
                        <button type="submit" className="btn btn-primary">Create Order</button>
                    </form>
                </div>
            )}

            <div className="card !p-0 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-slate-50 text-xs text-slate-500 uppercase font-semibold">
                        <tr>
                            <th className="px-6 py-3 text-left">SO #</th>
                            <th className="px-6 py-3 text-left">Customer</th>
                            <th className="px-6 py-3 text-left">Date</th>
                            <th className="px-6 py-3 text-left">Status</th>
                            <th className="px-6 py-3 text-right">Amount</th>
                            {discountEnabled && <th className="px-6 py-3 text-right">Discount</th>}
                            <th className="px-6 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {state.salesOrders.map(so => {
                            const total = so.lines.reduce((sum, l) => sum + (l.qty * l.price), 0);
                            const discount = so.lines.reduce((sum, l) => sum + (l.discount || 0), 0);

                            return (
                                <tr key={so.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 font-mono text-sm text-indigo-600 font-medium">{so.id}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-slate-800">{so.customerName}</td>
                                    <td className="px-6 py-4 text-sm text-slate-500">{so.date}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                                      ${so.status === 'Pending Fulfillment' ? 'bg-orange-100 text-orange-800' :
                                                so.status === 'Fulfilled' ? 'bg-blue-100 text-blue-800' :
                                                    'bg-green-100 text-green-800'}`}>
                                            {so.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-right font-bold text-slate-700">{formatCurrency(total - discount)}</td>
                                    {discountEnabled && (
                                        <td className="px-6 py-4 text-sm text-right text-amber-600 font-medium">
                                            {discount > 0 ? `-${formatCurrency(discount)}` : '-'}
                                        </td>
                                    )}
                                    <td className="px-6 py-4 text-center">
                                        {so.status === 'Pending Fulfillment' && (
                                            <button onClick={() => handleFulfill(so.id)} className="btn btn-outline text-xs py-1 px-3 flex items-center gap-1 mx-auto text-orange-600 bg-orange-50 border-orange-200">
                                                <Box size={14} /> Fulfill
                                            </button>
                                        )}
                                        {so.status === 'Fulfilled' && (
                                            <button onClick={() => handleInvoice(so.id)} className="btn btn-outline text-xs py-1 px-3 flex items-center gap-1 mx-auto text-blue-600 bg-blue-50 border-blue-200">
                                                <FileText size={14} /> Invoice
                                            </button>
                                        )}
                                        {so.status === 'Invoiced' && <CheckCircle size={18} className="mx-auto text-green-500" />}
                                    </td>
                                </tr>
                            );
                        })}
                        {state.salesOrders.length === 0 && (
                            <tr>
                                <td colSpan={discountEnabled ? 7 : 6} className="text-center py-8 text-slate-500">No sales orders found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <ModuleGuide
                title="Order to Cash (OTC) Workflow"
                steps={[
                    { title: "Create Sales Order", description: "Log an order from a customer. This is a non-posting transaction (No GL Impact)." },
                    { title: "Fulfill (Ship)", description: "Goods leave the warehouse. System recognizes Cost of Goods Sold (COGS) and reduces Inventory Asset." },
                    { title: "Invoice Customer", description: "Send the bill. System recognizes Revenue and creates an Account Receivable." }
                ]}
                tips={["If you have configured a 'Sales Discount' account in Settings, discounts will be tracked separately instead of just reducing revenue!"]}
            />
        </div>
    );
};

export default SalesOrderList;
