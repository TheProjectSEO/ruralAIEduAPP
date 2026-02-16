'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { StarIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarOutlineIcon } from '@heroicons/react/24/outline';

interface Assignment {
  assignment_id: string;
  mantra: {
    id: string;
    title: string;
    text_devanagari: string;
    text_roman: string;
    category: string;
    difficulty_level: number;
    meaning_hindi: string;
  };
  assigned_date: string;
  target_date: string;
  class_completion: number;
  my_status: 'not_started' | 'in_progress' | 'completed';
  my_rating?: number;
  practice_count: number;
}

export default function StudentDashboardPage() {
  const router = useRouter();
  const [studentName, setStudentName] = useState('');
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if student is logged in
    const studentData = sessionStorage.getItem('rural_student');
    if (!studentData) {
      router.push('/rural/student/login');
      return;
    }

    const student = JSON.parse(studentData);
    setStudentName(student.name);

    // Fetch assignments
    fetchAssignments(student.id);
  }, [router]);

  const fetchAssignments = async (studentId: string) => {
    try {
      const response = await fetch(`/api/rural/student-dashboard?student_id=${studentId}`);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to load assignments');
        setLoading(false);
        return;
      }

      setAssignments(data.assignments);
      setLoading(false);
    } catch (err) {
      setError('Failed to load assignments');
      setLoading(false);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('rural_student');
    router.push('/rural/student/login');
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      not_started: 'bg-gray-100 text-gray-700',
      in_progress: 'bg-yellow-100 text-yellow-700',
      completed: 'bg-green-100 text-green-700',
    };

    const labels = {
      not_started: 'Not Started',
      in_progress: 'In Progress',
      completed: 'Completed',
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const renderStars = (rating?: number) => {
    if (!rating) return null;

    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          star <= rating ? (
            <StarIcon key={star} className="w-4 h-4 text-yellow-500" />
          ) : (
            <StarOutlineIcon key={star} className="w-4 h-4 text-gray-300" />
          )
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-green-600">Sanskrit Shiksha</h1>
            <p className="text-sm text-gray-600">Welcome, {studentName}!</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-2">My Assignments</h2>
          <p className="text-sm text-gray-600">Practice the mantras assigned by your teacher</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {assignments.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center">
            <p className="text-gray-600">No assignments yet. Your teacher will assign mantras soon!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {assignments.map((assignment) => (
              <div
                key={assignment.assignment_id}
                className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => router.push(`/rural/student/practice/${assignment.mantra.id}`)}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 mb-1">
                      {assignment.mantra.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">{assignment.mantra.category}</p>
                  </div>
                  {getStatusBadge(assignment.my_status)}
                </div>

                <div className="text-sm text-gray-700 mb-3 font-devanagari">
                  {assignment.mantra.text_devanagari.substring(0, 100)}
                  {assignment.mantra.text_devanagari.length > 100 && '...'}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600">
                  <div className="flex items-center gap-4">
                    <span>Difficulty: Level {assignment.mantra.difficulty_level}</span>
                    <span>Practice Count: {assignment.practice_count}</span>
                  </div>
                  {assignment.my_rating && renderStars(assignment.my_rating)}
                </div>

                {assignment.class_completion > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${assignment.class_completion}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-600">
                        {assignment.class_completion}% class completed
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
