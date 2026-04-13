'use client';

export default function LearnPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <a href="/" className="text-blue-600 hover:text-blue-800 font-semibold">
            ← Back to Home
          </a>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Learn</h1>
          <p className="text-gray-600 mb-6">Browse available courses and learning materials</p>

          <div className="space-y-4">
            <div className="p-4 border-2 border-blue-200 rounded-lg hover:border-blue-400 cursor-pointer transition">
              <h3 className="text-lg font-semibold text-gray-800">Mathematics</h3>
              <p className="text-gray-600 text-sm">Master algebra, geometry, and calculus</p>
            </div>
            <div className="p-4 border-2 border-blue-200 rounded-lg hover:border-blue-400 cursor-pointer transition">
              <h3 className="text-lg font-semibold text-gray-800">Science</h3>
              <p className="text-gray-600 text-sm">Explore physics, chemistry, and biology</p>
            </div>
            <div className="p-4 border-2 border-blue-200 rounded-lg hover:border-blue-400 cursor-pointer transition">
              <h3 className="text-lg font-semibold text-gray-800">Languages</h3>
              <p className="text-gray-600 text-sm">Learn new languages with AI assistance</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
