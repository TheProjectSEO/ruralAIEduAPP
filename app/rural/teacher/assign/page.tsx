'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircleIcon } from '@heroicons/react/24/solid';

interface Mantra {
  id: string;
  title: string;
  text_devanagari: string;
  text_roman: string;
  category: string;
  difficulty_level: number;
  standard: number;
  meaning_hindi: string;
  meaning_english: string;
}

const CATEGORIES = ['Meditation', 'Prayer', 'Protection', 'Peace', 'Healing', 'Wisdom', 'Devotion', 'Prosperity'];

export default function AssignMantraPage() {
  const router = useRouter();
  const [classId, setClassId] = useState('');
  const [standard, setStandard] = useState<number>(0);
  const [mantras, setMantras] = useState<Mantra[]>([]);
  const [filteredMantras, setFilteredMantras] = useState<Mantra[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedMantra, setSelectedMantra] = useState<Mantra | null>(null);
  const [targetDate, setTargetDate] = useState('');
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Check if teacher is logged in
    const teacherData = sessionStorage.getItem('rural_teacher');
    if (!teacherData) {
      router.push('/rural/teacher/login');
      return;
    }

    const teacher = JSON.parse(teacherData);
    setClassId(teacher.class_id);
    setStandard(teacher.standard);

    // Fetch mantras
    fetchMantras(teacher.standard);
  }, [router]);

  const fetchMantras = async (std: number) => {
    try {
      const response = await fetch(`/api/rural/assign-mantra?standard=${std}`);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to load mantras');
        setLoading(false);
        return;
      }

      setMantras(data.mantras);
      setFilteredMantras(data.mantras);
      setLoading(false);
    } catch (err) {
      setError('Failed to load mantras');
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedCategory) {
      setFilteredMantras(mantras.filter(m => m.category === selectedCategory));
    } else {
      setFilteredMantras(mantras);
    }
  }, [selectedCategory, mantras]);

  const handleAssign = async () => {
    if (!selectedMantra || !classId) return;

    setAssigning(true);
    setError('');

    try {
      const response = await fetch('/api/rural/assign-mantra', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          class_id: classId,
          mantra_id: selectedMantra.id,
          target_completion_date: targetDate || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to assign mantra');
        setAssigning(false);
        return;
      }

      setSuccess(true);
      setTimeout(() => {
        router.push('/rural/teacher/dashboard');
      }, 1500);
    } catch (err) {
      setError('Failed to assign mantra');
      setAssigning(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md text-center">
          <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Mantra Assigned!</h2>
          <p className="text-gray-600">Redirecting to dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <button
            onClick={() => router.push('/rural/teacher/dashboard')}
            className="text-sm text-gray-600 hover:text-gray-800 mb-2"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-2xl font-bold text-blue-600">Assign Mantra to Class</h1>
          <p className="text-sm text-gray-600">Choose a mantra from the curriculum</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Category Filter */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <h2 className="text-sm font-medium text-gray-700 mb-3">Filter by Category</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === null
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({mantras.length})
            </button>
            {CATEGORIES.map((category) => {
              const count = mantras.filter(m => m.category === category).length;
              if (count === 0) return null;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Mantras List */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-bold text-gray-800 mb-4">
              Available Mantras ({filteredMantras.length})
            </h2>

            {filteredMantras.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm p-8 text-center">
                <p className="text-gray-600">No mantras found for this standard</p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredMantras.map((mantra) => (
                  <div
                    key={mantra.id}
                    onClick={() => setSelectedMantra(mantra)}
                    className={`bg-white rounded-lg shadow-sm p-6 cursor-pointer transition-all ${
                      selectedMantra?.id === mantra.id
                        ? 'ring-2 ring-blue-500 shadow-md'
                        : 'hover:shadow-md'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-lg font-bold text-gray-800">{mantra.title}</h3>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium">
                        Level {mantra.difficulty_level}
                      </span>
                    </div>

                    <p className="text-sm text-gray-600 mb-3">{mantra.category}</p>

                    <p className="text-sm text-gray-700 font-devanagari mb-2">
                      {mantra.text_devanagari.substring(0, 100)}
                      {mantra.text_devanagari.length > 100 && '...'}
                    </p>

                    <p className="text-xs text-gray-500 italic">
                      {mantra.meaning_english.substring(0, 120)}
                      {mantra.meaning_english.length > 120 && '...'}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Assignment Panel */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-4">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Assignment Details</h2>

              {!selectedMantra ? (
                <p className="text-sm text-gray-600">Select a mantra to assign</p>
              ) : (
                <>
                  <div className="mb-6 pb-6 border-b border-gray-200">
                    <h3 className="font-bold text-gray-800 mb-2">{selectedMantra.title}</h3>
                    <p className="text-sm text-gray-600 mb-1">{selectedMantra.category}</p>
                    <p className="text-xs text-gray-500">Difficulty Level {selectedMantra.difficulty_level}</p>
                  </div>

                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Target Completion Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={targetDate}
                      onChange={(e) => setTargetDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <button
                    onClick={handleAssign}
                    disabled={assigning}
                    className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {assigning ? 'Assigning...' : 'Assign to Class'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
