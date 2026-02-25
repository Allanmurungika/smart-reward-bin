function App() {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center">
      <div className="max-w-xl w-full px-6 py-8 rounded-2xl bg-slate-800 shadow-lg shadow-slate-900/60 border border-slate-700">
        <h1 className="text-3xl font-bold tracking-tight mb-2 text-emerald-400">
          Smart Reward Bin
        </h1>
        <p className="text-slate-300 mb-6">
          Monorepo starter for the Smart Reward Bin web application. Connect the
          IoT-enabled bin, track usage, and reward sustainable behaviour.
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h2 className="font-semibold mb-1 text-slate-100">Frontend</h2>
            <p className="text-sm text-slate-400 mb-3">
              React + Vite + Tailwind CSS.
            </p>
            <code className="block text-xs font-mono bg-slate-900/80 rounded px-2 py-1 text-emerald-300">
              npm install &amp;&amp; npm run dev
            </code>
          </div>
          <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-4">
            <h2 className="font-semibold mb-1 text-slate-100">Backend</h2>
            <p className="text-sm text-slate-400 mb-3">
              FastAPI + SQLAlchemy, ready for PostgreSQL.
            </p>
            <code className="block text-xs font-mono bg-slate-900/80 rounded px-2 py-1 text-emerald-300">
              pip install -r server/requirements.txt
            </code>
          </div>
        </div>
        <p className="mt-6 text-xs text-slate-500">
          Start by editing <span className="font-mono">client/src/App.jsx</span>{" "}
          and <span className="font-mono">server/main.py</span>.
        </p>
      </div>
    </div>
  );
}

export default App;

