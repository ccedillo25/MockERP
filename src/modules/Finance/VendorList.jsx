import React from 'react';
import { useERP } from '../../context/ERPContext';
import { Mail, Calendar } from 'lucide-react';

const VendorList = () => {
    const { state } = useERP();

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {state.vendors.map(vendor => (
                <div key={vendor.id} className="card hover:shadow-md transition-shadow cursor-pointer border-l-4 border-l-indigo-500">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-slate-800">{vendor.name}</h3>
                        <span className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-1 rounded">
                            {vendor.terms}
                        </span>
                    </div>

                    <div className="text-sm text-slate-500 space-y-1">
                        <div className="flex items-center gap-2">
                            <Mail size={14} /> {vendor.email}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default VendorList;
