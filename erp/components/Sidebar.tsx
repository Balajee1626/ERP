import React from 'react';
import type { Section } from '../types';
import { BarChart2, Boxes, Briefcase, LayoutDashboard, LogOut, MessageCircle, Receipt, Users } from 'lucide-react';

interface SidebarProps {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
  onLogout: () => void;
  userRole?: string | null;
}


const allNavItems: { id: Section; label: string; icon: React.ElementType }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'billing', label: 'Billing', icon: Receipt },
  { id: 'inventory', label: 'Inventory', icon: Boxes },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'reports', label: 'Reports', icon: BarChart2 },
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
];

const userNavItems: { id: Section; label: string; icon: React.ElementType }[] = [
  { id: 'billing', label: 'Billing', icon: Receipt },
  { id: 'inventory', label: 'Inventory', icon: Boxes },
];

const Sidebar: React.FC<SidebarProps> = ({ activeSection, setActiveSection, onLogout, userRole }) => {
  // Show all for admin, limited for user
  const navItems = userRole === 'admin' ? allNavItems : userNavItems;
  return (
    <aside className="w-64 bg-surface p-4 flex flex-col border-r border-secondary">
      <div className="flex items-center gap-3 mb-8 px-2">
        <Briefcase className="text-primary h-8 w-8"/>
        <h1 className="text-xl font-bold text-white">ERP</h1>
      </div>
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveSection(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              activeSection === item.id
                ? 'bg-primary text-white'
                : 'text-text-secondary hover:bg-secondary hover:text-white'
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="mt-auto">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-text-secondary hover:bg-secondary hover:text-white transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;