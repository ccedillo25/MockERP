import React, { useState } from 'react';
import { CheckCircle, Circle, ArrowRight, BookOpen, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useERP } from '../../context/ERPContext';

const AnalystWorkbook = () => {
    const { state } = useERP();
    const [currentStep, setCurrentStep] = useState(1);

    // Dynamic checks for step completion
    const hasDiscountAccount = state.accounts.some(a => a.code === '4200' && a.name.includes('Discount'));
    const isConfigured = state.systemConfig?.discountAccountId === '4200';
    const hasDiscountTransaction = state.transactions.some(t => t.lines.some(l => l.accountId === '4200'));

    const steps = [
        {
            id: 1,
            title: "Requirement Analysis",
            desc: "The VP of Sales wants to track 'Sales Discounts' separately in the P&L (Profit & Loss). Currently, we just reduce the revenue, which hides how much we are giving away.",
            task: "Understand: We need a 'Contra-Revenue' account (Debit balance) to capture discounts.",
            status: "complete",
            action: null
        },
        {
            id: 2,
            title: "Solution Design (Chart of Accounts)",
            desc: "We need a new General Ledger account.",
            task: "Go to General Ledger and Create Account '4200 - Sales Discounts' (Type: Revenue or Expense aka Contra-Revenue).",
            status: hasDiscountAccount ? "complete" : "pending",
            action: { label: "Go to GL", link: "/gl" }
        },
        {
            id: 3,
            title: "System Configuration",
            desc: "Tell the ERP engine to post discounts to this new account.",
            task: "Go to System Config. Map 'Sales Discount Account' to your new '4200' account.",
            status: isConfigured ? "complete" : "pending",
            action: { label: "Go to Config", link: "/settings" }
        },
        {
            id: 4,
            title: "User Acceptance Testing (UAT)",
            desc: "Prove it works.",
            task: "Create a Sales Order with a discount. Invoice it. Verify the GL Entry hits account 4200.",
            status: hasDiscountTransaction ? "complete" : "pending",
            action: { label: "Create Test SO", link: "/sales" }
        }
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="bg-indigo-900 text-white p-8 rounded-2xl shadow-xl overflow-hidden relative">
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-indigo-500/30 rounded-lg">
                            <BookOpen size={24} className="text-indigo-200" />
                        </div>
                        <h1 className="text-3xl font-bold">ERP Analyst Certification</h1>
                    </div>
                    <p className="text-indigo-200 text-lg max-w-2xl">
                        Welcome to the implementation team. Your job is to translate business needs into system configurations.
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 bg-indigo-800/50 rounded-full border border-indigo-700/50 text-indigo-200 text-sm">
                        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                        Active Project: <b>Tracking Sales Discounts</b>
                    </div>
                </div>
                {/* Decorative background circle */}
                <div className="absolute -right-20 -top-20 w-80 h-80 bg-indigo-700/20 rounded-full blur-3xl"></div>
            </div>

            {/* Progress Bar */}
            <div className="bg-slate-200 h-2 rounded-full overflow-hidden">
                <div
                    className="h-full bg-green-500 transition-all duration-500 ease-out"
                    style={{ width: `${(steps.filter(s => s.status === 'complete').length / steps.length) * 100}%` }}
                ></div>
            </div>

            <div className="grid gap-6">
                {steps.map((step, idx) => {
                    const isLocked = idx > 0 && steps[idx - 1].status !== 'complete' && step.status !== 'complete';
                    const isActive = !isLocked && step.status === 'pending';
                    const isComplete = step.status === 'complete';

                    return (
                        <div
                            key={step.id}
                            className={`
                                relative p-0 rounded-xl border overflow-hidden transition-all duration-300 group
                                ${isComplete ? 'bg-white border-green-200' :
                                    isActive ? 'bg-white border-indigo-200 shadow-xl ring-2 ring-indigo-500/20 scale-[1.01]' :
                                        'bg-slate-50 border-slate-100 opacity-60 grayscale-[0.5]'}
                            `}
                        >
                            {/* Header Status Bar */}
                            <div className={`h-1.5 w-full ${isComplete ? 'bg-green-500' : isActive ? 'bg-indigo-500' : 'bg-slate-300'}`}></div>

                            <div className="p-6">
                                <div className="flex gap-5">
                                    <div className="shrink-0">
                                        {isComplete ? (
                                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                                                <CheckCircle className="text-green-600 w-6 h-6" />
                                            </div>
                                        ) : (
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg border-2
                                                ${isActive ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-slate-100 border-slate-300 text-slate-400'}
                                            `}>
                                                {step.id}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex-1">
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className={`text-xl font-bold ${isComplete ? 'text-green-900' : 'text-slate-900 group-hover:text-indigo-900 transition-colors'}`}>
                                                {step.title}
                                            </h3>
                                        </div>

                                        <p className="text-slate-600 mb-4 leading-relaxed max-w-2xl">{step.desc}</p>

                                        {!isLocked && (
                                            <div className={`p-4 rounded-lg flex items-center justify-between border
                                                ${isComplete ? 'bg-green-50 border-green-100' :
                                                    isActive ? 'bg-indigo-50 border-indigo-100' : 'bg-slate-100 border-slate-200'}
                                            `}>
                                                <div className="flex items-start gap-3">
                                                    <AlertCircle size={20} className={`mt-0.5 ${isActive ? 'text-indigo-600' : isComplete ? 'text-green-600' : 'text-slate-400'}`} />
                                                    <div>
                                                        <span className={`block text-xs font-bold uppercase tracking-wider mb-0.5 ${isActive ? 'text-indigo-500' : isComplete ? 'text-green-600' : 'text-slate-400'}`}>
                                                            {isComplete ? 'Completed Task' : 'Action Required'}
                                                        </span>
                                                        <span className={`font-medium ${isActive ? 'text-indigo-900' : 'text-slate-700'}`}>
                                                            {step.task}
                                                        </span>
                                                    </div>
                                                </div>

                                                {step.action && !isComplete && (
                                                    <Link
                                                        to={step.action.link}
                                                        className="btn btn-primary whitespace-nowrap text-sm !py-2 !px-4 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center gap-2"
                                                    >
                                                        {step.action.label} <ArrowRight size={16} />
                                                    </Link>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {hasDiscountTransaction && (
                <div className="text-center p-8 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl shadow-2xl text-white transform hover:scale-[1.02] transition-all">
                    <h2 className="text-3xl font-bold mb-4">🎉 Certification Complete!</h2>
                    <p className="text-indigo-100 text-lg mb-6 max-w-2xl mx-auto">
                        You have successfully implemented a full accounting requirement: Analyzing the need, Modifying the GL, Configuring the System, and Validating the result.
                    </p>
                    <button onClick={() => window.location.reload()} className="btn bg-white text-indigo-700 hover:bg-indigo-50 border-none font-bold">
                        Reset Simulation
                    </button>
                </div>
            )}
        </div>
    );
};

export default AnalystWorkbook;
