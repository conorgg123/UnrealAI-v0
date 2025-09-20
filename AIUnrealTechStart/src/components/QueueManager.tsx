import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  Square, 
  SkipForward, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Plus,
  Trash2,
  Settings,
  BarChart3,
  Zap,
  Cpu,
  Activity
} from 'lucide-react';

interface QueueItem {
  id: string;
  name: string;
  tool: string;
  status: 'pending' | 'running' | 'completed' | 'error' | 'paused';
  progress: number;
  estimatedTime: string;
  priority: 'high' | 'medium' | 'low';
  parameters: Record<string, any>;
  startTime?: Date;
  endTime?: Date;
}

const sampleQueue: QueueItem[] = [
  {
    id: 'rig-1',
    name: 'Character Rigging - Hero',
    tool: 'UniRig',
    status: 'running',
    progress: 65,
    estimatedTime: '2m 30s',
    priority: 'high',
    parameters: { characterType: 'humanoid', complexity: 'high' },
    startTime: new Date(Date.now() - 90000)
  },
  {
    id: 'anim-1',
    name: 'Walk Animation - Hero',
    tool: 'AnimationGPT',
    status: 'pending',
    progress: 0,
    estimatedTime: '1m 45s',
    priority: 'high',
    parameters: { animationType: 'walk', duration: 2 }
  },
  {
    id: 'mesh-1',
    name: 'Environment Models Batch',
    tool: 'Trellis Projector',
    status: 'pending',
    progress: 0,
    estimatedTime: '5m 20s',
    priority: 'medium',
    parameters: { count: 15, style: 'realistic' }
  },
  {
    id: 'blend-1',
    name: 'Asset Optimization',
    tool: 'Blender Integration',
    status: 'completed',
    progress: 100,
    estimatedTime: '3m 10s',
    priority: 'low',
    parameters: { optimization: 'performance' },
    startTime: new Date(Date.now() - 300000),
    endTime: new Date(Date.now() - 110000)
  }
];

export const QueueManager: React.FC = () => {
  const [queue, setQueue] = useState<QueueItem[]>(sampleQueue);
  const [isProcessing, setIsProcessing] = useState(true);
  const [parallelLimit, setParallelLimit] = useState(3);

  useEffect(() => {
    if (!isProcessing) return;

    const interval = setInterval(() => {
      setQueue(prev => prev.map(item => {
        if (item.status === 'running' && item.progress < 100) {
          const newProgress = Math.min(100, item.progress + Math.random() * 5);
          if (newProgress >= 100) {
            return { ...item, progress: 100, status: 'completed', endTime: new Date() };
          }
          return { ...item, progress: newProgress };
        }
        return item;
      }));
    }, 1000);

    return () => clearInterval(interval);
  }, [isProcessing]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <Play className="w-4 h-4 text-blue-400" />;
      case 'completed': return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'paused': return <Pause className="w-4 h-4 text-amber-400" />;
      default: return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'text-blue-400 bg-blue-500/20';
      case 'completed': return 'text-emerald-400 bg-emerald-500/20';
      case 'error': return 'text-red-400 bg-red-500/20';
      case 'paused': return 'text-amber-400 bg-amber-500/20';
      default: return 'text-slate-400 bg-slate-500/20';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400 bg-red-500/20';
      case 'medium': return 'text-amber-400 bg-amber-500/20';
      case 'low': return 'text-emerald-400 bg-emerald-500/20';
      default: return 'text-slate-400 bg-slate-500/20';
    }
  };

  const toggleProcessing = () => {
    setIsProcessing(!isProcessing);
  };

  const removeItem = (id: string) => {
    setQueue(prev => prev.filter(item => item.id !== id));
  };

  const moveToTop = (id: string) => {
    setQueue(prev => {
      const item = prev.find(i => i.id === id);
      if (!item) return prev;
      const others = prev.filter(i => i.id !== id);
      return [item, ...others];
    });
  };

  const runningCount = queue.filter(item => item.status === 'running').length;
  const completedCount = queue.filter(item => item.status === 'completed').length;
  const totalEstimatedTime = queue
    .filter(item => item.status === 'pending' || item.status === 'running')
    .reduce((total, item) => {
      const minutes = parseInt(item.estimatedTime.split('m')[0]) || 0;
      const seconds = parseInt(item.estimatedTime.split('m')[1]?.split('s')[0]) || 0;
      return total + minutes * 60 + seconds;
    }, 0);

  return (
    <div className="bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/50 rounded-2xl p-6 shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 flex items-center justify-center">
            <BarChart3 className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Queue Manager</h3>
            <p className="text-xs text-slate-400">Batch & Parallel Processing</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <span>Parallel Limit:</span>
            <select 
              value={parallelLimit}
              onChange={(e) => setParallelLimit(Number(e.target.value))}
              className="bg-slate-800 text-white text-sm rounded px-2 py-1 border border-slate-600"
            >
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
              <option value={4}>4</option>
            </select>
          </div>
          
          <button
            onClick={toggleProcessing}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-300 ${
              isProcessing 
                ? 'bg-red-500 hover:bg-red-600 text-white' 
                : 'bg-emerald-500 hover:bg-emerald-600 text-white'
            }`}
          >
            {isProcessing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isProcessing ? 'Pause' : 'Start'}</span>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-600/50">
          <div className="text-2xl font-bold text-blue-400">{runningCount}</div>
          <div className="text-xs text-slate-400 font-medium">Running</div>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-600/50">
          <div className="text-2xl font-bold text-slate-400">{queue.filter(i => i.status === 'pending').length}</div>
          <div className="text-xs text-slate-400 font-medium">Pending</div>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-600/50">
          <div className="text-2xl font-bold text-emerald-400">{completedCount}</div>
          <div className="text-xs text-slate-400 font-medium">Completed</div>
        </div>
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-600/50">
          <div className="text-2xl font-bold text-amber-400">{Math.floor(totalEstimatedTime / 60)}m</div>
          <div className="text-xs text-slate-400 font-medium">Est. Time</div>
        </div>
      </div>

      {/* Queue Items */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {queue.map((item) => (
          <div key={item.id} className="flex items-center space-x-4 p-4 bg-slate-800/30 rounded-xl border border-slate-700/30 hover:bg-slate-800/50 transition-all duration-300">
            <div className="flex-shrink-0">
              {getStatusIcon(item.status)}
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-white truncate">{item.name}</h4>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(item.priority)}`}>
                    {item.priority}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                    {item.status}
                  </span>
                </div>
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-slate-400">{item.tool}</span>
                <span className="text-sm text-slate-400">{item.estimatedTime}</span>
              </div>
              
              {item.status === 'running' || item.status === 'completed' ? (
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      item.status === 'completed' ? 'bg-emerald-400' : 'bg-blue-400'
                    }`}
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              ) : (
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div className="h-2 rounded-full bg-slate-600" style={{ width: '0%' }} />
                </div>
              )}
              
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-slate-500">
                  {item.progress}% complete
                </span>
                {item.startTime && (
                  <span className="text-xs text-slate-500">
                    Started: {item.startTime.toLocaleTimeString()}
                  </span>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              {item.status === 'pending' && (
                <button
                  onClick={() => moveToTop(item.id)}
                  className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
                  title="Move to top"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              )}
              
              <button
                onClick={() => removeItem(item.id)}
                className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-red-400"
                title="Remove from queue"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* System Resources */}
      <div className="mt-6 p-4 bg-slate-800/50 rounded-xl border border-slate-600/50">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-semibold text-white">System Resources</h4>
          <div className="flex items-center space-x-2 text-sm text-slate-400">
            <Activity className="w-4 h-4" />
            <span>Real-time monitoring</span>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400">CPU</span>
              <span className="text-sm font-medium text-blue-400">67%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-blue-400 h-2 rounded-full" style={{ width: '67%' }} />
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400">Memory</span>
              <span className="text-sm font-medium text-emerald-400">4.2GB</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-emerald-400 h-2 rounded-full" style={{ width: '26%' }} />
            </div>
          </div>
          
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-400">GPU</span>
              <span className="text-sm font-medium text-violet-400">89%</span>
            </div>
            <div className="w-full bg-slate-700 rounded-full h-2">
              <div className="bg-violet-400 h-2 rounded-full" style={{ width: '89%' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};