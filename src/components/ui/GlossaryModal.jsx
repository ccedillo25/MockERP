import React, { useEffect, useState } from 'react';
import { X, Book, Search } from 'lucide-react';
import { terms } from '../../lib/glossary';
import { motion, AnimatePresence } from 'framer-motion';

const GlossaryModal = ({ isOpen, onClose }) => {
    const [search, setSearch] = useState('');

    useEffect(() => {
        const handleKeys = (e) => {
            if (e.key === 'Escape') onClose();
            // Shortcut: Ctrl/Cmd + K to open glossary? (Could implementation later)
        };
        if (isOpen) document.addEventListener('keydown', handleKeys);
        return () => document.removeEventListener('keydown', handleKeys);
    }, [isOpen, onClose]);

    const filteredTerms = terms.filter(t =>
        t.term.toLowerCase().includes(search.toLowerCase()) ||
        t.definition.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
                    />
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 border-l border-slate-200 flex flex-col"
                    >
                        <div className="p-5 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
                            <div className="flex items-center gap-2 text-indigo-900 font-bold text-lg">
                                <Book size={20} className="text-indigo-600" />
                                ERP Glossary
                            </div>
                            <button onClick={onClose} className="p-1 hover:bg-slate-100 rounded-full transition">
                                <X size={20} className="text-slate-500" />
                            </button>
                        </div>

                        <div className="p-4 bg-white border-b border-slate-100">
                            <div className="relative">
                                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                                <input
                                    type="text"
                                    placeholder="Search for a term (e.g. 'Asset')..."
                                    className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition"
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    autoFocus
                                />
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {filteredTerms.length === 0 ? (
                                <div className="text-center text-slate-400 py-8">
                                    <p>No terms found.</p>
                                </div>
                            ) : (
                                filteredTerms.map((item, idx) => (
                                    <div key={idx} className="group p-4 rounded-xl border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition shadow-sm hover:shadow-md">
                                        <h4 className="font-bold text-slate-800 mb-1 group-hover:text-indigo-700 transition-colors">{item.term}</h4>
                                        <p className="text-sm text-slate-600 leading-relaxed">{item.definition}</p>
                                    </div>
                                ))
                            )}
                        </div>

                        <div className="p-4 border-t border-slate-100 bg-slate-50 text-xs text-center text-slate-500">
                            Simulated ERP Education Tool
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default GlossaryModal;
