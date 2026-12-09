// ============================================================
// GIFT CFO Intelligence Hub — Main App with Routing
// ============================================================
import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppProvider, useApp } from './contexts/AppContext';
import { seedDemoData } from './db/seed';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CompanyResearch, { ResearchDetail } from './pages/CompanyResearch';
import CompetitorResearch, { CompetitorDetail } from './pages/CompetitorResearch';
import GlobalNRIResearch, { ProspectDetail } from './pages/GlobalNRIResearch';
import ProductIdeas, { ProductDetail } from './pages/ProductIdeas';
import MVPLab, { MVPDetail } from './pages/MVPLab';
import ContentStudio, { ContentDetail } from './pages/ContentStudio';
import LeadsCRM, { LeadDetail } from './pages/LeadsCRM';
import WeeklyReports from './pages/WeeklyReports';
import FinalPresentation from './pages/FinalPresentation';
import AICopilot from './pages/AICopilot';

// Protected layout with sidebar + topbar
function AppLayout() {
  const { toast } = useApp();
  return (
    <div className="app-shell">
      <Sidebar />
      <Topbar />
      <main className="app-main">
        <div className="app-content">
          <Outlet />
        </div>
      </main>
      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: '24px', right: '24px', zIndex: 600,
          padding: '12px 20px', borderRadius: '8px',
          background: toast.variant === 'error' ? 'var(--color-red)' : 'var(--color-accent)',
          color: 'white', fontSize: '0.875rem', fontWeight: 500,
          boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
          animation: 'slideInUp 0.2s ease',
        }}>
          {toast.message}
        </div>
      )}
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}><p>Loading...</p></div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

function AppRouter() {
  const { user, loading } = useAuth();
  const [seeded, setSeeded] = useState(false);

  useEffect(() => {
    seedDemoData().then(() => setSeeded(true)).catch(console.error);
  }, []);

  if (loading || !seeded) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh', gap: '16px' }}>
        <div style={{ width: '40px', height: '40px', background: 'var(--color-accent)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: '14px' }}>GC</div>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>Loading GIFT CFO Intelligence Hub...</p>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login />} />
      <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/research" element={<CompanyResearch />} />
        <Route path="/research/:id" element={<ResearchDetail />} />
        <Route path="/competitors" element={<CompetitorResearch />} />
        <Route path="/competitors/:id" element={<CompetitorDetail />} />
        <Route path="/global" element={<GlobalNRIResearch />} />
        <Route path="/global/:id" element={<ProspectDetail />} />
        <Route path="/products" element={<ProductIdeas />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/mvps" element={<MVPLab />} />
        <Route path="/mvps/:id" element={<MVPDetail />} />
        <Route path="/content" element={<ContentStudio />} />
        <Route path="/content/:id" element={<ContentDetail />} />
        <Route path="/leads" element={<LeadsCRM />} />
        <Route path="/leads/:id" element={<LeadDetail />} />
        <Route path="/reports" element={<WeeklyReports />} />
        <Route path="/presentation" element={<FinalPresentation />} />
        <Route path="/copilot" element={<AICopilot />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppProvider>
          <AppRouter />
        </AppProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
