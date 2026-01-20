import React, { useState } from 'react';
import { useERP } from '../../context/ERPContext';
import { Save, AlertCircle } from 'lucide-react';

const SystemConfig = () => {
    const { state, updateConfig } = useERP();
    const [config, setConfig] = useState(state.systemConfig || {
        discountAccountId: '',
        taxAccountId: '2100',
        shippingAccountId: '6200'
    });
    const [saved, setSaved] = useState(false);

    const handleChange = (field, value) => {
        setConfig(prev => ({ ...prev, [field]: value }));
        setSaved(false);
    };

    const handleSave = (e) => {
        e.preventDefault();
        updateConfig(config);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">System Configuration</h1>
                    <p className="text-slate-500">Manage global ERP settings and mappings.</p>
                </div>
            </div>

            <form onSubmit={handleSave} className="card p-6 space-y-6">
                <div>
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b border-slate-100 pb-2">GL Account Mappings</h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                            <label className="label">Sales Tax Payable</label>
                            <select
                                className="input"
                                value={config.taxAccountId}
                                onChange={e => handleChange('taxAccountId', e.target.value)}
                            >
                                <option value="">Select Account</option>
                                {state.accounts.filter(a => a.type === 'Liability').map(a => (
                                    <option key={a.id} value={a.id}>{a.code} - {a.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                            <label className="label">Shipping Expense</label>
                            <select
                                className="input"
                                value={config.shippingAccountId}
                                onChange={e => handleChange('shippingAccountId', e.target.value)}
                            >
                                <option value="">Select Account</option>
                                {state.accounts.filter(a => a.type === 'Expense').map(a => (
                                    <option key={a.id} value={a.id}>{a.code} - {a.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mt-6">
                            <div className="flex items-center gap-2 mb-2">
                                <AlertCircle className="text-amber-600" size={18} />
                                <h4 className="font-bold text-amber-800 text-sm">Discount Configuration</h4>
                            </div>
                            <p className="text-xs text-amber-700 mb-3">
                                Map a GL account here to enable the "Discount" field on Sales Orders.
                            </p>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center bg-white p-3 rounded border border-amber-100">
                                <label className="label">Sales Discount Account</label>
                                <select
                                    className="input"
                                    value={config.discountAccountId}
                                    onChange={e => handleChange('discountAccountId', e.target.value)}
                                >
                                    <option value="">-- None Configured --</option>
                                    {state.accounts.map(a => (
                                        <option key={a.id} value={a.id}>{a.code} - {a.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button type="submit" className="btn btn-primary flex items-center gap-2">
                        <Save size={18} />
                        {saved ? 'Settings Saved!' : 'Save Configuration'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SystemConfig;
