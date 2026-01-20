import React, { useState } from 'react';
import { useERP } from '../../context/ERPContext';
import { Plus, Trash2, Save } from 'lucide-react';

const JournalEntryForm = ({ onSuccess }) => {
    const { state, createJournalEntry } = useERP();
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [memo, setMemo] = useState('');
    const [lines, setLines] = useState([
        { accountId: '', type: 'Debit', amount: '' },
        { accountId: '', type: 'Credit', amount: '' }
    ]);

    const addLine = () => {
        setLines([...lines, { accountId: '', type: 'Debit', amount: '' }]);
    };

    const removeLine = (index) => {
        if (lines.length > 2) {
            setLines(lines.filter((_, i) => i !== index));
        }
    };

    const updateLine = (index, field, value) => {
        const newLines = [...lines];
        newLines[index][field] = value;
        setLines(newLines);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = createJournalEntry({ date, memo, lines });
        if (success) {
            setMemo('');
            setLines([
                { accountId: '', type: 'Debit', amount: '' },
                { accountId: '', type: 'Credit', amount: '' }
            ]);
            if (onSuccess) onSuccess();
        }
    };

    const totalDebits = lines
        .filter(l => l.type === 'Debit')
        .reduce((sum, l) => sum + (parseFloat(l.amount) || 0), 0);

    const totalCredits = lines
        .filter(l => l.type === 'Credit')
        .reduce((sum, l) => sum + (parseFloat(l.amount) || 0), 0);

    const isBalanced = Math.abs(totalDebits - totalCredits) < 0.01 && totalDebits > 0;

    return (
        <div className="card">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Plus className="bg-indigo-100 text-indigo-600 p-1 rounded" size={24} />
                New Journal Entry
            </h3>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                        <input
                            type="date"
                            required
                            className="input"
                            value={date}
                            onChange={e => setDate(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Memo</label>
                        <input
                            type="text"
                            placeholder="Description of transaction"
                            required
                            className="input"
                            value={memo}
                            onChange={e => setMemo(e.target.value)}
                        />
                    </div>
                </div>

                <div className="bg-slate-50 rounded-lg border border-slate-200 overflow-hidden mb-6">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-slate-100 border-b border-slate-200">
                            <tr>
                                <th className="px-4 py-2 font-medium text-slate-600">Account</th>
                                <th className="px-4 py-2 font-medium text-slate-600 w-32">Type</th>
                                <th className="px-4 py-2 font-medium text-slate-600 w-40 text-right">Amount</th>
                                <th className="w-12"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {lines.map((line, index) => (
                                <tr key={index}>
                                    <td className="p-2">
                                        <select
                                            className="input"
                                            required
                                            value={line.accountId}
                                            onChange={e => updateLine(index, 'accountId', e.target.value)}
                                        >
                                            <option value="">Select Account</option>
                                            {state.accounts.map(acc => (
                                                <option key={acc.id} value={acc.id}>
                                                    {acc.code} - {acc.name}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                    <td className="p-2">
                                        <select
                                            className="input"
                                            value={line.type}
                                            onChange={e => updateLine(index, 'type', e.target.value)}
                                        >
                                            <option value="Debit">Debit</option>
                                            <option value="Credit">Credit</option>
                                        </select>
                                    </td>
                                    <td className="p-2">
                                        <input
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            required
                                            placeholder="0.00"
                                            className="input text-right"
                                            value={line.amount}
                                            onChange={e => updateLine(index, 'amount', e.target.value)}
                                        />
                                    </td>
                                    <td className="p-2 text-center">
                                        {lines.length > 2 && (
                                            <button type="button" onClick={() => removeLine(index)} className="text-red-400 hover:text-red-600">
                                                <Trash2 size={16} />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    <div className="p-2 border-t border-slate-200 bg-slate-50">
                        <button type="button" onClick={addLine} className="text-sm font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1">
                            <Plus size={16} /> Add Line
                        </button>
                    </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                    <div className="text-sm space-y-1">
                        <div className="flex justify-between gap-8 text-slate-500">
                            <span>Total Debits:</span>
                            <span className="font-mono font-medium text-slate-700">{totalDebits.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between gap-8 text-slate-500">
                            <span>Total Credits:</span>
                            <span className="font-mono font-medium text-slate-700">{totalCredits.toFixed(2)}</span>
                        </div>
                        {!isBalanced && (
                            <div className="text-red-500 text-xs font-bold mt-1">
                                Difference: {Math.abs(totalDebits - totalCredits).toFixed(2)}
                            </div>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={!isBalanced}
                        className={`btn btn-primary px-6 py-2.5 ${!isBalanced && 'opacity-50 cursor-not-allowed'}`}
                    >
                        <Save size={18} className="mr-2" />
                        Post Entry
                    </button>
                </div>
            </form>
        </div>
    );
};

export default JournalEntryForm;
