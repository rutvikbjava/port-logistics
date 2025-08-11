import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { useAuth } from './contexts/useAuth';
import { DataProvider } from './contexts/DataContext';
import LoginPage from './components/auth/LoginPage';
import Dashboard from './components/dashboard/Dashboard';
import VesselManagement from './components/vessels/VesselManagement';
import CargoManagement from './components/cargo/CargoManagement';
import YardManagement from './components/yard/YardManagement';
import LogisticsModule from './components/logistics/LogisticsModule';
import Analytics from './components/analytics/Analytics';
import AdminPanel from './components/admin/AdminPanel';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import { useState } from 'react';

function AppContent() {
  const { user } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  if (!user) {
    return <LoginPage />;
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar isOpen={sidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/vessels" element={<VesselManagement />} />
            <Route path="/cargo" element={<CargoManagement />} />
            <Route path="/yard" element={<YardManagement />} />
            <Route path="/logistics" element={<LogisticsModule />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/admin" element={<AdminPanel />} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <DataProvider>
          <AppContent />
        </DataProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
