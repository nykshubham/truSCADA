import React from 'react';
import { LayoutDashboard, AlertTriangle, Ticket, Settings, Menu, FileText } from 'lucide-react';

interface SidebarProps {
    isOpen: boolean;
    toggleSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
    return (
        <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-brand-primary text-white transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 md:static md:inset-0 flex flex-col`}>
            <div className="flex h-16 items-center justify-between px-4 bg-brand-secondary">
                <img src="/truops-logo.png" alt="TruOps Logo" className="h-8 w-auto" />
                <button onClick={toggleSidebar} className="md:hidden">
                    <Menu className="h-6 w-6" />
                </button>
            </div>
            <nav className="mt-8 space-y-2 px-4">
                <a href="#" className="flex items-center space-x-3 rounded-lg bg-brand-secondary px-4 py-3 text-brand-accent">
                    <LayoutDashboard className="h-5 w-5" />
                    <span>Dashboard</span>
                </a>
                <a href="#" className="flex items-center space-x-3 rounded-lg px-4 py-3 text-slate-400 hover:bg-brand-secondary hover:text-white transition-colors">
                    <AlertTriangle className="h-5 w-5" />
                    <span>Alarms</span>
                </a>
                <a href="#" className="flex items-center space-x-3 rounded-lg px-4 py-3 text-slate-400 hover:bg-brand-secondary hover:text-white transition-colors">
                    <Ticket className="h-5 w-5" />
                    <span>Tickets</span>
                </a>
                <a href="#" className="flex items-center space-x-3 rounded-lg px-4 py-3 text-slate-400 hover:bg-brand-secondary hover:text-white transition-colors">
                    <Settings className="h-5 w-5" />
                    <span>Settings</span>
                </a>
            </nav>
            <div className="mt-auto p-4 border-t border-brand-secondary space-y-2">
                <h3 className="px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Documentation</h3>
                <a
                    href="https://docs.google.com/document/d/1c7a6pMKttFEcc-ed2_Xz4iKxiOe3DQaAHprt0Q2Hx5w/edit?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 rounded-lg px-4 py-2 text-sm text-slate-300 hover:bg-brand-secondary hover:text-white transition-colors"
                >
                    <FileText className="h-4 w-4" />
                    <span>View BRD</span>
                </a>
                <a
                    href="https://docs.google.com/document/d/1ZlH1_xduLzuESJmyIeu0akAj_mjGCy2uz_5iXIig6nI/edit?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-3 rounded-lg px-4 py-2 text-sm text-slate-300 hover:bg-brand-secondary hover:text-white transition-colors"
                >
                    <FileText className="h-4 w-4" />
                    <span>View PRD</span>
                </a>
            </div>
        </div>
    );
};

interface DashboardLayoutProps {
    children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

    return (
        <div className="flex h-screen overflow-hidden bg-slate-50">
            <Sidebar isOpen={isSidebarOpen} toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
            <div className="flex flex-1 flex-col overflow-hidden">
                <header className="flex h-16 items-center justify-between bg-white px-6 shadow-sm border-b border-slate-200">
                    <div className="flex items-center">
                        <button onClick={() => setIsSidebarOpen(true)} className="mr-4 md:hidden text-slate-500">
                            <Menu className="h-6 w-6" />
                        </button>
                        <h2 className="text-lg font-semibold text-slate-800">Overview</h2>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="h-8 w-8 rounded-full bg-brand-accent flex items-center justify-center text-white font-bold">
                            OP
                        </div>
                        <span className="text-sm font-medium text-slate-700 hidden sm:block">Operator</span>
                    </div>
                </header>
                <main className="flex-1 overflow-auto p-6">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
