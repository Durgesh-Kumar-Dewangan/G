'use client';

import { useState } from 'react';
import axios from 'axios';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const testBackend = async () => {
    try {
      setLoading(true);
      setError('');
      setMessage('');
      
      // Test backend health
      const response = await axios.get('http://localhost:8000/health', {
        timeout: 5000,
      });
      
      setMessage(`✓ Backend is running: ${JSON.stringify(response.data)}`);
    } catch (err: any) {
      setError(`✗ Backend not available: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-blue-50 to-blue-100 p-8">
      <div className="w-full max-w-md space-y-8 text-center">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">WorkLab</h1>
          <p className="text-gray-600">AI-powered learning platform</p>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800">System Status</h2>
            
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-gray-700">Frontend</span>
                <span className="text-green-600 font-semibold">✓ Running</span>
              </div>
              
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-700">Backend</span>
                <span className={`font-semibold ${message ? 'text-green-600' : error ? 'text-red-600' : 'text-gray-500'}`}>
                  {loading ? '⏳ Checking...' : message ? '✓ Running' : error ? '✗ Not running' : '? Unknown'}
                </span>
              </div>
            </div>
          </div>

          {message && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-800 text-sm">{message}</p>
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          )}

          <button
            onClick={testBackend}
            disabled={loading}
            className="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
          >
            {loading ? 'Checking...' : 'Test Backend Connection'}
          </button>

          <div className="pt-4 border-t border-gray-200">
            <div className="space-y-2 text-left text-sm text-gray-600">
              <p><span className="font-semibold">Frontend:</span> http://localhost:3000</p>
              <p><span className="font-semibold">Backend:</span> http://localhost:8000</p>
              <p><span className="font-semibold">API Docs:</span> http://localhost:8000/docs</p>
            </div>
          </div>

          <div className="text-xs text-gray-500 pt-2">
            <p>Ready for end-to-end testing</p>
          </div>
        </div>

        <nav className="flex gap-4 justify-center">
          <a href="/teacher" className="text-blue-600 hover:text-blue-800 font-semibold">
            Teacher Dashboard
          </a>
          <a href="/learn" className="text-blue-600 hover:text-blue-800 font-semibold">
            Learn
          </a>
        </nav>
      </div>
    </main>
  );
}
