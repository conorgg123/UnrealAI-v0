import React, { useState } from 'react';
import { 
  ExternalLink, 
  Download, 
  Play, 
  Settings, 
  CheckCircle, 
  AlertCircle, 
  Clock,
  Github,
  Zap,
  Bot
} from 'lucide-react';
import { integratedAITools } from '../data/aiTools';
import { AITool } from '../types';

export const IntegratedToolsPanel: React.FC = () => {
  const [selectedTool, setSelectedTool] = useState<AITool>(integratedAITools[0]);
  const [toolStatuses, setToolStatuses] = useState<Record<string, string>>(
    integratedAITools.reduce((acc, tool) => ({ ...acc, [tool.id]: tool.status }), {})
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'available': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'running': return <Zap className="w-4 h-4 text-blue-400 animate-pulse" />;
      case 'installing': return <Clock className="w-4 h-4 text-yellow-400" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-red-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'text-green-400';
      case 'running': return 'text-blue-400';
      case 'installing': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const handleToolAction = (toolId: string, action: string) => {
    setToolStatuses(prev => ({ ...prev, [toolId]: 'running' }));
    
    // Simulate tool execution
    setTimeout(() => {
      setToolStatuses(prev => ({ ...prev, [toolId]: 'available' }));
    }, 3000);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900/60 to-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 shadow-2xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 flex items-center justify-center shadow-lg">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white">AI Tools Suite</h3>
          </div>
          <p className="text-slate-400">Advanced AI-powered development automation</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-full text-sm font-medium border border-emerald-500/30">
            {integratedAITools.filter(t => toolStatuses[t.id] === 'available').length} Active
          </div>
          <div className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium border border-blue-500/30">
            {integratedAITools.length} Total
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Tools List */}
        <div className="lg:col-span-1">
          <div className="space-y-3">
            {integratedAITools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => setSelectedTool(tool)}
                className={`w-full p-4 rounded-xl text-left transition-all duration-300 hover:bg-slate-700/40 group border ${
                  selectedTool.id === tool.id 
                    ? 'bg-slate-700/60 border-violet-500/40 shadow-lg shadow-violet-500/10' 
                    : 'bg-slate-800/30 border-slate-700/30 hover:border-slate-600/50'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-white group-hover:text-violet-300 transition-colors">
                    {tool.name}
                  </h4>
                  {getStatusIcon(toolStatuses[tool.id])}
                </div>
                <p className="text-xs text-slate-400 mb-3">{tool.category}</p>
                <div className={`text-xs font-medium px-2 py-1 rounded-full ${
                  toolStatuses[tool.id] === 'available' ? 'bg-emerald-500/20 text-emerald-400' :
                  toolStatuses[tool.id] === 'running' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-slate-500/20 text-slate-400'
                }`}>
                  {toolStatuses[tool.id].toUpperCase()}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Tool Details */}
        <div className="lg:col-span-2">
          <div className="bg-gradient-to-br from-slate-900/70 to-slate-800/50 rounded-2xl p-8 border border-slate-600/50 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-2xl font-bold text-white mb-2">{selectedTool.name}</h4>
                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-full text-sm font-medium">
                    {selectedTool.category}
                  </span>
                  {selectedTool.version && (
                    <span className="px-3 py-1 bg-violet-500/20 text-violet-400 rounded-full text-sm font-medium border border-violet-500/30">
                      v{selectedTool.version}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {selectedTool.githubUrl && (
                  <a
                    href={selectedTool.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 hover:bg-slate-700/50 rounded-xl transition-colors text-slate-400 hover:text-white border border-slate-700/50"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                )}
                <button
                  onClick={() => handleToolAction(selectedTool.id, 'configure')}
                  className="p-3 hover:bg-slate-700/50 rounded-xl transition-colors text-slate-400 hover:text-white border border-slate-700/50"
                >
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>

            <p className="text-slate-300 mb-8 leading-relaxed text-lg">{selectedTool.description}</p>

            <div className="mb-8">
              <h5 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
                <Zap className="w-5 h-5 text-violet-400" />
                <span>Capabilities</span>
              </h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedTool.capabilities.map((capability, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-slate-800/40 rounded-xl border border-slate-700/30 hover:bg-slate-800/60 transition-colors">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-400 to-blue-400 flex-shrink-0" />
                    <span className="text-sm text-slate-300 font-medium">{capability}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => handleToolAction(selectedTool.id, 'run')}
                disabled={toolStatuses[selectedTool.id] === 'running'}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-violet-500 to-blue-500 text-white rounded-xl hover:from-violet-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-violet-500/25 font-medium"
              >
                <Play className="w-5 h-5" />
                <span>{toolStatuses[selectedTool.id] === 'running' ? 'Running...' : 'Run Tool'}</span>
              </button>
              
              <button
                onClick={() => handleToolAction(selectedTool.id, 'test')}
                className="flex items-center space-x-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-300 border border-slate-600 font-medium"
              >
                <Zap className="w-5 h-5" />
                <span>Test</span>
              </button>
            </div>

            {toolStatuses[selectedTool.id] === 'running' && (
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-900/30 to-violet-900/20 border border-blue-500/30 rounded-xl">
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-blue-400 animate-pulse" />
                  <span className="text-blue-400 font-medium">
                    {selectedTool.name} is processing your request...
                  </span>
                </div>
                <div className="mt-3 w-full bg-slate-800/50 rounded-full h-2">
                  <div className="bg-gradient-to-r from-blue-400 to-violet-400 h-2 rounded-full animate-pulse" style={{ width: '60%' }} />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};