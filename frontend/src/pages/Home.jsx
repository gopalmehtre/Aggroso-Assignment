import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="text-center py-12 space-y-6">
      <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-medium px-4 py-1.5 rounded-full">
        <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
        AI-Powered Workflow Engine
      </div>

      <h2 className="text-4xl font-extrabold text-gray-900 tracking-tight">
        Build. Run. <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Analyze.</span>
      </h2>

      <p className="text-lg text-gray-500 max-w-xl mx-auto">
        Create workflows with 2-4 AI steps, run them on any text, and inspect every step's output in real time.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mx-auto pt-4">
        <Link to="/builder" className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-2 hover:shadow-lg hover:border-blue-200 hover:-translate-y-1 transition-all duration-200 cursor-pointer no-underline">
          <div className="flex justify-center">
            <svg stroke="black" fill="black" height="32" width="32" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M13.78 15.3L19.78 21.3L21.89 19.14L15.89 13.14L13.78 15.3M17.5 10.1C17.11 10.1 16.69 10.05 16.36 9.91L4.97 21.25L2.86 19.14L10.27 11.74L8.5 9.96L7.78 10.66L6.33 9.25V12.11L5.63 12.81L2.11 9.25L2.81 8.55H5.62L4.22 7.14L7.78 3.58C8.95 2.41 10.83 2.41 12 3.58L9.89 5.74L11.3 7.14L10.59 7.85L12.38 9.63L14.2 7.75C14.06 7.42 14 7 14 6.63C14 4.66 15.56 3.11 17.5 3.11C18.09 3.11 18.61 3.25 19.08 3.53L16.41 6.2L17.91 7.7L20.58 5.03C20.86 5.5 21 6 21 6.63C21 8.55 19.45 10.1 17.5 10.1Z" /></svg>
          </div>
          <h3 className="font-semibold text-gray-800">Builder</h3>
          <p className="text-sm text-gray-500">Define multi-step workflow pipelines in seconds.</p>
        </Link>

        <Link to="/run" className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-2 hover:shadow-lg hover:border-blue-200 hover:-translate-y-1 transition-all duration-200 cursor-pointer no-underline">
          <div className="flex justify-center">
            <svg width="32" height="32" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M3.04995 2.74995C3.04995 2.44619 2.80371 2.19995 2.49995 2.19995C2.19619 2.19995 1.94995 2.44619 1.94995 2.74995V12.25C1.94995 12.5537 2.19619 12.8 2.49995 12.8C2.80371 12.8 3.04995 12.5537 3.04995 12.25V2.74995ZM5.73333 2.30776C5.57835 2.22596 5.39185 2.23127 5.24177 2.32176C5.0917 2.41225 4.99995 2.57471 4.99995 2.74995V12.25C4.99995 12.4252 5.0917 12.5877 5.24177 12.6781C5.39185 12.7686 5.57835 12.7739 5.73333 12.6921L14.7333 7.94214C14.8973 7.85559 15 7.68539 15 7.49995C15 7.31452 14.8973 7.14431 14.7333 7.05776L5.73333 2.30776ZM5.99995 11.4207V3.5792L13.4287 7.49995L5.99995 11.4207Z"
                fill="black"
              />
            </svg>
          </div>
          <h3 className="font-semibold text-gray-800">Run</h3>
          <p className="text-sm text-gray-500">Execute workflows and see each step's output.</p>
        </Link>

        <Link to="/status" className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 space-y-2 hover:shadow-lg hover:border-blue-200 hover:-translate-y-1 transition-all duration-200 cursor-pointer no-underline">
          <div className="flex justify-center">
            <svg stroke="black" fill="black" height="32" width="32" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M16.5 11L13 7.5L14.4 6.1L16.5 8.2L20.7 4L22.1 5.4L16.5 11M11 7H2V9H11V7M21 13.4L19.6 12L17 14.6L14.4 12L13 13.4L15.6 16L13 18.6L14.4 20L17 17.4L19.6 20L21 18.6L18.4 16L21 13.4M11 15H2V17H11V15Z" /></svg>
          </div>
          <h3 className="font-semibold text-gray-800">Status</h3>
          <p className="text-sm text-gray-500">Monitor backend, database & LLM health.</p>
        </Link>
      </div>
    </section>
  );
}
