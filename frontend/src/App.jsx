import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Builder from './pages/Builder';
import Run from './pages/Run';
import Status from './pages/Status';

export default function App() {
  const { pathname } = useLocation();

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
      <header className="mb-8 bg-white/80 backdrop-blur rounded-2xl shadow-sm border border-gray-100 px-6 py-4 flex items-center justify-between flex-wrap gap-4">
        <Link to="/" className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent hover:opacity-80 transition-opacity">
          Workflow Builder
        </Link>
        <nav className="flex gap-1">
          {[
            { to: '/', label: 'Home' },
            { to: '/builder', label: 'Builder' },
            { to: '/run', label: 'Run' },
            { to: '/status', label: 'Status' },
          ].map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                pathname === to
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/run" element={<Run />} />
          <Route path="/status" element={<Status />} />
        </Routes>
      </main>
    </div>
  );
}
