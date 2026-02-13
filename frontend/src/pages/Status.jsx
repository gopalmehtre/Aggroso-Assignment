import { useEffect, useState } from 'react';
import { api } from '../api';

function StatusRow({ label, ok, message }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
      <span className="font-medium text-gray-700">{label}</span>
      <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${
        ok ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
      }`}>
        <span className={`w-2 h-2 rounded-full ${ok ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
        {message}
      </div>
    </div>
  );
}

export default function Status() {
  const [status, setStatus] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.getHealth().then(setStatus).catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-red-700">
        Status check failed: {error}
      </div>
    );
  }

  if (!status) {
    return (
      <div className="flex items-center justify-center py-12 text-gray-400 gap-2">
        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
        Loading health checks…
      </div>
    );
  }

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">System Status</h2>
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm">
        <StatusRow label="Backend"  ok={status.backend.ok}  message={status.backend.message} />
        <StatusRow label="Database" ok={status.database.ok} message={status.database.message} />
        <StatusRow label="LLM"      ok={status.llm.ok}      message={status.llm.message} />
      </div>
    </section>
  );
}
