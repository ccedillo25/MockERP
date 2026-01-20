import React, { useState } from 'react';
import ChartOfAccounts from './ChartOfAccounts';
import JournalEntryForm from './JournalEntryForm';
import { useERP } from '../../context/ERPContext';
import { formatCurrency } from '../../lib/utils';
import ModuleGuide from '../../components/ui/ModuleGuide';

const TransactionHistory = () => {
    const { state } = useERP();
    const { transactions, accounts } = state;

    if (transactions.length === 0) {
        return (
            <div className="card text-center py-8 text-slate-500">
                No journal entries recorded yet.
            </div>
        );
    }

    const getAccountName = (id) => accounts.find(a => a.id === id)?.name || id;

    return (
        <div className="space-y-4 mt-8">
            <h3 className="text-lg font-bold text-slate-800">Transaction History</h3>
            <div className="space-y-4">
                {transactions.map(txn => (
                    <div key={txn.id} className="card !p-0 overflow-hidden border-l-4 border-l-indigo-500">
                        <div className="bg-slate-50 px-4 py-2 border-b border-slate-100 flex justify-between items-center">
                            <div>
                                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-2">{txn.date}</span>
                                <span className="font-semibold text-slate-700">{txn.memo}</span>
                            </div>
                            <span className="text-xs px-2 py-1 bg-white border border-slate-200 rounded text-slate-500">{txn.source}</span>
                        </div>
                        <div className="p-4">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="text-xs text-slate-400 border-b border-slate-100">
                                        <th className="text-left py-1 w-1/2">Account</th>
                                        <th className="text-right py-1">Debit</th>
                                        <th className="text-right py-1">Credit</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {txn.lines.map((line, idx) => (
                                        <tr key={idx} className="border-b border-slate-50 last:border-0">
                                            <td className="py-2 text-slate-700">{getAccountName(line.accountId)}</td>
                                            <td className="py-2 text-right font-mono text-slate-600">
                                                {line.type === 'Debit' ? formatCurrency(line.amount) : '-'}
                                            </td>
                                            <td className="py-2 text-right font-mono text-slate-600">
                                                {line.type === 'Credit' ? formatCurrency(line.amount) : '-'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const GeneralLedger = () => {
    const [activeTab, setActiveTab] = useState('coa');

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">General Ledger</h1>
                    <p className="text-slate-500">Manage accounts and journal entries.</p>
                </div>

                <div className="flex bg-white rounded-lg p-1 border border-slate-200 shadow-sm">
                    <button
                        onClick={() => setActiveTab('coa')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'coa' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Chart of Accounts
                    </button>
                    <button
                        onClick={() => setActiveTab('journal')}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeTab === 'journal' ? 'bg-indigo-50 text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                        Journal Entries
                    </button>
                </div>
            </div>

            <div className="animate-fade-in">
                {activeTab === 'coa' && (
                    <ChartOfAccounts />
                )}

                {activeTab === 'journal' && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2">
                            <JournalEntryForm onSuccess={() => { }} />
                            <TransactionHistory />
                        </div>

                        <div className="space-y-4">
                            <ModuleGuide
                                title="Understanding Debits & Credits"
                                steps={[
                                    { title: "Assets & Expenses", description: "Increase with DEBITS. Decrease with CREDITS." },
                                    { title: "Liabilities, Equity, Revenue", description: "Increase with CREDITS. Decrease with DEBITS." }
                                ]}
                                tips={["Every transaction must balance! Total Debits must always equal Total Credits (Dr = Cr)."]}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GeneralLedger;
