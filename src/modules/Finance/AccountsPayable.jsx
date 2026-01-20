import React, { useState } from 'react';
import { useERP } from '../../context/ERPContext';
import { formatCurrency } from '../../lib/utils';
import VendorList from './VendorList';
import BillEntry from './BillEntry';
import { Receipt, CheckCircle, AlertCircle } from 'lucide-react';
import ModuleGuide from '../../components/ui/ModuleGuide';

const AccountsPayable = () => {
    const { state, payBill } = useERP();
    const [activeTab, setActiveTab] = useState('bills');
    const [showEntryForm, setShowEntryForm] = useState(false);

    const openBills = state.bills.filter(b => b.status === 'Open');

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Accounts Payable</h1>
                    <p className="text-slate-500">Manage vendor bills and payments.</p>
                </div>
                <button
                    onClick={() => { setShowEntryForm(!showEntryForm); setActiveTab('bills'); }}
                    className="btn btn-primary"
                >
                    {showEntryForm ? 'Cancel Entry' : '+ Enter Bill'}
                </button>
            </div>

            {!showEntryForm && (
                <div className="flex border-b border-slate-200 mb-6">
                    <button
                        onClick={() => setActiveTab('bills')}
                        className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'bills' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                    >
                        Open Bills ({openBills.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('vendors')}
                        className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'vendors' ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                    >
                        Vendors
                    </button>
                </div>
            )}

            {showEntryForm ? (
                <BillEntry onSuccess={() => setShowEntryForm(false)} />
            ) : (
                <>
                    {activeTab === 'vendors' && <VendorList />}

                    {activeTab === 'bills' && (
                        <div className="card !p-0 overflow-hidden">
                            {openBills.length === 0 ? (
                                <div className="p-12 text-center text-slate-400">
                                    <Receipt size={48} className="mx-auto mb-4 opacity-50" />
                                    <p>No open bills to pay.</p>
                                </div>
                            ) : (
                                <table className="w-full">
                                    <thead className="bg-slate-50 text-xs text-slate-500 uppercase font-semibold">
                                        <tr>
                                            <th className="px-6 py-3 text-left">Date</th>
                                            <th className="px-6 py-3 text-left">Bill #</th>
                                            <th className="px-6 py-3 text-left">Vendor</th>
                                            <th className="px-6 py-3 text-left">Due Date</th>
                                            <th className="px-6 py-3 text-right">Amount</th>
                                            <th className="px-6 py-3 text-center">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {openBills.map(bill => (
                                            <tr key={bill.id} className="hover:bg-slate-50 group">
                                                <td className="px-6 py-4 text-sm text-slate-600">{bill.date}</td>
                                                <td className="px-6 py-4 text-sm text-slate-600 font-mono">{bill.id}</td>
                                                <td className="px-6 py-4 text-sm font-medium text-slate-800">{bill.vendorName}</td>
                                                <td className="px-6 py-4 text-sm text-slate-600">{bill.dueDate}</td>
                                                <td className="px-6 py-4 text-sm font-bold text-slate-800 text-right">
                                                    {formatCurrency(bill.amount)}
                                                </td>
                                                <td className="px-6 py-4 text-center">
                                                    <button
                                                        onClick={() => {
                                                            if (window.confirm(`Pay ${formatCurrency(bill.amount)} to ${bill.vendorName}? This will credit Cash.`)) {
                                                                payBill(bill.id);
                                                            }
                                                        }}
                                                        className="text-indigo-600 hover:text-indigo-800 text-xs font-medium border border-indigo-200 hover:bg-indigo-50 px-3 py-1.5 rounded"
                                                    >
                                                        Pay Now
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}
                </>
            )}

            {!showEntryForm && activeTab === 'bills' && (
                <ModuleGuide
                    title="Accounts Payable (AP) Workflow"
                    steps={[
                        { title: "Review Bills", description: "See all open bills from vendors." },
                        { title: "Pay Bill", description: "Select a bill to pay. This reduces your cash and clears the debt to the vendor." }
                    ]}
                    tips={["Paying a bill creates a Journal Entry: Dr Accounts Payable (Liability decreases), Cr Cash (Asset decreases)."]}
                />
            )}
        </div>
    );
};

export default AccountsPayable;
