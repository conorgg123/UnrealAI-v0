import React, { useState, useEffect } from 'react';
import { 
  Server, 
  Activity, 
  CheckCircle, 
  AlertCircle, 
  Clock, 
  Zap,
  Database,
  Cloud,
  Cpu,
  MemoryStick,
  Network,
  RefreshCw,
  Settings,
  Play,
  Pause,
  Square,
  TrendingUp,
  AlertTriangle,
  Container,
  GitBranch,
  Shield,
  Monitor,
  HardDrive
} from 'lucide-react';

interface MicroserviceStatus {
  id: string;
  name: string;
  status: 'running' | 'stopped' | 'error' | 'starting' | 'stopping';
  version: string;
  uptime: string;
  cpu: number;
  memory: number;
  requests: number;
  errors: number;
  lastDeployment: string;
  healthCheck: 'healthy' | 'warning' | 'critical';
  dependencies: string[];
  port: number;
  replicas: number;
  containerized: boolean;
  scalingPolicy: 'manual' | 'auto';
  loadBalancer: boolean;
}

const microservices: MicroserviceStatus[] = [
  {
    id: 'unirig-service',
    name: 'UniRig Automation Service',
    status: 'running',
    version: '2.1.0',
    uptime: '5d 12h 30m',
    cpu: 45,
    memory: 68,
    requests: 1247,
    errors: 3,
    lastDeployment: '2024-01-15 14:30',
    healthCheck: 'healthy',
    dependencies: ['blender-service', 'asset-storage'],
    port: 8001,
    replicas: 3,
    containerized: true,
    scalingPolicy: 'auto',
    loadBalancer: true
  },
  {
    id: 'animationgpt-service',
    name: 'AnimationGPT Service',
    status: 'running',
    version: '1.8.2',
    uptime: '3d 8h 15m',
    cpu: 72,
    memory: 85,
    requests: 892,
    errors: 1,
    lastDeployment: '2024-01-18 09:45',
    healthCheck: 'warning',
    dependencies: ['llm-orchestrator', 'motion-capture-db'],
    port: 8002,
    replicas: 2,
    containerized: true,
    scalingPolicy: 'manual',
    loadBalancer: true
  },
  {
    id: 'trellis-service',
    name: 'Trellis Mesh Processing',
    status: 'running',
    version: '3.0.1',
    uptime: '7d 2h 45m',
    cpu: 38,
    memory: 52,
    requests: 2156,
    errors: 0,
    lastDeployment: '2024-01-12 16:20',
    healthCheck: 'healthy',
    dependencies: ['gpu-cluster', 'mesh-storage'],
    port: 8003,
    replicas: 4,
    containerized: true,
    scalingPolicy: 'auto',
    loadBalancer: true
  },
  {
    id: 'ue-integration-service',
    name: 'Unreal Engine Integration',
    status: 'running',
    version: '4.2.0',
    uptime: '2d 18h 22m',
    cpu: 25,
    memory: 41,
    requests: 567,
    errors: 2,
    lastDeployment: '2024-01-19 11:15',
    healthCheck: 'healthy',
    dependencies: ['unreal-remote-control', 'asset-pipeline'],
    port: 8004,
    replicas: 2,
    containerized: true,
    scalingPolicy: 'manual',
    loadBalancer: false
  },
  {
    id: 'llm-orchestrator',
    name: 'Local LLM Orchestrator',
    status: 'running',
    version: '1.5.3',
    uptime: '4d 6h 12m',
    cpu: 89,
    memory: 92,
    requests: 3421,
    errors: 8,
    lastDeployment: '2024-01-17 13:30',
    healthCheck: 'warning',
    dependencies: ['gpu-acceleration', 'model-cache'],
    port: 8005,
    replicas: 1,
    containerized: true,
    scalingPolicy: 'manual',
    loadBalancer: false
  },
  {
    id: 'task-queue-service',
    name: 'Task Queue & Scheduler',
    status: 'error',
    version: '2.3.1',
    uptime: '0m',
    cpu: 0,
    memory: 0,
    requests: 0,
    errors: 15,
    lastDeployment: '2024-01-20 08:45',
    healthCheck: 'critical',
    dependencies: ['redis-cluster', 'rabbitmq'],
    port: 8006,
    replicas: 0,
    containerized: true,
    scalingPolicy: 'auto',
    loadBalancer: true
  },
  {
    id: 'caching-service',
    name: 'Intelligent Caching Layer',
    status: 'running',
    version: '1.2.4',
    uptime: '6d 14h 8m',
    cpu: 15,
    memory: 35,
    requests: 5432,
    errors: 2,
    lastDeployment: '2024-01-14 10:20',
    healthCheck: 'healthy',
    dependencies: ['redis-cluster', 'asset-storage'],
    port: 8007,
    replicas: 3,
    containerized: true,
    scalingPolicy: 'auto',
    loadBalancer: true
  },
  {
    id: 'event-bus-service',
    name: 'Event-Driven Automation',
    status: 'running',
    version: '2.0.1',
    uptime: '8d 3h 45m',
    cpu: 22,
    memory: 28,
    requests: 8765,
    errors: 5,
    lastDeployment: '2024-01-10 16:45',
    healthCheck: 'healthy',
    dependencies: ['rabbitmq', 'websocket-gateway'],
    port: 8008,
    replicas: 2,
    containerized: true,
    scalingPolicy: 'auto',
    loadBalancer: true
  }
];

export const MicroservicesPanel: React.FC = () => {
  const [services, setServices] = useState<MicroserviceStatus[]>(microservices);
  const [selectedService, setSelectedService] = useState<MicroserviceStatus>(microservices[0]);
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      setServices(prev => prev.map(service => ({
        ...service,
        cpu: Math.max(0, Math.min(100, service.cpu + (Math.random() - 0.5) * 10)),
        memory: Math.max(0, Math.min(100, service.memory + (Math.random() - 0.5) * 5)),
        requests: service.status === 'running' ? service.requests + Math.floor(Math.random() * 10) : service.requests
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running': return <CheckCircle className="w-5 h-5 text-emerald-400" />;
      case 'error': return <AlertCircle className="w-5 h-5 text-red-400" />;
      case 'starting': return <Clock className="w-5 h-5 text-blue-400 animate-spin" />;
      case 'stopping': return <Clock className="w-5 h-5 text-amber-400" />;
      default: return <Square className="w-5 h-5 text-slate-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'error': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'starting': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'stopping': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  const getHealthColor = (health: string) => {
    switch (health) {
      case 'healthy': return 'text-emerald-400';
      case 'warning': return 'text-amber-400';
      case 'critical': return 'text-red-400';
      default: return 'text-slate-400';
    }
  };

  const handleServiceAction = (serviceId: string, action: 'start' | 'stop' | 'restart' | 'scale') => {
    setServices(prev => prev.map(service => 
      service.id === serviceId 
        ? { 
            ...service, 
            status: action === 'start' ? 'starting' : action === 'stop' ? 'stopping' : 'starting'
          }
        : service
    ));

    setTimeout(() => {
      setServices(prev => prev.map(service => 
        service.id === serviceId 
          ? { 
              ...service, 
              status: action === 'stop' ? 'stopped' : 'running',
              uptime: action === 'stop' ? '0m' : '0m'
            }
          : service
      ));
    }, 2000);
  };

  const runningServices = services.filter(s => s.status === 'running').length;
  const errorServices = services.filter(s => s.status === 'error').length;
  const totalRequests = services.reduce((sum, s) => sum + s.requests, 0);
  const totalErrors = services.reduce((sum, s) => sum + s.errors, 0);
  const containerizedServices = services.filter(s => s.containerized).length;
  const autoScalingServices = services.filter(s => s.scalingPolicy === 'auto').length;

  return (
    <div className="bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/50 rounded-2xl overflow-hidden shadow-xl">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between p-6 border-b border-slate-700/50 bg-slate-900/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 flex items-center justify-center shadow-lg">
            <Server className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Microservices Architecture</h3>
            <p className="text-sm text-slate-400">Distributed AI Pipeline Services</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 bg-slate-800/50 rounded-lg p-1">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                viewMode === 'grid' ? 'bg-violet-500 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                viewMode === 'list' ? 'bg-violet-500 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              List
            </button>
          </div>
          
          <button
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              autoRefresh 
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                : 'bg-slate-700 text-slate-300 border border-slate-600'
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${autoRefresh ? 'animate-spin' : ''}`} />
            <span>Auto Refresh</span>
          </button>
          
          <button className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors text-slate-400 hover:text-white">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Enhanced Service Overview Stats */}
      <div className="p-6 border-b border-slate-700/50 bg-slate-800/30">
        <div className="grid grid-cols-6 gap-4">
          <div className="text-center p-4 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <div className="text-2xl font-bold text-emerald-400">{runningServices}</div>
            <div className="text-sm text-slate-400 font-medium">Running</div>
          </div>
          <div className="text-center p-4 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <div className="text-2xl font-bold text-red-400">{errorServices}</div>
            <div className="text-sm text-slate-400 font-medium">Errors</div>
          </div>
          <div className="text-center p-4 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <div className="text-2xl font-bold text-blue-400">{totalRequests.toLocaleString()}</div>
            <div className="text-sm text-slate-400 font-medium">Requests</div>
          </div>
          <div className="text-center p-4 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <div className="text-2xl font-bold text-amber-400">{totalErrors}</div>
            <div className="text-sm text-slate-400 font-medium">Total Errors</div>
          </div>
          <div className="text-center p-4 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <div className="text-2xl font-bold text-violet-400">{containerizedServices}</div>
            <div className="text-sm text-slate-400 font-medium">Containerized</div>
          </div>
          <div className="text-center p-4 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <div className="text-2xl font-bold text-cyan-400">{autoScalingServices}</div>
            <div className="text-sm text-slate-400 font-medium">Auto-Scaling</div>
          </div>
        </div>
      </div>

      <div className="flex h-96">
        {/* Enhanced Services List */}
        <div className="w-1/2 p-6 border-r border-slate-700/50 overflow-y-auto">
          <div className={viewMode === 'grid' ? 'grid grid-cols-1 gap-3' : 'space-y-3'}>
            {services.map(service => (
              <button
                key={service.id}
                onClick={() => setSelectedService(service)}
                className={`w-full p-4 rounded-xl text-left transition-all duration-300 hover:bg-slate-800/50 border ${
                  selectedService.id === service.id 
                    ? 'bg-slate-800/60 border-violet-500/30 shadow-lg' 
                    : 'bg-slate-800/20 border-slate-700/30'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(service.status)}
                    <div>
                      <div className="font-semibold text-white text-sm">{service.name}</div>
                      <div className="text-xs text-slate-400 flex items-center space-x-2">
                        <span>v{service.version}</span>
                        {service.containerized && <Container className="w-3 h-3 text-blue-400" />}
                        {service.loadBalancer && <Network className="w-3 h-3 text-emerald-400" />}
                      </div>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(service.status)}`}>
                    {service.status.toUpperCase()}
                  </span>
                </div>
                
                <div className="grid grid-cols-3 gap-2 text-xs mb-2">
                  <div className="flex items-center space-x-1">
                    <Cpu className="w-3 h-3 text-blue-400" />
                    <span className="text-slate-400">CPU: {service.cpu}%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MemoryStick className="w-3 h-3 text-emerald-400" />
                    <span className="text-slate-400">RAM: {service.memory}%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Activity className="w-3 h-3 text-violet-400" />
                    <span className="text-slate-400">×{service.replicas}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      service.scalingPolicy === 'auto' 
                        ? 'bg-emerald-500/20 text-emerald-400' 
                        : 'bg-slate-500/20 text-slate-400'
                    }`}>
                      {service.scalingPolicy === 'auto' ? 'Auto-Scale' : 'Manual'}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">:{service.port}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Enhanced Service Details */}
        <div className="w-1/2 p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-lg font-semibold text-white">{selectedService.name}</h4>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleServiceAction(selectedService.id, 'restart')}
                  className="p-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleServiceAction(selectedService.id, 'scale')}
                  className="p-2 bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 rounded-lg transition-colors"
                >
                  <TrendingUp className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleServiceAction(selectedService.id, selectedService.status === 'running' ? 'stop' : 'start')}
                  className={`p-2 rounded-lg transition-colors ${
                    selectedService.status === 'running' 
                      ? 'bg-red-500/20 hover:bg-red-500/30 text-red-400' 
                      : 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400'
                  }`}
                >
                  {selectedService.status === 'running' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Enhanced Service Info Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                <div className="text-sm text-slate-400 mb-1">Status</div>
                <div className={`font-semibold ${getStatusColor(selectedService.status).split(' ')[0]}`}>
                  {selectedService.status.toUpperCase()}
                </div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                <div className="text-sm text-slate-400 mb-1">Health</div>
                <div className={`font-semibold ${getHealthColor(selectedService.healthCheck)}`}>
                  {selectedService.healthCheck.toUpperCase()}
                </div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                <div className="text-sm text-slate-400 mb-1">Uptime</div>
                <div className="font-semibold text-white">{selectedService.uptime}</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                <div className="text-sm text-slate-400 mb-1">Replicas</div>
                <div className="font-semibold text-violet-400">{selectedService.replicas}</div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700/50">
              <h5 className="font-semibold text-white mb-3">Performance Metrics</h5>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">CPU Usage</span>
                    <span className="text-blue-400">{selectedService.cpu}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-blue-400 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${selectedService.cpu}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-slate-400">Memory Usage</span>
                    <span className="text-emerald-400">{selectedService.memory}%</span>
                  </div>
                  <div className="w-full bg-slate-700 rounded-full h-2">
                    <div 
                      className="bg-emerald-400 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${selectedService.memory}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                <div className="text-sm text-slate-400 mb-1">Requests</div>
                <div className="text-xl font-bold text-white">{selectedService.requests.toLocaleString()}</div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                <div className="text-sm text-slate-400 mb-1">Errors</div>
                <div className="text-xl font-bold text-red-400">{selectedService.errors}</div>
              </div>
            </div>

            {/* Architecture Features */}
            <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
              <div className="text-sm text-slate-400 mb-2">Architecture Features</div>
              <div className="flex flex-wrap gap-2">
                {selectedService.containerized && (
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded text-xs border border-blue-500/30 flex items-center space-x-1">
                    <Container className="w-3 h-3" />
                    <span>Containerized</span>
                  </span>
                )}
                {selectedService.loadBalancer && (
                  <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded text-xs border border-emerald-500/30 flex items-center space-x-1">
                    <Network className="w-3 h-3" />
                    <span>Load Balanced</span>
                  </span>
                )}
                <span className={`px-2 py-1 rounded text-xs border flex items-center space-x-1 ${
                  selectedService.scalingPolicy === 'auto' 
                    ? 'bg-violet-500/20 text-violet-400 border-violet-500/30' 
                    : 'bg-slate-500/20 text-slate-400 border-slate-500/30'
                }`}>
                  <TrendingUp className="w-3 h-3" />
                  <span>{selectedService.scalingPolicy === 'auto' ? 'Auto-Scaling' : 'Manual Scaling'}</span>
                </span>
              </div>
            </div>

            {/* Dependencies */}
            <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
              <div className="text-sm text-slate-400 mb-2">Dependencies</div>
              <div className="flex flex-wrap gap-2">
                {selectedService.dependencies.map(dep => (
                  <span key={dep} className="px-2 py-1 bg-amber-500/20 text-amber-400 rounded text-xs border border-amber-500/30">
                    {dep}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};