import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@faculty/components/ui/sonner';
import Dashboard from './pages/Dashboard';
import StudyMaterials from './pages/StudyMaterials';
import Assignments from './pages/Assignments';
import Marks from './pages/Marks';
import Attendance from './pages/Attendance';
import BusFees from './pages/BusFees';
import Students from './pages/Students';
import Reports from './pages/Reports';
import SubjectsList from './pages/SubjectsList';
import AssignmentDetails from './pages/AssignmentDetails';
import UploadMaterial from './pages/UploadMaterial';
import CreateAssignment from './pages/CreateAssignment';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="study-materials" element={<StudyMaterials />} />
        <Route path="upload-material" element={<UploadMaterial />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="assignments/:id" element={<AssignmentDetails />} />
        <Route path="create-assignment" element={<CreateAssignment />} />
        <Route path="marks" element={<Marks />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="bus-fees" element={<BusFees />} />
        <Route path="students" element={<Students />} />
        <Route path="subjects" element={<SubjectsList />} />
        <Route path="reports" element={<Reports />} />
      </Routes>
      <Toaster />
    </Router>
  );
}