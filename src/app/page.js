'use client';

import { useState } from 'react';

export default function Dashboard() {
  const [systemStatus, setSystemStatus] = useState('System Healthy');
  const [logs, setLogs] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const simulateCrash = async () => {
    setIsLoading(true);
    setSystemStatus('System Crashed');
    
    try {
      const response = await fetch('/api/simulate-crash', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          timestamp: new Date().toISOString(),
          service: 'web-server'
        })
      });
      
      const data = await response.json();
      setLogs(prev => [...prev, ...data.logs]);
    } catch (error) {
      setLogs(prev => [...prev, `Error: ${error.message}`]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Self-Healing DevOps Dashboard
          </h1>
          <p className="text-xl text-gray-300">Autonomous System Monitoring & Recovery</p>
        </div>
        
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {/* Status Panel */}
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-600/30 shadow-2xl hover:shadow-purple-500/10 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-blue-400 animate-pulse"></div>
              <h2 className="text-3xl font-bold text-gray-100">System Status</h2>
            </div>
            
            <div className={`relative text-2xl font-bold p-6 rounded-xl border-2 transition-all duration-500 ${
              systemStatus === 'System Healthy' 
                ? 'bg-gradient-to-r from-green-900/30 to-emerald-900/30 text-green-300 border-green-500/50 shadow-lg shadow-green-500/20' 
                : 'bg-gradient-to-r from-red-900/30 to-rose-900/30 text-red-300 border-red-500/50 shadow-lg shadow-red-500/20 animate-pulse'
            }`}>
              <div className="flex items-center justify-center gap-3">
                <div className={`w-4 h-4 rounded-full ${
                  systemStatus === 'System Healthy' ? 'bg-green-400' : 'bg-red-400'
                } animate-pulse`}></div>
                {systemStatus}
              </div>
            </div>
            
            <button
              onClick={simulateCrash}
              disabled={isLoading}
              className="group w-full mt-8 bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 disabled:from-red-800 disabled:to-red-900 text-white font-bold py-5 px-8 rounded-xl text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-red-500/30 disabled:scale-100 disabled:shadow-none relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
              <span className="relative z-10">
                {isLoading ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    SIMULATING...
                  </div>
                ) : (
                  '🚨 SIMULATE SYSTEM CRASH'
                )}
              </span>
            </button>
          </div>

          {/* Logs Panel */}
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-600/30 shadow-2xl hover:shadow-blue-500/10 transition-all duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></div>
              <h2 className="text-3xl font-bold text-gray-100">Live System Logs</h2>
            </div>
            
            <div className="bg-black/80 rounded-xl p-6 h-80 overflow-y-auto font-mono text-sm border border-gray-700/50 shadow-inner">
              {logs.length === 0 ? (
                <div className="flex items-center justify-center h-full text-gray-400 text-lg">
                  <div className="text-center">
                    <div className="w-12 h-12 border-2 border-gray-600 border-t-gray-400 rounded-full animate-spin mx-auto mb-4"></div>
                    Waiting for system events...
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  {logs.map((log, index) => (
                    <div 
                      key={index} 
                      className="animate-fadeIn opacity-0 text-green-400 hover:text-green-300 transition-colors duration-200 p-2 rounded hover:bg-green-900/10"
                      style={{ animationDelay: `${index * 100}ms`, animationFillMode: 'forwards' }}
                    >
                      <span className="text-gray-500 mr-2">▶</span>
                      {log}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}