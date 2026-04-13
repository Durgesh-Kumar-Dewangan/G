'use client';

import { useState } from 'react';
import axios from 'axios';

export default function TeacherPage() {
  const [testMessage, setTestMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const runTest = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8000/api/test', {
        timeout: 5000,
      });
      setTestMessage(JSON.stringify(response.data, null, 2));
    } catch (error: any) {
      setTestMessage(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <a href="/" className="text-blue-600 hover:text-blue-800 font-semibold">
            ← Back to Home
          </a>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Teacher Dashboard</h1>
          <p className="text-gray-600 mb-6">Manage your courses and students</p>

          <div className="space-y-6">
            <div className="p-6 bg-blue-50 rounded-lg">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Test</h2>
              <button
                onClick={runTest}
                disabled={loading}
                className="py-2 px-6 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
              >
                {loading ? 'Testing...' : 'Test Backend API'}
              </button>
              {testMessage && (
                <pre className="mt-4 p-4 bg-gray-900 text-green-400 rounded font-mono text-sm overflow-auto max-h-40">
                  {testMessage}
                </pre>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 border-2 border-blue-200 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Courses</h3>
                <p className="text-gray-600">Manage your courses (Coming soon)</p>
              </div>
              <div className="p-6 border-2 border-blue-200 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Students</h3>
                <p className="text-gray-600">View and manage students (Coming soon)</p>
              </div>
              <div className="p-6 border-2 border-blue-200 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Analytics</h3>
                <p className="text-gray-600">View student performance (Coming soon)</p>
              </div>
              <div className="p-6 border-2 border-blue-200 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Settings</h3>
                <p className="text-gray-600">Configure your profile (Coming soon)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
