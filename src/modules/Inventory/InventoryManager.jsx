import React, { useState } from 'react';
import { useERP } from '../../context/ERPContext';
import { formatCurrency } from '../../lib/utils';
import { Search, RotateCw, Plus, Minus, Package } from 'lucide-react';
import Modal from '../../components/ui/Modal';

const InventoryManager = () => {
    const { state, adjustStock } = useERP();
    const [searchTerm, setSearchTerm] = useState('');

    // Modal State
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [adjType, setAdjType] = useState('add'); // 'add' or 'remove'
    const [qty, setQty] = useState('');
    const [reason, setReason] = useState('');

    const openAdjustmentModal = (item, type) => {
        setSelectedItem(item);
        setAdjType(type);
        setQty('');
        setReason('');
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!qty || isNaN(qty) || !selectedItem) return;

        const numQty = parseInt(qty);
        // Ensure we don't remove more than we have
        if (adjType === 'remove' && numQty > selectedItem.soh) {
            alert("Cannot remove more stock than available!");
            return;
        }

        const adjustment = adjType === 'add' ? numQty : -numQty;
        const finalReason = reason.trim() || (adjType === 'add' ? "Stock Purchase" : "Stock Usage/Shrinkage");

        adjustStock(selectedItem.id, adjustment, finalReason);
        setIsModalOpen(false);
    };

    const filteredItems = state.items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Inventory Management</h1>
                    <p className="text-slate-500">Track items, stock levels, and valuations.</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search SKU or Name..."
                            className="pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <table className="w-full">
                    <thead className="bg-slate-50 text-xs text-slate-500 uppercase font-bold tracking-wider">
                        <tr>
                            <th className="px-6 py-4 text-left">SKU</th>
                            <th className="px-6 py-4 text-left">Item Name</th>
                            <th className="px-6 py-4 text-right">Cost</th>
                            <th className="px-6 py-4 text-right">Sales Price</th>
                            <th className="px-6 py-4 text-center">Stock on Hand</th>
                            <th className="px-6 py-4 text-right">Total Value</th>
                            <th className="px-6 py-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {filteredItems.map(item => (
                            <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                                <td className="px-6 py-4 text-sm font-mono text-slate-600 font-medium">{item.sku}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                                            <Package size={16} />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-slate-800">{item.name}</div>
                                            <div className="text-xs text-slate-500">{item.description}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-sm text-right text-slate-600 font-medium">{formatCurrency(item.cost)}</td>
                                <td className="px-6 py-4 text-sm text-right text-slate-600">{formatCurrency(item.price)}</td>
                                <td className="px-6 py-4 text-center">
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${item.soh < 10
                                            ? 'bg-red-100 text-red-700 border border-red-200'
                                            : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                                        }`}>
                                        {item.soh} Units
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-sm font-bold text-right text-slate-900">
                                    {formatCurrency(item.soh * item.cost)}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <div className="flex justify-center gap-2">
                                        <button
                                            onClick={() => openAdjustmentModal(item, 'add')}
                                            className="p-1.5 hover:bg-emerald-50 rounded-lg text-emerald-600 hover:text-emerald-700 transition border border-transparent hover:border-emerald-200"
                                            title="Add Stock">
                                            <Plus size={16} />
                                        </button>
                                        <button
                                            onClick={() => openAdjustmentModal(item, 'remove')}
                                            className="p-1.5 hover:bg-amber-50 rounded-lg text-amber-600 hover:text-amber-700 transition border border-transparent hover:border-amber-200"
                                            title="Remove Stock">
                                            <Minus size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredItems.length === 0 && (
                    <div className="p-12 text-center text-slate-400">
                        <p>No items found matching your search.</p>
                    </div>
                )}
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-xl flex gap-3 items-start border border-blue-100 shadow-sm">
                <div className="bg-white p-2 rounded-lg shadow-sm text-blue-600 mt-0.5">
                    <RotateCw size={18} />
                </div>
                <div>
                    <h4 className="font-bold text-blue-900 text-sm">Automated GL Entries</h4>
                    <p className="text-xs text-blue-700 mt-1 leading-relaxed">
                        Adjusting stock automatically posts journal entries to keep Finance and Operations in sync.
                        <br />
                        <b>Add Stock:</b> Debit Inventory Asset, Credit Owner's Capital.
                        <br />
                        <b>Remove Stock:</b> Debit Cost of Goods Sold, Credit Inventory Asset.
                    </p>
                </div>
            </div>

            {/* Adjustment Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={adjType === 'add' ? 'Add Stock Level' : 'Remove Stock'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 mb-4">
                        <div className="text-xs text-slate-500 uppercase font-semibold">Selected Item</div>
                        <div className="font-bold text-slate-800">{selectedItem?.name}</div>
                        <div className="text-sm text-slate-600 font-mono">{selectedItem?.sku}</div>
                        <div className="mt-2 text-xs flex gap-4">
                            <span>Current Qty: <b>{selectedItem?.soh}</b></span>
                            <span>Cost: <b>{selectedItem && formatCurrency(selectedItem.cost)}</b></span>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Quantity to {adjType === 'add' ? 'Add' : 'Remove'}
                        </label>
                        <input
                            type="number"
                            min="1"
                            autoFocus
                            required
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={qty}
                            onChange={e => setQty(e.target.value)}
                            placeholder="e.g. 10"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">
                            Reason for Adjustment
                        </label>
                        <input
                            type="text"
                            className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={reason}
                            onChange={e => setReason(e.target.value)}
                            placeholder={adjType === 'add' ? "e.g. Purchase, Found Inventory" : "e.g. Damaged, Lost, Sold"}
                        />
                    </div>

                    <div className="flex gap-3 mt-6">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="flex-1 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 font-medium transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className={`flex-1 px-4 py-2 rounded-lg text-white font-medium shadow-sm transition ${adjType === 'add'
                                    ? 'bg-emerald-600 hover:bg-emerald-700'
                                    : 'bg-amber-600 hover:bg-amber-700'
                                }`}
                        >
                            Confirm {adjType === 'add' ? 'Addition' : 'Removal'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default InventoryManager;
