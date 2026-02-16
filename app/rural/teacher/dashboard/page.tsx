'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { PlusIcon, UserGroupIcon } from '@heroicons/react/24/outline';

interface Student {
  id: string;
  name: string;
  roll_number: string;
}

interface Assignment {
  id: string;
  assigned_date: string;
  target_completion_date: string;
  completion_percentage: number;
  curriculum_mantras: {
    id: string;
    title: string;
    category: string;
    difficulty_level: number;
    standard: number;
  };
}

interface TeacherClass {
  id: string;
  standard: number;
  section: string;
  teacher_name: string;
  school_name: string;
  school_code: string;
}

export default function TeacherDashboardPage() {
  const router = useRouter();
  const [teacherClass, setTeacherClass] = useState<TeacherClass | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [view, setView] = useState<'assignments' | 'students'>('assignments');

  useEffect(() => {
    // Check if teacher is logged in
    const teacherData = sessionStorage.getItem('rural_teacher');
    if (!teacherData) {
      router.push('/rural/teacher/login');
      return;
    }

    const teacher = JSON.parse(teacherData);
    fetchDashboard(teacher.class_id);
  }, [router]);

  const fetchDashboard = async (classId: string) => {
    try {
      const response = await fetch(`/api/rural/teacher-dashboard?class_id=${classId}`);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to load dashboard');
        setLoading(false);
        return;
      }

      setTeacherClass(data.class);
      setStudents(data.students);
      setAssignments(data.assignments);
      setLoading(false);
    } catch (err) {
      setError('Failed to load dashboard');
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('rural_teacher');
    router.push('/rural/teacher/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-blue-600">Sanskrit Shiksha - Teacher Portal</h1>
              {teacherClass && (
                <p className="text-sm text-gray-600">
                  {teacherClass.school_name} • Class {teacherClass.standard}{teacherClass.section} • {students.length} Students
                </p>
              )}
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
            >
              Logout
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-4 mt-4 border-b border-gray-200">
            <button
              onClick={() => setView('assignments')}
              className={`px-4 py-2 font-medium transition-colors ${
                view === 'assignments'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Assignments ({assignments.length})
            </button>
            <button
              onClick={() => setView('students')}
              className={`px-4 py-2 font-medium transition-colors ${
                view === 'students'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Students ({students.length})
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {/* Assignments View */}
        {view === 'assignments' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-800">Assigned Mantras</h2>
                <p className="text-sm text-gray-600">Track class progress on assigned mantras</p>
              </div>
              <button
                onClick={() => router.push('/rural/teacher/assign')}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                <PlusIcon className="w-5 h-5" />
                Assign New Mantra
              </button>
            </div>

            {assignments.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                <p className="text-gray-600 mb-4">No assignments yet</p>
                <button
                  onClick={() => router.push('/rural/teacher/assign')}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Assign First Mantra
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {assignments.map((assignment) => (
                  <div
                    key={assignment.id}
                    className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-800 mb-1">
                          {assignment.curriculum_mantras.title}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {assignment.curriculum_mantras.category} • Level {assignment.curriculum_mantras.difficulty_level}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-blue-600">
                          {assignment.completion_percentage}%
                        </div>
                        <div className="text-xs text-gray-500">completed</div>
                      </div>
                    </div>

                    <div className="bg-gray-200 rounded-full h-3 mb-3">
                      <div
                        className="bg-blue-600 h-3 rounded-full transition-all"
                        style={{ width: `${assignment.completion_percentage}%` }}
                      />
                    </div>

                    <div className="flex justify-between text-sm text-gray-600">
                      <span>
                        Assigned: {new Date(assignment.assigned_date).toLocaleDateString('en-IN')}
                      </span>
                      {assignment.target_completion_date && (
                        <span>
                          Target: {new Date(assignment.target_completion_date).toLocaleDateString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Students View */}
        {view === 'students' && (
          <div>
            <div className="mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-2">Class Roster</h2>
              <p className="text-sm text-gray-600">Total {students.length} students</p>
            </div>

            {students.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                <UserGroupIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">No students enrolled yet</p>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Roll No.
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {students.map((student) => (
                      <tr key={student.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {student.roll_number}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                          {student.name}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                          <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
                            Active
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
