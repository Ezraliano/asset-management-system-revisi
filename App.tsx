import React, { useState, useCallback } from 'react';
import { View } from './types';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import AssetList from './components/AssetList';
import AssetDetail from './components/AssetDetail';
import QRCodeScanner from './components/QRCodeScanner';
import UserList from './components/UserList';
import ReportView from './components/ReportView';
import BulkTransaction from './components/BulkTransaction';
import { LanguageProvider } from './hooks/useTranslation';

const AppContent: React.FC = () => {
  const [view, setView] = useState<View>({ type: 'DASHBOARD' });
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const navigateTo = useCallback((newView: View) => {
    setView(newView);
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  }, []);

  const renderView = () => {
    switch (view.type) {
      case 'DASHBOARD':
        return <Dashboard navigateTo={navigateTo} />;
      case 'ASSET_LIST':
        return <AssetList navigateTo={navigateTo} />;
      case 'ASSET_DETAIL':
        return <AssetDetail assetId={view.assetId} navigateTo={navigateTo} />;
      case 'QR_SCANNER':
        return <QRCodeScanner navigateTo={navigateTo} />;
      case 'USERS':
          return <UserList />;
      case 'REPORTS':
          return <ReportView />;
      case 'BULK_TRANSACTION':
          return <BulkTransaction navigateTo={navigateTo} />;
      default:
        return <Dashboard navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-sans text-dark-text">
      <Header isSidebarOpen={isSidebarOpen} setSidebarOpen={setSidebarOpen} navigateTo={navigateTo} currentView={view} />
      {/* 
        Main content area:
        - Pushes over by the width of the sidebar (`lg:ml-64`) on large screens
          to prevent content from being hidden underneath the permanent sidebar.
        - On smaller screens, it takes up the full width since the sidebar is an overlay.
      */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto transition-all duration-300 lg:ml-64">
        {renderView()}
      </main>
    </div>
  );
};


const App: React.FC = () => (
  <LanguageProvider>
    <AppContent />
  </LanguageProvider>
);


export default App;