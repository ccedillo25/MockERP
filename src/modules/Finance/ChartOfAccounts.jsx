import React, { useState } from 'react';
import { useERP } from '../../context/ERPContext';
import { formatCurrency } from '../../lib/utils';
import { Plus, X } from 'lucide-react';

const CreateAccountModal = ({ onClose }) => {
    const { addAccount } = useERP();
    const [formData, setFormData] = useState({
        code: '',
        name: '',
        type: 'Asset',
        category: 'Current Asset'
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        addAccount({ id: formData.code, ...formData, balance: 0 }); // Using Code as ID for simplicity or generate unique one
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center animate-fade-in">
            <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md animate-slide-up">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-slate-900">Add New Account</h3>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-lg transition-colors">
                        <X size={20} className="text-slate-500" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="label">Account Type</label>
                        <select
                            className="input"
                            value={formData.type}
                            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                        >
                            <option value="Asset">Asset</option>
                            <option value="Liability">Liability</option>
                            <option value="Equity">Equity</option>
                            <option value="Revenue">Revenue</option>
                            <option value="Expense">Expense</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="label">Code</label>
                            <input
                                type="text"
                                className="input"
                                placeholder="e.g. 1050"
                                required
                                value={formData.code}
                                onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="label">Category</label>
                            <input
                                type="text"
                                className="input"
                                placeholder="e.g. Current Asset"
                                value={formData.category}
                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="label">Account Name</label>
                        <input
                            type="text"
                            className="input"
                            placeholder="e.g. Petty Cash"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="btn text-slate-600 hover:bg-slate-100">Cancel</button>
                        <button type="submit" className="btn btn-primary">Create Account</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const ChartOfAccounts = () => {
    const { state } = useERP();
    const { accounts } = state;
    const [showModal, setShowModal] = useState(false);

    // Group by Type
    const groupedAccounts = accounts.reduce((acc, account) => {
        if (!acc[account.type]) acc[account.type] = [];
        acc[account.type].push(account);
        return acc;
    }, {});

    const typeOrder = ['Asset', 'Liability', 'Equity', 'Revenue', 'Expense'];

    return (
        <div className="space-y-6">
            <div className="flex justify-end">
                <button onClick={() => setShowModal(true)} className="btn btn-primary flex items-center gap-2">
                    <Plus size={18} /> New Account
                </button>
            </div>

            {showModal && <CreateAccountModal onClose={() => setShowModal(false)} />}

            {typeOrder.map(type => (
                <div key={type} className="card overflow-hidden !p-0">
                    <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex justify-between items-center">
                        <h3 className="font-semibold text-slate-700">{type}s</h3>
                        <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">{groupedAccounts[type]?.length || 0} Accounts</span>
                    </div>

                    <table className="w-full">
                        <thead>
                            <tr className="bg-white border-b border-slate-100">
                                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider w-24 text-left">Code</th>
                                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-left">Name</th>
                                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-left">Category</th>
                                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Balance</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {groupedAccounts[type]?.map(account => (
                                <tr key={account.id} className="hover:bg-slate-50 transition-colors">
                                    <td className="px-6 py-4 text-sm font-medium text-slate-600">{account.code}</td>
                                    <td className="px-6 py-4 text-sm font-semibold text-slate-800">{account.name}</td>
                                    <td className="px-6 py-4 text-sm text-slate-500">{account.category}</td>
                                    <td className="px-6 py-4 text-sm font-mono text-right text-slate-700">
                                        {formatCurrency(account.balance)}
                                    </td>
                                </tr>
                            ))}
                            {(!groupedAccounts[type] || groupedAccounts[type].length === 0) && (
                                <tr>
                                    <td colSpan="4" className="text-center py-4 text-slate-400 text-sm">No accounts found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            ))}
        </div>
    );
};

export default ChartOfAccounts;
