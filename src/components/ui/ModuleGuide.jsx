import React from 'react';
import { Info, BookOpen } from 'lucide-react';

const ModuleGuide = ({ title, steps = [], tips = [] }) => {
    return (
        <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 rounded-xl p-5 shadow-sm mt-6">
            <div className="flex gap-4 items-start">
                <div className="bg-indigo-100 p-2.5 rounded-xl h-fit text-indigo-600 shrink-0">
                    <BookOpen size={20} />
                </div>
                <div className="flex-1">
                    <h3 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
                        {title || "How New ERP Works"}
                        <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full uppercase tracking-wider font-bold">Guide</span>
                    </h3>

                    {steps.length > 0 && (
                        <div className="grid gap-6 md:grid-cols-3 mb-5">
                            {steps.map((step, idx) => (
                                <div key={idx} className="relative pl-4 border-l-2 border-indigo-200">
                                    <div className="text-xs font-bold text-indigo-500 mb-1 tracking-wide uppercase">Step {idx + 1}</div>
                                    <div className="text-sm font-semibold text-slate-800 mb-1">{step.title}</div>
                                    <div className="text-xs text-slate-600 leading-relaxed">{step.description}</div>
                                </div>
                            ))}
                        </div>
                    )}

                    {tips.length > 0 && (
                        <div className="bg-white/60 rounded-lg p-3 text-xs text-slate-600 border border-indigo-100 flex gap-2 items-start">
                            <Info size={14} className="text-indigo-500 mt-0.5 shrink-0" />
                            <p><strong className="text-indigo-700 font-semibold">Pro Tip:</strong> {tips.join(' ')}</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ModuleGuide;
