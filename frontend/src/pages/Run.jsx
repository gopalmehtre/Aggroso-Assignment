import { useEffect, useState } from 'react';
import { api } from '../api';

export default function Run() {
  const [workflows, setWorkflows] = useState([]);
  const [workflowId, setWorkflowId] = useState('');
  const [inputText, setInputText] = useState('AI is transforming healthcare and finance industries...');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function loadWorkflows() {
    const list = await api.getWorkflows();
    setWorkflows(list);
    if (list.length && !workflowId) setWorkflowId(list[0]._id);
  }

  async function loadHistory() {
    const runs = await api.getRuns(5);
    setHistory(runs);
  }

  useEffect(() => {
    loadWorkflows().catch((e) => setMessage(e.message));
    loadHistory().catch((e) => setMessage(e.message));
  }, []);

  async function handleRun(event) {
    event.preventDefault();
    setLoading(true);
    setMessage('Running workflow...');
    try {
      const data = await api.runWorkflow(workflowId, { inputText });
      setResult(data);
      await loadHistory();
      setMessage('Workflow complete.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Run Workflow</h2>
      <form onSubmit={handleRun} className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Choose Workflow</span>
          <select
            value={workflowId}
            onChange={(e) => setWorkflowId(e.target.value)}
            required
            className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
          >
            {workflows.map((w) => (
              <option key={w._id} value={w._id}>
                {w.name} ({w.steps.join(' → ')})
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-sm font-semibold text-gray-700 uppercase tracking-wide">Input Text</span>
          <textarea
            rows={5}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            required
            className="block w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-y"
          />
        </label>

        <button
          type="submit"
          disabled={!workflowId || loading}
          className="w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all shadow-md shadow-blue-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Processing…' : 'Run'}
        </button>

        {message && <p className="text-sm text-gray-500 text-center">{message}</p>}
      </form>

      {result && (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
          <h3 className="text-lg font-bold text-gray-900">Step Outputs</h3>
          <p className="text-sm text-gray-500">
            <span className="font-medium text-gray-700">Input:</span> {result.inputText}
          </p>
          {result.outputs.map((step, i) => (
            <div key={`${step.step}-${i}`} className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                  {i + 1}
                </span>
                <h4 className="font-semibold text-gray-700">{step.label}</h4>
              </div>
              <pre className="whitespace-pre-wrap bg-slate-50 border border-slate-200 p-4 rounded-xl text-sm text-gray-800 leading-relaxed">
                {step.output}
              </pre>
            </div>
          ))}
        </div>
      )}
      
      <div className="bg-white border border-gray-100 rounded-2xl p-6 sm:p-8 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-gray-900">Recent Runs</h3>
        {history.length === 0 && <p className="text-gray-400 text-sm">No runs yet — try running a workflow above.</p>}
        {history.map((run) => (
          <div key={run._id} className="border-t border-gray-100 pt-4 space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="font-semibold text-gray-800">{run.workflowName}</span>
              <span className="text-xs text-gray-400">{new Date(run.createdAt).toLocaleString()}</span>
            </div>
            <p className="text-sm text-gray-500 truncate">
              <span className="font-medium text-gray-600">Input:</span> {run.inputText}
            </p>
            <ul className="space-y-1">
              {run.outputs.map((item, idx) => (
                <li key={`${run._id}-${idx}`} className="text-sm text-gray-600 pl-4 border-l-2 border-blue-200">
                  <span className="font-medium text-gray-700">{item.step}:</span> {item.output}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
