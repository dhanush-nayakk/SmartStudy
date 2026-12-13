import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Logo from '../Logo';
import { Menu } from 'lucide-react';

const Layout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen grid-paper flex">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

            <div className="flex-1 flex flex-col min-h-screen md:pl-64">
                {/* Mobile header */}
                <div className="md:hidden bg-sheet border-b border-line px-4 h-14 flex items-center gap-3 sticky top-0 z-10">
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="p-2 -ml-2 rounded-md text-ink hover:bg-ink/5"
                        aria-label="Open menu"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                    <Logo />
                </div>

                <main className="px-4 py-8 md:px-10 md:py-12">
                    <div className="max-w-5xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
