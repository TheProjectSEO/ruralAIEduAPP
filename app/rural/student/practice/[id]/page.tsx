'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { SpeakerWaveIcon, StarIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarOutlineIcon } from '@heroicons/react/24/outline';

interface Mantra {
  id: string;
  title: string;
  text_devanagari: string;
  text_roman: string;
  category: string;
  difficulty_level: number;
  meaning_hindi: string;
  meaning_english: string;
}

export default function StudentPracticePage() {
  const params = useParams();
  const router = useRouter();
  const mantraId = params.id as string;

  const [studentId, setStudentId] = useState('');
  const [studentName, setStudentName] = useState('');
  const [mantra, setMantra] = useState<Mantra | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selfRating, setSelfRating] = useState(0);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [startTime, setStartTime] = useState<number>(Date.now());

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    // Check if student is logged in
    const studentData = sessionStorage.getItem('rural_student');
    if (!studentData) {
      router.push('/rural/student/login');
      return;
    }

    const student = JSON.parse(studentData);
    setStudentId(student.id);
    setStudentName(student.name);
    setStartTime(Date.now());

    // Fetch mantra
    fetchMantra(student.id);

    // Cleanup TTS on unmount
    return () => {
      if (utteranceRef.current) {
        window.speechSynthesis.cancel();
      }
    };
  }, [mantraId, router]);

  const fetchMantra = async (studentId: string) => {
    try {
      const response = await fetch(
        `/api/rural/student-practice?mantra_id=${mantraId}&student_id=${studentId}`
      );
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to load mantra');
        setLoading(false);
        return;
      }

      setMantra(data.mantra);
      setLoading(false);
    } catch (err) {
      setError('Failed to load mantra');
      setLoading(false);
    }
  };

  const playMantra = () => {
    if (!mantra) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    // Create new utterance
    const utterance = new SpeechSynthesisUtterance(mantra.text_roman);
    utterance.lang = 'hi-IN'; // Hindi for better Sanskrit pronunciation
    utterance.rate = playbackRate;

    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const stopPlayback = () => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
  };

  const handleSavePractice = async (completed: boolean) => {
    if (!studentId || !mantra) return;

    setSaving(true);

    const timeSpent = Math.floor((Date.now() - startTime) / 1000);

    try {
      const response = await fetch('/api/rural/student-practice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student_id: studentId,
          mantra_id: mantra.id,
          completed,
          self_rating: completed ? selfRating : null,
          time_spent_seconds: timeSpent,
          notes: notes || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert('Failed to save practice: ' + (data.error || 'Unknown error'));
        setSaving(false);
        return;
      }

      // Success - redirect back to dashboard
      router.push('/rural/student/dashboard');
    } catch (err) {
      alert('Failed to save practice');
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="text-lg text-gray-600">Loading...</div>
      </div>
    );
  }

  if (error || !mantra) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-xl p-8 max-w-md text-center">
          <p className="text-red-600 mb-4">{error || 'Mantra not found'}</p>
          <button
            onClick={() => router.push('/rural/student/dashboard')}
            className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={() => router.push('/rural/student/dashboard')}
            className="text-sm text-gray-600 hover:text-gray-800 mb-2"
          >
            ← Back to Dashboard
          </button>
          <h1 className="text-2xl font-bold text-green-600">{mantra.title}</h1>
          <p className="text-sm text-gray-600">
            {mantra.category} • Level {mantra.difficulty_level}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Playback Controls */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Listen & Practice</h2>

          <div className="flex items-center gap-4 mb-4">
            <button
              onClick={isPlaying ? stopPlayback : playMantra}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                isPlaying
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              <SpeakerWaveIcon className="w-5 h-5" />
              {isPlaying ? 'Stop' : 'Play Mantra'}
            </button>

            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Speed:</span>
              {[0.5, 0.75, 1, 1.25, 1.5].map((speed) => (
                <button
                  key={speed}
                  onClick={() => setPlaybackRate(speed)}
                  className={`px-3 py-1 rounded text-sm font-medium ${
                    playbackRate === speed
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {speed}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mantra Text */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Mantra Text</h2>

          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Devanagari</h3>
            <p className="text-2xl leading-relaxed font-devanagari text-gray-800">
              {mantra.text_devanagari}
            </p>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Roman (Transliteration)</h3>
            <p className="text-lg leading-relaxed text-gray-700">
              {mantra.text_roman}
            </p>
          </div>

          <div className="border-t pt-4">
            <h3 className="text-sm font-medium text-gray-600 mb-2">Meaning (Hindi)</h3>
            <p className="text-sm text-gray-700 mb-3">{mantra.meaning_hindi}</p>

            <h3 className="text-sm font-medium text-gray-600 mb-2">Meaning (English)</h3>
            <p className="text-sm text-gray-700">{mantra.meaning_english}</p>
          </div>
        </div>

        {/* Self Rating */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">How did you do?</h2>

          <p className="text-sm text-gray-600 mb-4">Rate your practice (1-5 stars)</p>

          <div className="flex gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setSelfRating(star)}
                className="transition-transform hover:scale-110"
              >
                {star <= selfRating ? (
                  <StarIcon className="w-12 h-12 text-yellow-500" />
                ) : (
                  <StarOutlineIcon className="w-12 h-12 text-gray-300" />
                )}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Notes (optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any thoughts about this practice?"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              rows={3}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={() => handleSavePractice(false)}
            disabled={saving}
            className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors disabled:opacity-50"
          >
            Save Progress
          </button>
          <button
            onClick={() => handleSavePractice(true)}
            disabled={saving || selfRating === 0}
            className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Mark as Complete'}
          </button>
        </div>

        {selfRating === 0 && (
          <p className="text-sm text-gray-500 text-center mt-2">
            Please rate your practice to mark as complete
          </p>
        )}
      </div>
    </div>
  );
}
