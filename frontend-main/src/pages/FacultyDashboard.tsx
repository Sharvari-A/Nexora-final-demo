import { Routes, Route } from "react-router-dom";
import { Toaster } from "@faculty/components/ui/sonner";

import Dashboard from "@faculty/pages/Dashboard";
import StudyMaterials from "@faculty/pages/StudyMaterials";
import UploadMaterial from "@faculty/pages/UploadMaterial";
import Assignments from "@faculty/pages/Assignments";
import AssignmentDetails from "@faculty/pages/AssignmentDetails";
import CreateAssignment from "@faculty/pages/CreateAssignment";
import Marks from "@faculty/pages/Marks";
import Attendance from "@faculty/pages/Attendance";
import BusFees from "@faculty/pages/BusFees";
import Students from "@faculty/pages/Students";
import SubjectsList from "@faculty/pages/SubjectsList";
import Reports from "@faculty/pages/Reports";

export default function FacultyDashboard() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/study-materials" element={<StudyMaterials />} />
        <Route path="/upload-material" element={<UploadMaterial />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/assignments/:id" element={<AssignmentDetails />} />
        <Route path="/create-assignment" element={<CreateAssignment />} />
        <Route path="/marks" element={<Marks />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/bus-fees" element={<BusFees />} />
        <Route path="/students" element={<Students />} />
        <Route path="/subjects" element={<SubjectsList />} />
        <Route path="/reports" element={<Reports />} />
      </Routes>
      <Toaster />
    </>
  );
}