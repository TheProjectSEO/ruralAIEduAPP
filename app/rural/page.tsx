'use client';

import { useRouter } from 'next/navigation';
import { UserIcon, AcademicCapIcon } from '@heroicons/react/24/outline';

export default function RuralLandingPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 mb-4">
            Sanskrit Shiksha
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            संस्कृत शिक्षा - भारत के सरकारी विद्यालयों के लिए
          </p>
          <p className="text-lg text-gray-500">
            Digital Sanskrit Learning for Rural Government Schools
          </p>
        </div>

        {/* Login Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Student Login */}
          <div
            onClick={() => router.push('/rural/student/login')}
            className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform transition-all hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-green-400"
          >
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <UserIcon className="w-12 h-12 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Student Login</h2>
              <p className="text-gray-600 mb-6">
                छात्र लॉगिन
              </p>
              <p className="text-sm text-gray-500 mb-6">
                Practice assigned mantras, listen to pronunciation, and track your progress
              </p>
              <div className="bg-green-50 rounded-lg p-4 text-sm text-gray-700">
                <p className="font-medium mb-1">You will need:</p>
                <ul className="text-left space-y-1">
                  <li>• Class ID</li>
                  <li>• Roll Number</li>
                  <li>• 4-digit PIN</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Teacher Login */}
          <div
            onClick={() => router.push('/rural/teacher/login')}
            className="bg-white rounded-2xl shadow-xl p-8 cursor-pointer transform transition-all hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-blue-400"
          >
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-6">
                <AcademicCapIcon className="w-12 h-12 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-3">Teacher Login</h2>
              <p className="text-gray-600 mb-6">
                शिक्षक लॉगिन
              </p>
              <p className="text-sm text-gray-500 mb-6">
                Manage your class, assign mantras, and track student progress
              </p>
              <div className="bg-blue-50 rounded-lg p-4 text-sm text-gray-700">
                <p className="font-medium mb-1">You will need:</p>
                <ul className="text-left space-y-1">
                  <li>• 6-digit Teacher PIN</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">Key Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="text-4xl mb-3">🎧</div>
              <h3 className="font-bold text-gray-800 mb-2">Listen & Learn</h3>
              <p className="text-sm text-gray-600">
                Native browser TTS for offline-capable pronunciation practice
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="text-4xl mb-3">📚</div>
              <h3 className="font-bold text-gray-800 mb-2">NCERT Aligned</h3>
              <p className="text-sm text-gray-600">
                Pre-loaded curriculum aligned with government standards
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <div className="text-4xl mb-3">📊</div>
              <h3 className="font-bold text-gray-800 mb-2">Track Progress</h3>
              <p className="text-sm text-gray-600">
                Teachers monitor class completion and student ratings
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 text-center text-sm text-gray-500">
          <p>Part of the Digital India Initiative</p>
          <p className="mt-2">Free for all Government Schools</p>
        </div>
      </div>
    </div>
  );
}
