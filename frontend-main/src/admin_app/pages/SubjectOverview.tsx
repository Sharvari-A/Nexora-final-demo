import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, ClipboardList } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useAppContext } from '../context/AppContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

export const SubjectOverview: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { subjects } = useAppContext();
  const subject = subjects.find(s => s.id === id);

  if (!subject) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Subject not found</h2>
          <Button onClick={() => navigate('/subjects')}>
            Go back to Subjects
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" onClick={() => navigate('/subjects')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{subject.name}</h1>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-gray-600">{subject.teacher}</p>
            <span className="text-gray-400">•</span>
            <Badge variant="secondary">{subject.class}</Badge>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Subject Description</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700">{subject.description}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Syllabus Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {subject.notes.map((note, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-sm font-semibold text-blue-600">{index + 1}</span>
                </div>
                <span className="text-gray-900">{note}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};