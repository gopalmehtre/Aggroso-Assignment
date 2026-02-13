import { useState } from 'react';
import { api } from '../api';

const STEP_OPTIONS = [
  { value: 'clean', label: 'Clean Text' },
  { value: 'summarize', label: 'Summarize'},
  { value: 'keypoints', label: 'Extract Key Points' },
  { value: 'tag', label: 'Tag Category'}
];

export default function Builder() {
  const [name, setName] = useState('');
  const [steps, setSteps] = useState(['clean', 'summarize']);
  const [message, setMessage] = useState('');

  function toggleStep(value) {
    setSteps((prev) => {
      const exists = prev.includes(value);
      if (exists) {
        if (prev.length <= 2) return prev;
        return prev.filter((step) => step !== value);
      }
      if (prev.length >= 4) return prev;
      return [...prev, value];
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('Saving...');
    try {
      await api.createWorkflow({ name, steps });
      setName('');
      setSteps(['clean', 'summarize']);
      setMessage('Workflow saved successfully!');
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Create Workflow</h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm"
      >
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Workflow Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Content Analyzer"
            required
            className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          />
        </label>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Steps (pick 2–4)</legend>
          <div className="grid grid-cols-2 gap-3">
            {STEP_OPTIONS.map((option) => {
              const active = steps.includes(option.value);
              return (
                <label
                  key={option.value}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all duration-150 ${
                    active
                      ? 'border-blue-500 bg-blue-50 shadow-sm shadow-blue-100'
                      : 'border-gray-200 bg-gray-50 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={() => toggleStep(option.value)}
                    className="sr-only"
                  />
                  <span className="text-lg">{option.icon}</span>
                  <span className={`text-sm font-medium ${active ? 'text-blue-700' : 'text-gray-600'}`}>
                    {option.label}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        <button
          type="submit"
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all shadow-md shadow-blue-200"
        >
          Save Workflow
        </button>

        {message && (
          <p className={`text-sm font-medium text-center ${message.includes('success') ? 'text-green-600' : 'text-gray-500'}`}>
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
