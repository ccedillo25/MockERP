import React, { useState, useEffect } from 'react';
import mermaid from 'mermaid';
import { Maximize2, X } from 'lucide-react';
import Modal from './ui/Modal';

const ProcessMap = () => {
    const [isExpanded, setIsExpanded] = useState(false);

    useEffect(() => {
        mermaid.initialize({
            startOnLoad: true,
            theme: 'default',
            securityLevel: 'loose',
            fontFamily: 'Inter',
        });
        mermaid.contentLoaded();
    }, [isExpanded]); // Re-render mermaid when expanded state changes

    const chart = `
        graph LR
            subgraph "Order to Cash (Sales)"
                SO[Sales Order] -->|Fulfill| INV[Inventory]
                SO -->|Invoice| AR[Accts Receivable]
                AR -->|Payment| CASH[Cash]
            end
            
            subgraph "Procure to Pay (Buying)"
                PO[Purchase Order] -->|Receive| INV
                PO -->|Bill| AP[Accts Payable]
                AP -->|Pay| CASH
            end
            
            classDef default fill:#f8fafc,stroke:#e2e8f0,color:#1e293b;
            classDef node fill:#fff,stroke:#6366f1,stroke-width:2px,color:#1e293b,rx:5,ry:5;
            class SO,PO,INV,AR,AP,CASH node;
    `;

    return (
        <>
            <div
                className="card p-6 overflow-hidden relative group cursor-pointer hover:shadow-md transition-all"
                onClick={() => setIsExpanded(true)}
            >
                <div className="absolute top-4 right-4 text-slate-400 group-hover:text-indigo-600 transition-colors">
                    <Maximize2 size={18} />
                </div>
                <h3 className="font-bold text-slate-800 mb-4">How Data Flows</h3>
                <div className="mermaid flex justify-center text-sm pointer-events-none">
                    {chart}
                </div>
                <div className="text-center text-xs text-slate-500 mt-4 group-hover:text-indigo-600 transition-colors">
                    Click to enlarge map
                </div>
            </div>

            {/* Expanded Modal */}
            <Modal isOpen={isExpanded} onClose={() => setIsExpanded(false)} title="ERP Process Flow">
                <div className="flex justify-center p-4 bg-slate-50 rounded-lg overflow-x-auto">
                    <div className="mermaid min-w-[600px] flex justify-center">
                        {chart}
                    </div>
                </div>
                <div className="mt-6 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                    <h4 className="font-bold text-slate-800 mb-2">How to read this map:</h4>
                    <p className="mb-2">This diagram shows the <b>Core Accounting Cycle</b>. Every arrow represents an automated entry in the General Ledger.</p>
                    <ul className="list-disc list-inside space-y-1 ml-2">
                        <li><b>Sales Cycle (Top):</b> Starts with a customer order and ends with Cash in the bank.</li>
                        <li><b>Procurement Cycle (Bottom):</b> Starts with buying stock and ends with paying the vendor.</li>
                        <li><b>Inventory (Center):</b> The heart of the system. It connects Sales (giving stock away) to Procurement (getting stock).</li>
                    </ul>
                </div>
            </Modal>
        </>
    );
};

export default ProcessMap;
