import React, { useState } from 'react';
import { useERP } from '../../context/ERPContext';
import { formatCurrency } from '../../lib/utils';
import { ShoppingBag, Truck, CheckCircle, Package, FileText } from 'lucide-react';
import ModuleGuide from '../../components/ui/ModuleGuide';

const PurchaseOrderList = () => {
    const { state, createPO, receivePO, billPO } = useERP();
    const [showForm, setShowForm] = useState(false);

    // Form State
    const [vendorId, setVendorId] = useState('');
    const [items, setItems] = useState([{ itemId: '', qty: 1 }]);

    const handleSubmit = (e) => {
        e.preventDefault();
        const vendor = state.vendors.find(v => v.id === vendorId);
        // Hydrate items with cost for the PO record
        const lineItems = items.map(line => {
            const product = state.items.find(i => i.id === line.itemId);
            return { ...line, cost: product.cost, name: product.name };
        });

        createPO({
            vendorId,
            vendorName: vendor.name,
            date: new Date().toISOString().split('T')[0],
            lines: lineItems
        });
        setShowForm(false);
        setItems([{ itemId: '', qty: 1 }]);
    };

    const addItemLine = () => setItems([...items, { itemId: '', qty: 1 }]);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Procurement</h1>
                    <p className="text-slate-500">Manage Purchase Orders and Receipts.</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
                    {showForm ? 'Cancel' : '+ New Purchase Order'}
                </button>
            </div>

            {showForm && (
                <div className="card border-indigo-100 bg-indigo-50/50">
                    <h3 className="font-bold mb-4">Create Purchase Order</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="label">Vendor</label>
                                <select className="input" required onChange={e => setVendorId(e.target.value)}>
                                    <option value="">Select Vendor</option>
                                    {state.vendors.map(v => <option key={v.id} value={v.id}>{v.name}</option>)}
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
                                    <input type="number" className="input w-24" min="1" value={line.qty} onChange={e => {
                                        const newItems = [...items];
                                        newItems[idx].qty = parseInt(e.target.value);
                                        setItems(newItems);
                                    }} />
                                </div>
                            ))}
                            <button type="button" onClick={addItemLine} className="text-sm text-indigo-600 font-medium">+ Add Item</button>
                        </div>
                        <button type="submit" className="btn btn-primary">Issue PO</button>
                    </form>
                </div>
            )}

            <div className="card !p-0 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-slate-50 text-xs text-slate-500 uppercase font-semibold">
                        <tr>
                            <th className="px-6 py-3 text-left">PO #</th>
                            <th className="px-6 py-3 text-left">Vendor</th>
                            <th className="px-6 py-3 text-left">Date</th>
                            <th className="px-6 py-3 text-left">Status</th>
                            <th className="px-6 py-3 text-right">Total</th>
                            <th className="px-6 py-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {state.purchaseOrders.map(po => {
                            const total = po.lines.reduce((sum, l) => sum + (l.qty * l.cost), 0);
                            return (
                                <tr key={po.id} className="hover:bg-slate-50">
                                    <td className="px-6 py-4 font-mono text-sm text-indigo-600 font-medium">{po.id}</td>
                                    <td className="px-6 py-4 text-sm font-medium text-slate-800">{po.vendorName}</td>
                                    <td className="px-6 py-4 text-sm text-slate-500">{po.date}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                                      ${po.status === 'Open' ? 'bg-blue-100 text-blue-800' :
                                                po.status === 'Received' ? 'bg-amber-100 text-amber-800' :
                                                    'bg-green-100 text-green-800'}`}>
                                            {po.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-right font-bold text-slate-700">{formatCurrency(total)}</td>
                                    <td className="px-6 py-4 text-center">
                                        {po.status === 'Open' && (
                                            <button onClick={() => receivePO(po.id)} className="btn btn-outline text-xs py-1 px-3 flex items-center gap-1 mx-auto text-indigo-600 bg-indigo-50 border-indigo-200">
                                                <Truck size={14} /> Receive
                                            </button>
                                        )}
                                        {po.status === 'Received' && (
                                            <button onClick={() => billPO(po.id)} className="btn btn-outline text-xs py-1 px-3 flex items-center gap-1 mx-auto text-amber-600 bg-amber-50 border-amber-200">
                                                <FileText size={14} /> Create Bill
                                            </button>
                                        )}
                                        {po.status === 'Billed' && <CheckCircle size={18} className="mx-auto text-green-500" />}
                                    </td>
                                </tr>
                            );
                        })}
                        {state.purchaseOrders.length === 0 && (
                            <tr>
                                <td colSpan="6" className="text-center py-8 text-slate-500">No purchase orders found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <ModuleGuide
                title="Procure to Pay (P2P) Workflow"
                steps={[
                    { title: "Issue PO", description: "Send an order to a vendor. This is a commitment but has no GL impact yet." },
                    { title: "Receive Goods", description: "Items arrive. We increase Inventory Asset and record a liability (Accrued Purchases) since the bill hasn't arrived." },
                    { title: "Enter Bill", description: "Vendor sends the invoice. We move the liability from Accrued Purchases to Accounts Payable." }
                ]}
                tips={["Using Accrued Purchases (Goods Received Not Invoiced) ensures we don't overstate our profit if we sell items before paying for them!"]}
            />
        </div>
    );
};

export default PurchaseOrderList;
