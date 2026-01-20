import React, { useEffect } from 'react';
import { X, ArrowRight, BookOpen } from 'lucide-react';
import { useERP } from '../context/ERPContext';
import { formatCurrency } from '../lib/utils';
import { createPortal } from 'react-dom';

const TransactionExplainer = ({ transaction, onClose }) => {
    const { state } = useERP();

    if (!transaction) return null;

    // Helper to get Account Name
    const getAccountName = (id) => {
        const acc = state.accounts.find(a => a.id === id);
        return acc ? `${acc.code} - ${acc.name}` : id;
    };

    return createPortal(
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm animate-fade-in p-4">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-slide-up transform transition-all">
                {/* Header */}
                <div className="bg-indigo-900 px-6 py-4 flex items-center justify-between text-white">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-indigo-500/30 rounded-lg">
                            <BookOpen size={20} className="text-indigo-200" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">GL Transaction Posted</h3>
                            <p className="text-indigo-200 text-xs font-medium uppercase tracking-wide">ID: {transaction.id}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                        <X size={20} />
                    </button>
                </div>

                <div className="p-8">
                    {/* Explanation Section */}
                    <div className="mb-8 bg-indigo-50 border border-indigo-100 p-5 rounded-xl">
                        <h4 className="text-sm font-bold text-indigo-900 uppercase tracking-widest mb-2">Accounting Logic</h4>
                        <p className="text-indigo-800 text-lg leading-relaxed font-medium">
                            {transaction.explanation || "Transaction recorded to the General Ledger."}
                        </p>
                    </div>

                    {/* T-Account Visualization */}
                    <div className="grid grid-cols-2 gap-12 relative">
                        {/* Divider Line */}
                        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-200 -translate-x-1/2"></div>

                        {/* DEBITS */}
                        <div>
                            <h5 className="text-center text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100">Debits (Dr)</h5>
                            <div className="space-y-3">
                                {transaction.lines.filter(l => l.type === 'Debit').map((line, idx) => (
                                    <div key={idx} className="flex flex-col animate-slide-in-right" style={{ animationDelay: `${idx * 100}ms` }}>
                                        <span className="text-slate-800 font-bold text-lg">{formatCurrency(line.amount)}</span>
                                        <span className="text-slate-500 text-sm font-medium">{getAccountName(line.accountId)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* CREDITS */}
                        <div className="text-right">
                            <h5 className="text-center text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 pb-2 border-b border-slate-100">Credits (Cr)</h5>
                            <div className="space-y-3">
                                {transaction.lines.filter(l => l.type === 'Credit').map((line, idx) => (
                                    <div key={idx} className="flex flex-col animate-slide-in-left" style={{ animationDelay: `${idx * 100}ms` }}>
                                        <span className="text-slate-800 font-bold text-lg">{formatCurrency(line.amount)}</span>
                                        <span className="text-slate-500 text-sm font-medium">{getAccountName(line.accountId)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-slate-50 px-6 py-4 flex justify-end border-t border-slate-100">
                    <button onClick={onClose} className="btn btn-primary px-6 flex items-center gap-2 group">
                        Continue to ERP <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default TransactionExplainer;
