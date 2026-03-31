import React, { useState } from 'react';
import { BrandProvider } from './context/BrandContext';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';

const TABS = [
  { id: 'onboarding', label: '✦ Onboarding' },
  { id: 'dashboard', label: '◎ Dashboard' },
];

function App() {
  const [activeTab, setActiveTab] = useState('onboarding');

  return (
    <BrandProvider>
      <div className="app-shell">
        <header className="app-header">
          <h1 className="app-logo">Brand Hygiene Platform</h1>
          <p className="app-subtitle">AI-Powered Brand Intelligence & Onboarding</p>
        </header>

        <nav className="nav-tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              aria-selected={activeTab === tab.id}
              id={`tab-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === 'onboarding' && <OnboardingPage />}
        {activeTab === 'dashboard' && <DashboardPage />}
      </div>
    </BrandProvider>
  );
}

export default App;
