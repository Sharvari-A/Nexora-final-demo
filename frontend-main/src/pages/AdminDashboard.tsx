import { Routes, Route } from "react-router-dom";
import { AppProvider } from "../admin_app/context/AppContext";
import { ThemeProvider } from "../admin_app/context/ThemeContext";
import { Layout } from "../admin_app/components/Layout";

import { Dashboard } from "../admin_app/pages/Dashboard";
import { Students } from "../admin_app/pages/Students";
import { Faculty } from "../admin_app/pages/Faculty";
import { Subjects } from "../admin_app/pages/Subjects";
import { SubjectOverview } from "../admin_app/pages/SubjectOverview";
import { Fees } from "../admin_app/pages/Fees";
import { BusFees } from "../admin_app/pages/BusFees";
import { Results } from "../admin_app/pages/Results";
import { OfficeAdmin } from "../admin_app/pages/OfficeAdmin";
import { Notifications } from "../admin_app/pages/Notifications";
import { Settings } from "../admin_app/pages/Settings";
import { ActivityLog } from "../admin_app/pages/ActivityLog";
import { Toaster } from "../admin_app/components/ui/sonner";

export default function AdminDashboard() {
  return (
    <ThemeProvider>
      <AppProvider>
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
      </AppProvider>
    </ThemeProvider>
  );
}