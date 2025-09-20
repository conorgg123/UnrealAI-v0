import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Clock, 
  Zap, 
  Target, 
  Users,
  Calendar,
  Award,
  AlertCircle,
  CheckCircle,
  Activity,
  Cpu,
  Database,
  RefreshCw
} from 'lucide-react';

interface MetricCard {
  id: string;
  title: string;
  value: string;
  change: number;
  icon: React.ComponentType<any>;
  color: string;
  description: string;
}

const metrics: MetricCard[] = [
  {
    id: 'time-saved',
    title: 'Time Saved by AI',
    value: '127.5h',
    change: 23,
    icon: Clock,
    color: 'emerald',
    description: 'Rigging reduced from 4h to 15min average'
  },
  {
    id: 'asset-reuse',
    title: 'Asset Reuse Rate',
    value: '68%',
    change: 12,
    icon: Target,
    color: 'blue',
    description: 'Models reused across multiple scenes'
  },
  {
    id: 'productivity',
    title: 'Team Productivity',
    value: '2.4x',
    change: 18,
    icon: TrendingUp,
    color: 'violet',
    description: 'Compared to traditional workflows'
  },
  {
    id: 'automation',
    title: 'Automation Coverage',
    value: '85%',
    change: 8,
    icon: Zap,
    color: 'amber',
    description: 'Tasks automated with AI assistance'
  }
];

const projectInsights = [
  {
    type: 'success',
    title: 'Animation Pipeline Optimized',
    description: 'AnimationGPT reduced character animation time by 75%',
    impact: 'High',
    date: '2 hours ago'
  },
  {
    type: 'warning',
    title: 'Resource Bottleneck Detected',
    description: 'GPU utilization at 95% during batch processing',
    impact: 'Medium',
    date: '4 hours ago'
  },
  {
    type: 'info',
    title: 'New Asset Library Created',
    description: 'Trellis generated 50+ environment models',
    impact: 'Low',
    date: '1 day ago'
  }
];

export const ProjectAnalytics: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  const [selectedMetric, setSelectedMetric] = useState<string>('time-saved');

  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'warning': return <AlertCircle className="w-5 h-5 text-amber-400" />;
      case 'info': return <Activity className="w-5 h-5 text-blue-400" />;
      default: return <Activity className="w-5 h-5 text-slate-400" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'High': return 'text-red-400 bg-red-500/20';
      case 'Medium': return 'text-amber-400 bg-amber-500/20';
      case 'Low': return 'text-emerald-400 bg-emerald-500/20';
      default: return 'text-slate-400 bg-slate-500/20';
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/50 rounded-2xl p-8 shadow-xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">Project Analytics</h3>
            <p className="text-slate-400">Performance insights and optimization recommendations</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <select 
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="bg-slate-800 text-white text-sm rounded-lg px-4 py-2 border border-slate-600 focus:border-violet-500 focus:outline-none transition-colors"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          
          <button className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors text-slate-400 hover:text-white">
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {metrics.map((metric) => {
          const IconComponent = metric.icon;
          return (
            <button
              key={metric.id}
              onClick={() => setSelectedMetric(metric.id)}
              className={`p-6 rounded-2xl border transition-all duration-300 text-left hover:scale-105 ${
                selectedMetric === metric.id
                  ? `bg-${metric.color}-500/10 border-${metric.color}-500/30 shadow-lg shadow-${metric.color}-500/10`
                  : 'bg-slate-800/50 border-slate-700/50 hover:bg-slate-800/70 hover:border-slate-600/50'
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r from-${metric.color}-500 to-${metric.color}-600 flex items-center justify-center shadow-lg`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <div className={`flex items-center space-x-1 text-sm font-medium ${
                  metric.change > 0 ? 'text-emerald-400' : 'text-red-400'
                }`}>
                  <TrendingUp className="w-4 h-4" />
                  <span>{metric.change > 0 ? '+' : ''}{metric.change}%</span>
                </div>
              </div>
              <div className="text-3xl font-bold text-white mb-2">{metric.value}</div>
              <div className="text-sm font-semibold text-slate-300 mb-2">{metric.title}</div>
              <div className="text-xs text-slate-400 leading-relaxed">{metric.description}</div>
            </button>
          );
        })}
      </div>

      {/* Detailed Chart Area */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Performance Chart */}
        <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-600/50">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-lg font-semibold text-white">Performance Trends</h4>
            <div className="flex items-center space-x-2 text-sm text-slate-400">
              <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
              <span>AI Efficiency</span>
              <div className="w-3 h-3 rounded-full bg-blue-400 ml-4"></div>
              <span>Manual Tasks</span>
            </div>
          </div>
          
          {/* Simplified Chart Visualization */}
          <div className="h-48 bg-slate-900/50 rounded-xl p-4 border border-slate-700/50">
            <div className="h-full flex items-end justify-between space-x-2">
              {[65, 72, 68, 85, 92, 88, 95].map((height, index) => (
                <div key={index} className="flex-1 flex flex-col items-center space-y-2">
                  <div className="w-full bg-slate-700 rounded-t-lg relative overflow-hidden" style={{ height: `${height}%` }}>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-lg" style={{ height: '70%' }}></div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg" style={{ height: '30%' }}></div>
                  </div>
                  <span className="text-xs text-slate-400">W{index + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Resource Utilization */}
        <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-600/50">
          <div className="flex items-center justify-between mb-6">
            <h4 className="text-lg font-semibold text-white">Resource Utilization</h4>
            <span className="text-sm text-slate-400">Real-time</span>
          </div>
          
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Cpu className="w-4 h-4 text-blue-400" />
                  <span className="text-sm font-medium text-slate-300">CPU Usage</span>
                </div>
                <span className="text-sm font-medium text-blue-400">67%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div className="bg-gradient-to-r from-blue-500 to-blue-400 h-3 rounded-full transition-all duration-1000" style={{ width: '67%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Database className="w-4 h-4 text-emerald-400" />
                  <span className="text-sm font-medium text-slate-300">Memory</span>
                </div>
                <span className="text-sm font-medium text-emerald-400">4.2GB / 16GB</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div className="bg-gradient-to-r from-emerald-500 to-emerald-400 h-3 rounded-full transition-all duration-1000" style={{ width: '26%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-violet-400" />
                  <span className="text-sm font-medium text-slate-300">GPU</span>
                </div>
                <span className="text-sm font-medium text-violet-400">89%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-3">
                <div className="bg-gradient-to-r from-violet-500 to-violet-400 h-3 rounded-full transition-all duration-1000" style={{ width: '89%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Project Insights */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h4 className="text-lg font-semibold text-white">AI-Generated Insights</h4>
          <span className="text-sm text-slate-400 bg-slate-800/50 px-3 py-1 rounded-full">
            {projectInsights.length} insights
          </span>
        </div>
        
        <div className="space-y-4">
          {projectInsights.map((insight, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 bg-slate-800/30 rounded-xl border border-slate-700/30 hover:bg-slate-800/50 transition-all duration-300">
              <div className="flex-shrink-0 mt-1">
                {getInsightIcon(insight.type)}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-semibold text-white">{insight.title}</h5>
                  <div className="flex items-center space-x-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(insight.impact)}`}>
                      {insight.impact}
                    </span>
                    <span className="text-xs text-slate-400">{insight.date}</span>
                  </div>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{insight.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};