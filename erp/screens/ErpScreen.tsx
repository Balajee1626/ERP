import React, { useState } from 'react';
import type { Section } from '../types';
import { useErpData } from '../hooks/useErpData';
import Sidebar from '../components/Sidebar';
import Dashboard from '../components/Dashboard';
import Billing from '../components/Billing';
import Inventory from '../components/Inventory';
import Customers from '../components/Customers';
import Reports from '../components/Reports';
import Chatbot from '../components/Chatbot';
import WhatsappDashboard from '../components/ui/WhatsappDashboard';

interface ErpScreenProps {
  onLogout: () => void;
  userRole?: string | null;
}

const sectionComponents: Record<Section, React.FC<any>> = {
  dashboard: Dashboard,
  billing: Billing,
  inventory: Inventory,
  customers: Customers,
  reports: Reports,
  chatbot: Chatbot,
  whatsapp: WhatsappDashboard,
};

const sectionTitles: Record<Section, string> = {
  dashboard: 'Dashboard',
  billing: 'Billing',
  inventory: 'Inventory Management',
  customers: 'Customer Relations',
  reports: 'Reports & Analytics',
  chatbot: 'AI Assistant',
  whatsapp: 'WhatsApp Dashboard',
};

const ErpScreen: React.FC<ErpScreenProps> = ({ onLogout, userRole }) => {
  // Default section: 'dashboard' for admin, 'billing' for user
  const defaultSection: Section = userRole === 'admin' ? 'dashboard' : 'billing';
  const [activeSection, setActiveSection] = useState<Section>(defaultSection);
  const erpData = useErpData();

  const ActiveComponent = sectionComponents[activeSection];
  const activeTitle = sectionTitles[activeSection];

  return (
    <div className="flex h-screen bg-background text-text-main">
      <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} onLogout={onLogout} userRole={userRole} />
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-text-main mb-6">{activeTitle}</h1>
          <div className="fade-in">
            <ActiveComponent {...erpData} erpData={erpData}/>
          </div>
        </div>
      </main>
      <style>{`
        .fade-in {
          animation: fadeIn 0.5s ease-in-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default ErpScreen;