import { useState, useEffect } from 'react'
import { Activity, ShieldAlert, Cpu, Server, Radio, RefreshCw } from 'lucide-react'
import { checkHealth } from './api'

function App() {
  const [status, setStatus] = useState<string>('Connecting...')
  const [lastUpdated, setLastUpdated] = useState<string>(new Date().toLocaleTimeString())

  useEffect(() => {
    // Ping the backend on load to see if it's alive
    checkHealth().then((data) => {
      // If we get data (even an empty object), the server is reachable
      setStatus(data ? 'Online' : 'Offline')
    })
  }, [])

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30">
      
      {/* --- HEADER --- */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600/10 rounded-lg border border-blue-500/20">
              <Radio className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight text-white">Flow Signal</h1>
              <p className="text-xs text-slate-500 font-mono">V1.0 • THEMATIC INTELLIGENCE</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-xs text-slate-500 font-mono hidden sm:block">
              LAST UPDATE: {lastUpdated}
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-medium border flex items-center gap-2 ${
              status === 'Online' 
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                : 'bg-red-500/10 border-red-500/20 text-red-400'
            }`}>
              <div className={`w-1.5 h-1.5 rounded-full ${status === 'Online' ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`} />
              {status.toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="Active Signals" value="12" icon={<Activity className="text-blue-400" />} trend="+2 today" />
          <StatCard label="Defense Tech" value="5" icon={<ShieldAlert className="text-orange-400" />} />
          <StatCard label="Semiconductors" value="3" icon={<Cpu className="text-cyan-400" />} />
          <StatCard label="AI / Compute" value="4" icon={<Server className="text-purple-400" />} />
        </div>

        {/* Data Feed Section */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <h2 className="font-semibold text-slate-200">Live Filing Feed</h2>
            <button className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
          
          {/* Empty State Placeholder */}
          <div className="h-96 flex flex-col items-center justify-center text-slate-500 gap-4">
            <Server className="w-12 h-12 opacity-20" />
            <p>Waiting for live data stream...</p>
            <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">
              Refresh Connection
            </button>
          </div>
        </div>

      </main>
    </div>
  )
}

// Reusable Card Component
const StatCard = ({ label, value, icon, trend }: { label: string, value: string, icon: any, trend?: string }) => (
  <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-xl hover:border-slate-700 transition-colors group">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-slate-950 rounded-lg border border-slate-800 group-hover:border-slate-700 transition-colors">
        {icon}
      </div>
      {trend && <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded">{trend}</span>}
    </div>
    <div className="text-2xl font-bold text-white mb-1">{value}</div>
    <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">{label}</div>
  </div>
)

export default App