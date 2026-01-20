import React from 'react';
import { NavLink } from 'react-router-dom';
import { modules } from '../modules/registry';
import { Sparkles } from 'lucide-react';

const Sidebar = () => {
    return (
        <aside className="w-72 h-full p-4 flex flex-col z-20 shrink-0">
            <div className="bg-slate-900 h-full rounded-2xl flex flex-col shadow-2xl shadow-slate-900/10 border border-slate-800 relative overflow-hidden">
                {/* Decorative gradients */}
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-indigo-500/10 to-transparent pointer-events-none"></div>

                <div className="p-6 relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30 ring-1 ring-white/10">
                            <Sparkles className="text-white" size={20} />
                        </div>
                        <div>
                            <span className="font-bold text-lg tracking-tight text-white block leading-none">Legacy ERP</span>
                        </div>
                    </div>

                    <nav className="flex flex-col gap-1.5 overflow-y-auto">
                        <p className="px-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">Workspace</p>

                        {modules.map((module) => (
                            <NavLink
                                key={module.id}
                                to={module.path}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 group relative ${isActive
                                        ? 'bg-white/10 text-white shadow-lg shadow-black/10'
                                        : 'text-slate-400 hover:text-white hover:bg-white/5'
                                    }`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        {isActive && (
                                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-indigo-500 rounded-r-full shadow-[0_0_12px_rgba(99,102,241,0.5)]"></div>
                                        )}
                                        <div className={`p-1.5 rounded-lg transition-all duration-300 ${isActive ? 'bg-indigo-500/20 text-indigo-300' : 'text-slate-500 group-hover:text-slate-300'}`}>
                                            <module.icon size={18} />
                                        </div>
                                        <span className="text-sm font-medium tracking-wide">{module.name}</span>
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>
                </div>

                <div className="mt-auto p-4 relative z-10">
                    <div className="bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/5 flex items-center gap-3 group hover:bg-white/10 transition-colors cursor-pointer">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg ring-2 ring-white/10">
                            <span className="text-xs font-bold text-white font-mono">CC</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-white truncate">Chris Cedillo</p>
                            <p className="text-xs text-slate-400 truncate flex items-center gap-1">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                Online
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
