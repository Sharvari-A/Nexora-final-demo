import { useState } from 'react';
import { Dashboard } from '@/app/components/Dashboard';
import { AssignmentsPage } from '@/app/components/AssignmentsPage';
import { GradesPage } from '@/app/components/GradesPage';
import { SchedulePage } from '@/app/components/SchedulePage';
import { CertificatesPage } from '@/app/components/CertificatesPage';
import { Header } from '@/app/components/Header';

export type PageType = 'dashboard' | 'assignments' | 'grades' | 'schedule' | 'certificates';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F7FA' }}>
      <Header currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="container mx-auto px-4 py-6 max-w-7xl">
        {currentPage === 'dashboard' && <Dashboard setCurrentPage={setCurrentPage} />}
        {currentPage === 'assignments' && <AssignmentsPage />}
        {currentPage === 'grades' && <GradesPage />}
        {currentPage === 'schedule' && <SchedulePage />}
        {currentPage === 'certificates' && <CertificatesPage />}
      </main>
    </div>
  );
}

export default App;
