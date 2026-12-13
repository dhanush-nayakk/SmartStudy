import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, MessageSquare, Plus, LogOut, Bookmark, X } from 'lucide-react';
import AuthContext from '../../context/AuthContext';
import Logo from '../Logo';

const navItems = [
    { path: '/feed', icon: Home, label: 'Feed' },
    { path: '/resources', icon: BookOpen, label: 'Library' },
    { path: '/saved', icon: Bookmark, label: 'Saved' },
    { path: '/discussions', icon: MessageSquare, label: 'Discussions' },
];

const Sidebar = ({ isOpen, onClose }) => {
    const { logout, user } = useContext(AuthContext);
    const location = useLocation();

    const isActive = (path) =>
        path === '/discussions'
            ? location.pathname.startsWith('/discussions')
            : location.pathname === path;

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div className="fixed inset-0 bg-ink/40 z-20 md:hidden" onClick={onClose} />
            )}

            <aside
                className={`h-full w-64 bg-sheet border-r border-line fixed left-0 top-0 flex flex-col z-30 transition-transform duration-300 motion-reduce:transition-none
                ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
            >
                <div className="px-6 h-20 flex justify-between items-center">
                    <Link to="/feed" onClick={onClose}>
                        <Logo />
                    </Link>
                    <button
                        onClick={onClose}
                        className="md:hidden p-2 -mr-2 rounded-md text-ink-soft hover:text-ink hover:bg-ink/5"
                        aria-label="Close menu"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="flex-1 px-4 pt-2" aria-label="Main">
                    <ul className="space-y-1">
                        {navItems.map((item) => {
                            const active = isActive(item.path);
                            return (
                                <li key={item.path}>
                                    <Link
                                        to={item.path}
                                        onClick={onClose}
                                        aria-current={active ? 'page' : undefined}
                                        className={`flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors ${active
                                            ? 'text-ink font-semibold'
                                            : 'text-ink-soft hover:text-ink hover:bg-ink/5'
                                            }`}
                                    >
                                        <item.icon className="w-5 h-5 shrink-0" strokeWidth={active ? 2.25 : 1.75} />
                                        <span className={active ? 'marker px-1.5 -mx-1.5' : ''}>{item.label}</span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    <Link to="/resources/create" onClick={onClose} className="btn-primary w-full mt-6">
                        <Plus className="w-4 h-4" />
                        Upload notes
                    </Link>
                </nav>

                <div className="p-4 border-t border-line">
                    <Link
                        to="/profile"
                        onClick={onClose}
                        aria-current={location.pathname === '/profile' ? 'page' : undefined}
                        className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-ink/5 transition-colors"
                    >
                        <span className="w-9 h-9 rounded-full border-2 border-pen text-pen flex items-center justify-center font-display font-bold shrink-0">
                            {user ? user.name.charAt(0).toUpperCase() : '?'}
                        </span>
                        <span className="flex-1 min-w-0">
                            <span className="block text-sm font-semibold text-ink truncate">
                                {user ? user.name : 'Your profile'}
                            </span>
                            <span className="block text-xs text-ink-soft truncate">
                                {user?.major || 'Add your major'}
                            </span>
                        </span>
                    </Link>
                    <button
                        onClick={logout}
                        className="mt-1 flex w-full items-center gap-3 px-3 py-2 text-sm text-ink-soft hover:text-redpen rounded-md transition-colors"
                    >
                        <LogOut className="w-4 h-4" />
                        Log out
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
