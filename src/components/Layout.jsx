import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import { Bell, Search, Settings, Book } from 'lucide-react';
import GlossaryModal from './ui/GlossaryModal';

const Layout = () => {
    const location = useLocation();
    const path = location.pathname;
    const [isGlossaryOpen, setIsGlossaryOpen] = useState(false);

    // Format title from path
    let title = 'Dashboard';
    if (path !== '/') {
        title = path.substring(1).split('/').map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        ).join(' ');
    }

    return (
        <div className="flex h-screen overflow-hidden font-sans text-slate-900 bg-transparent">
            {/* Sidebar is now floating, so we need a container that handles spacing */}
            <div className="h-full py-4 pl-4 hidden md:block">
                <Sidebar />
            </div>

            <div className="flex-1 flex flex-col h-full overflow-hidden relative">
                {/* Top Header */}
                <header className="h-20 flex items-center justify-between px-8 shrink-0 bg-transparent z-10">
                    <div className="flex items-center gap-4">
                        <div className="flex flex-col">
                            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">{title}</h2>
                            <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">Overview</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 bg-white/60 backdrop-blur-md px-2 py-1.5 rounded-2xl border border-white/50 shadow-sm">
                        <button
                            onClick={() => setIsGlossaryOpen(true)}
                            className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-bold text-indigo-600 bg-indigo-50/50 hover:bg-indigo-100/80 rounded-xl transition-all"
                        >
                            <Book size={16} />
                            <span>ERP Glossary</span>
                        </button>

                        <div className="h-6 w-px bg-slate-200/50 mx-1"></div>

                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors" size={16} />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-9 pr-4 py-2 bg-transparent border-none text-sm focus:ring-0 w-48 transition-all outline-none placeholder:text-slate-400 font-medium"
                            />
                        </div>

                        <button className="relative p-2 text-slate-400 hover:text-indigo-600 transition-colors bg-white rounded-lg shadow-sm border border-slate-100">
                            <Bell size={18} />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                        </button>

                        <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors bg-white rounded-lg shadow-sm border border-slate-100">
                            <Settings size={18} />
                        </button>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto px-8 pb-12 scroll-smooth">
                    <div className="max-w-7xl mx-auto pb-8">
                        <Outlet />
                    </div>
                </main>
            </div>

            <GlossaryModal isOpen={isGlossaryOpen} onClose={() => setIsGlossaryOpen(false)} />
        </div>
    );
};

export default Layout;
