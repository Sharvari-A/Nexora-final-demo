import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Students } from './pages/Students';
import { Faculty } from './pages/Faculty';
import { Subjects } from './pages/Subjects';
import { SubjectOverview } from './pages/SubjectOverview';
import { Fees } from './pages/Fees';
import { BusFees } from './pages/BusFees';
import { Results } from './pages/Results';
import { OfficeAdmin } from './pages/OfficeAdmin';
import { Notifications } from './pages/Notifications';
import { Settings } from './pages/Settings';
import { ActivityLog } from './pages/ActivityLog';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/students" element={<Students />} />
              <Route path="/faculty" element={<Faculty />} />
              <Route path="/subjects" element={<Subjects />} />
              <Route path="/subjects/:id" element={<SubjectOverview />} />
              <Route path="/fees" element={<Fees />} />
              <Route path="/bus-fees" element={<BusFees />} />
              <Route path="/results" element={<Results />} />
              <Route path="/office-admin" element={<OfficeAdmin />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/activity-log" element={<ActivityLog />} />
            </Routes>
          </Layout>
          <Toaster position="top-right" />
        </BrowserRouter>
      </AppProvider>
    </ThemeProvider>
  );
}

export default App;