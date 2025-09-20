import React, { useState, useEffect } from 'react';
import { 
  Gamepad2, 
  Cpu, 
  Boxes, 
  Zap, 
  Volume2, 
  Code, 
  Palette, 
  Brain, 
  Atom, 
  TestTube, 
  Sparkles, 
  Package,
  ChevronRight,
  Play,
  Settings,
  BarChart3,
  Bot,
  MessageSquare,
  Wrench,
  Users,
  Search,
  Bell,
  HelpCircle,
  Maximize2,
  Grid3X3,
  Eye,
  Layers,
  Activity,
  Workflow,
  Database,
  Cloud,
  Shield,
  Lightbulb,
  Clock,
  User,
  Filter,
  TrendingUp,
  Calendar,
  Sliders,
  Server
} from 'lucide-react';
import { MicroservicesPanel } from './components/MicroservicesPanel';
import { LocalLLMPanel } from './components/LocalLLMPanel';
import { CollaborationHub } from './components/CollaborationHub';
import { AIPromptAgent } from './components/AIPromptAgent';
import { IntegratedToolsPanel } from './components/IntegratedToolsPanel';
import { GameViewport } from './components/GameViewport';
import { FileExplorer } from './components/FileExplorer';
import { TeamSync } from './components/TeamSync';
import { WorkflowVisualization } from './components/WorkflowVisualization';
import { PersonalizationPanel } from './components/PersonalizationPanel';
import { ProjectAnalytics } from './components/ProjectAnalytics';
import { QueueManager } from './components/QueueManager';

interface AspectData {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  description: string;
  aiTools: string[];
  status: 'active' | 'pending' | 'completed';
  progress: number;
  priority: 'high' | 'medium' | 'low';
  estimatedTime: string;
  dependencies: string[];
}

const aspects: AspectData[] = [
  {
    id: 'game-design',
    title: 'Game Design',
    icon: Gamepad2,
    description: 'Conceptualize game mechanics, narrative structure, and player experience through iterative design processes and AI-assisted prototyping.',
    aiTools: ['Design Pattern AI', 'Narrative Generator', 'Mechanics Optimizer', 'Player Behavior Predictor'],
    status: 'active',
    progress: 75,
    priority: 'high',
    estimatedTime: '2-3 weeks',
    dependencies: []
  },
  {
    id: 'engine-architecture',
    title: 'Engine Architecture',
    icon: Cpu,
    description: 'Establish robust, scalable engine foundation with modular components, performance optimization, and cross-platform compatibility.',
    aiTools: ['Architecture Optimizer', 'Performance Profiler AI', 'Code Generator', 'Dependency Analyzer'],
    status: 'completed',
    progress: 100,
    priority: 'high',
    estimatedTime: '4-6 weeks',
    dependencies: []
  },
  {
    id: 'asset-models',
    title: 'Asset Creation: Models',
    icon: Boxes,
    description: 'Generate high-quality 3D assets with automated topology optimization, UV mapping, and LOD generation for optimal performance.',
    aiTools: ['UniRig Integration', 'Trellis Projector', 'Mesh Optimizer', 'Texture Synthesizer'],
    status: 'active',
    progress: 60,
    priority: 'high',
    estimatedTime: '3-4 weeks',
    dependencies: ['engine-architecture']
  },
  {
    id: 'asset-animations',
    title: 'Asset Creation: Animations',
    icon: Zap,
    description: 'Create fluid, realistic character animations with AI-driven motion capture, procedural generation, and seamless blending systems.',
    aiTools: ['AnimationGPT', 'Motion Retargeting AI', 'Blend Tree Generator', 'Physics Simulator'],
    status: 'pending',
    progress: 30,
    priority: 'medium',
    estimatedTime: '2-3 weeks',
    dependencies: ['asset-models']
  },
  {
    id: 'asset-audio',
    title: 'Asset Creation: Audio',
    icon: Volume2,
    description: 'Synthesize immersive soundscapes with spatial audio, dynamic music systems, and AI-generated sound effects.',
    aiTools: ['Audio Synthesizer AI', 'Spatial Audio Engine', 'Music Generator', 'Sound Effect Library'],
    status: 'pending',
    progress: 20,
    priority: 'medium',
    estimatedTime: '2-3 weeks',
    dependencies: ['game-design']
  },
  {
    id: 'scripting-logic',
    title: 'Scripting & Game Logic',
    icon: Code,
    description: 'Implement core gameplay systems with intelligent state management, event-driven architecture, and automated testing.',
    aiTools: ['Logic Builder AI', 'State Machine Generator', 'Code Optimizer', 'Bug Predictor'],
    status: 'active',
    progress: 85,
    priority: 'high',
    estimatedTime: '3-5 weeks',
    dependencies: ['engine-architecture']
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    icon: Palette,
    description: 'Design intuitive, accessible interfaces with responsive layouts, micro-interactions, and user experience optimization.',
    aiTools: ['UI Generator AI', 'UX Analyzer', 'Accessibility Checker', 'A/B Test Optimizer'],
    status: 'active',
    progress: 40,
    priority: 'medium',
    estimatedTime: '2-4 weeks',
    dependencies: ['game-design']
  },
  {
    id: 'ai-behavior',
    title: 'AI/Behavior Systems',
    icon: Brain,
    description: 'Develop sophisticated AI behaviors with machine learning, decision trees, and adaptive difficulty systems.',
    aiTools: ['Behavior Tree AI', 'ML Training Pipeline', 'Decision Engine', 'Difficulty Balancer'],
    status: 'pending',
    progress: 15,
    priority: 'medium',
    estimatedTime: '4-6 weeks',
    dependencies: ['scripting-logic']
  },
  {
    id: 'physics-simulation',
    title: 'Physics & Simulation',
    icon: Atom,
    description: 'Implement realistic physics systems with collision detection, fluid dynamics, and particle effects.',
    aiTools: ['Physics Optimizer', 'Collision Predictor', 'Particle Generator', 'Performance Tuner'],
    status: 'pending',
    progress: 10,
    priority: 'low',
    estimatedTime: '3-4 weeks',
    dependencies: ['engine-architecture']
  },
  {
    id: 'integration-testing',
    title: 'Integration & Testing',
    icon: TestTube,
    description: 'Comprehensive testing suite with automated QA, performance benchmarking, and continuous integration.',
    aiTools: ['Test Generator AI', 'Performance Monitor', 'Bug Detector', 'Quality Assurance Bot'],
    status: 'pending',
    progress: 5,
    priority: 'high',
    estimatedTime: '2-3 weeks',
    dependencies: ['scripting-logic', 'ui-ux']
  },
  {
    id: 'polishing-optimization',
    title: 'Polish & Optimization',
    icon: Sparkles,
    description: 'Final optimization pass with performance profiling, visual enhancement, and user experience refinement.',
    aiTools: ['Performance Profiler', 'Visual Enhancer AI', 'Memory Optimizer', 'Frame Rate Stabilizer'],
    status: 'pending',
    progress: 0,
    priority: 'medium',
    estimatedTime: '2-4 weeks',
    dependencies: ['integration-testing']
  },
  {
    id: 'packaging-deployment',
    title: 'Build & Deployment',
    icon: Package,
    description: 'Automated build pipeline with multi-platform deployment, asset optimization, and distribution management.',
    aiTools: ['Build Optimizer', 'Asset Bundler AI', 'Deployment Manager', 'Distribution Analytics'],
    status: 'pending',
    progress: 0,
    priority: 'low',
    estimatedTime: '1-2 weeks',
    dependencies: ['polishing-optimization']
  }
];

function App() {
  const [selectedAspect, setSelectedAspect] = useState<AspectData>(aspects[0]);
  const [isAgentActive, setIsAgentActive] = useState(false);
  const [showPromptAgent, setShowPromptAgent] = useState(false);
  const [showToolsPanel, setShowToolsPanel] = useState(false);
  const [isGamePlaying, setIsGamePlaying] = useState(false);
  const [showFileExplorer, setShowFileExplorer] = useState(true);
  const [showTeamSync, setShowTeamSync] = useState(true);
  const [viewMode, setViewMode] = useState<'overview' | 'detailed'>('overview');
  const [showPersonalization, setShowPersonalization] = useState(false);
  const [showWorkflowViz, setShowWorkflowViz] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showQueueManager, setShowQueueManager] = useState(false);
  const [showMicroservices, setShowMicroservices] = useState(false);
  const [showLocalLLM, setShowLocalLLM] = useState(false);
  const [showCollaboration, setShowCollaboration] = useState(false);
  const [wsMessages, setWsMessages] = useState<string[]>([]);

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8000/ws');
    ws.onopen = () => console.log('Connected to backend WebSocket');
    ws.onmessage = (event) => {
      setWsMessages(prev => [...prev, event.data]);
      // Update UI based on message, e.g., tool status
      if (event.data.includes('completed')) {
        // Trigger UI update, e.g., progress bar
        console.log('Workflow completed:', event.data);
      }
    };
    ws.onclose = () => console.log('Disconnected from backend');
    ws.onerror = (error) => console.error('WebSocket error:', error);

    return () => ws.close();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-emerald-400';
      case 'active': return 'text-blue-400';
      case 'pending': return 'text-slate-500';
      default: return 'text-slate-500';
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-emerald-500/10 border-emerald-500/20';
      case 'active': return 'bg-blue-500/10 border-blue-500/20';
      case 'pending': return 'bg-slate-500/10 border-slate-500/20';
      default: return 'bg-slate-500/10 border-slate-500/20';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'from-emerald-500 to-emerald-400';
    if (progress >= 50) return 'from-blue-500 to-blue-400';
    if (progress >= 20) return 'from-amber-500 to-amber-400';
    return 'from-slate-500 to-slate-400';
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-400 bg-red-500/10';
      case 'medium': return 'text-amber-400 bg-amber-500/10';
      case 'low': return 'text-green-400 bg-green-500/10';
      default: return 'text-slate-400 bg-slate-500/10';
    }
  };

  const handlePlayToggle = () => {
    setIsGamePlaying(!isGamePlaying);
    setIsAgentActive(isGamePlaying ? false : true);
  };

  const handleGameStop = () => {
    setIsGamePlaying(false);
    setIsAgentActive(false);
  };

  const handleGameReset = () => {
    setIsGamePlaying(false);
    setIsAgentActive(false);
  };

  const completedAspects = aspects.filter(a => a.status === 'completed').length;
  const activeAspects = aspects.filter(a => a.status === 'active').length;
  const totalProgress = Math.round(aspects.reduce((sum, a) => sum + a.progress, 0) / aspects.length);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Enhanced Header */}
      <div className="border-b border-slate-800/50 backdrop-blur-xl bg-slate-900/80 sticky top-0 z-40">
        <div className="flex items-center justify-between px-8 py-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-violet-500 via-purple-500 to-blue-500 flex items-center justify-center shadow-lg">
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-900 animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">
                AI Game Engine Pro
              </h1>
              <p className="text-sm text-slate-400 font-medium">Advanced Intelligent Development Platform</p>
            </div>
          </div>

          {/* Status Indicators */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 px-3 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
                <Activity className="w-4 h-4 text-emerald-400" />
                <span className="text-sm font-medium text-slate-300">{totalProgress}% Complete</span>
              </div>
              <div className="flex items-center space-x-2 px-3 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
                <Workflow className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-slate-300">{activeAspects} Active</span>
              </div>
              <div className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                isAgentActive 
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 animate-pulse' 
                  : 'bg-slate-800/50 text-slate-400 border border-slate-700/50'
              }`}>
                <div className="flex items-center space-x-2">
                  <div className={`w-2 h-2 rounded-full ${isAgentActive ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                  <span>{isAgentActive ? 'AI Active' : 'AI Standby'}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center space-x-3">
              <button className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors text-slate-400 hover:text-white">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors text-slate-400 hover:text-white relative">
                <Bell className="w-5 h-5" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border border-slate-900" />
              </button>
              <button className="p-2 hover:bg-slate-800/50 rounded-lg transition-colors text-slate-400 hover:text-white">
                <HelpCircle className="w-5 h-5" />
              </button>
              
              <div className="w-px h-6 bg-slate-700" />
              
              <button 
                onClick={() => setShowPromptAgent(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-violet-500 to-purple-500 hover:from-violet-600 hover:to-purple-600 text-white rounded-xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-violet-500/25"
              >
                <MessageSquare className="w-4 h-4" />
                <span className="font-medium">AI Assistant</span>
              </button>
              
              <button 
                onClick={() => setShowToolsPanel(!showToolsPanel)}
                className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-all duration-300 border border-slate-700 hover:border-slate-600"
              >
                <Wrench className="w-4 h-4" />
                <span className="font-medium">Tools</span>
              </button>
              
              <button 
                onClick={() => setShowPersonalization(true)}
                className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-all duration-300 border border-slate-700 hover:border-slate-600"
              >
                <Sliders className="w-4 h-4" />
                <span className="font-medium">Customize</span>
              </button>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-slate-800">
          <div 
            className="h-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-1000 shadow-lg"
            style={{ width: `${totalProgress}%` }}
          />
        </div>
      </div>

      <div className="flex h-[calc(100vh-89px)] overflow-hidden">
        {/* Enhanced Sidebar */}
        <div className="w-96 border-r border-slate-800/50 bg-slate-900/30 backdrop-blur-sm overflow-y-auto">
          <div className="p-6">
            {/* View Toggle */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Development Pipeline</h2>
              <div className="flex items-center space-x-1 bg-slate-800/50 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('overview')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                    viewMode === 'overview' ? 'bg-violet-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setViewMode('detailed')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                    viewMode === 'detailed' ? 'bg-violet-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Detailed
                </button>
              </div>
            </div>

            {/* Project Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20 rounded-xl p-3">
                <div className="text-2xl font-bold text-emerald-400">{completedAspects}</div>
                <div className="text-xs text-emerald-300/80 font-medium">Completed</div>
              </div>
              <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20 rounded-xl p-3">
                <div className="text-2xl font-bold text-blue-400">{activeAspects}</div>
                <div className="text-xs text-blue-300/80 font-medium">In Progress</div>
              </div>
              <div className="bg-gradient-to-br from-amber-500/10 to-amber-600/5 border border-amber-500/20 rounded-xl p-3">
                <div className="text-2xl font-bold text-amber-400">{aspects.length - completedAspects - activeAspects}</div>
                <div className="text-xs text-amber-300/80 font-medium">Pending</div>
              </div>
            </div>

            {/* Aspects List */}
            <div className="space-y-3">
              {aspects.map((aspect) => {
                const IconComponent = aspect.icon;
                return (
                  <button
                    key={aspect.id}
                    onClick={() => setSelectedAspect(aspect)}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-300 hover:bg-slate-800/40 hover:translate-x-1 group border ${
                      selectedAspect.id === aspect.id 
                        ? 'bg-slate-800/60 border-violet-500/30 shadow-lg shadow-violet-500/10' 
                        : 'bg-slate-800/20 border-slate-700/30 hover:border-slate-600/50'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg ${getStatusBg(aspect.status)} group-hover:scale-110 transition-transform`}>
                          <IconComponent className={`w-5 h-5 ${getStatusColor(aspect.status)}`} />
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-white group-hover:text-violet-300 transition-colors text-sm">
                            {aspect.title}
                          </div>
                          <div className="flex items-center space-x-2 mt-1">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(aspect.priority)}`}>
                              {aspect.priority}
                            </span>
                            <span className="text-xs text-slate-400">{aspect.estimatedTime}</span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${
                        selectedAspect.id === aspect.id ? 'rotate-90 text-violet-400' : ''
                      }`} />
                    </div>
                    
                    {viewMode === 'detailed' && (
                      <div className="space-y-2">
                        <p className="text-xs text-slate-400 leading-relaxed">{aspect.description}</p>
                        {aspect.dependencies.length > 0 && (
                          <div className="flex items-center space-x-1">
                            <span className="text-xs text-slate-500">Depends on:</span>
                            <div className="flex space-x-1">
                              {aspect.dependencies.map((dep, idx) => (
                                <span key={idx} className="text-xs text-amber-400">
                                  {aspects.find(a => a.id === dep)?.title}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex-1">
                        <div className="w-full h-2 bg-slate-700/50 rounded-full overflow-hidden">
                          <div 
                            className={`h-full bg-gradient-to-r ${getProgressColor(aspect.progress)} transition-all duration-1000 shadow-sm`}
                            style={{ width: `${aspect.progress}%` }}
                          />
                        </div>
                      </div>
                      <span className="ml-3 text-xs font-medium text-slate-300">{aspect.progress}%</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Primary Content Area */}
          <div className="flex-1 overflow-y-auto">
            <div className="p-8">
              <div className="max-w-7xl mx-auto space-y-8">
                {/* Game Viewport */}
                <div className="mb-8">
                  <GameViewport 
                    isPlaying={isGamePlaying}
                    onPlayToggle={handlePlayToggle}
                    onStop={handleGameStop}
                    onReset={handleGameReset}
                  />
                </div>

                {/* Integrated Tools Panel */}
                {showToolsPanel && (
                  <div className="mb-8">
                    <IntegratedToolsPanel />
                  </div>
                )}

                {/* Enhanced Workflow Visualization */}
                {showWorkflowViz && (
                  <div className="mb-8">
                    <WorkflowVisualization />
                  </div>
                )}

                {/* Project Analytics */}
                {showAnalytics && (
                  <div className="mb-8">
                    <ProjectAnalytics />
                  </div>
                )}

                {/* Queue Manager */}
                {showQueueManager && (
                  <div className="mb-8">
                    <QueueManager />
                  </div>
                )}

                {/* Microservices Panel */}
                {showMicroservices && (
                  <div className="mb-8">
                    <MicroservicesPanel />
                  </div>
                )}

                {/* Local LLM Panel */}
                {showLocalLLM && (
                  <div className="mb-8">
                    <LocalLLMPanel />
                  </div>
                )}

                {/* Collaboration Hub */}
                {showCollaboration && (
                  <div className="mb-8">
                    <CollaborationHub />
                  </div>
                )}

                {/* Enhanced Aspect Details */}
                <div className="space-y-6">
                  {/* Header Section */}
                  <div className="bg-gradient-to-r from-slate-900/50 to-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-6">
                        <div className={`p-4 rounded-2xl bg-gradient-to-br ${
                          selectedAspect.status === 'completed' ? 'from-emerald-500/20 to-emerald-600/10 border border-emerald-500/30' :
                          selectedAspect.status === 'active' ? 'from-blue-500/20 to-violet-600/10 border border-blue-500/30' :
                          'from-slate-500/20 to-slate-600/10 border border-slate-500/30'
                        }`}>
                          <selectedAspect.icon className={`w-10 h-10 ${getStatusColor(selectedAspect.status)}`} />
                        </div>
                        <div>
                          <h2 className="text-3xl font-bold text-white mb-2">{selectedAspect.title}</h2>
                          <div className="flex items-center space-x-6">
                            <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusBg(selectedAspect.status)}`}>
                              <div className={`w-2 h-2 rounded-full ${
                                selectedAspect.status === 'completed' ? 'bg-emerald-400' :
                                selectedAspect.status === 'active' ? 'bg-blue-400' : 'bg-slate-400'
                              }`} />
                              <span className={getStatusColor(selectedAspect.status)}>
                                {selectedAspect.status.toUpperCase()}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2 text-slate-400">
                              <BarChart3 className="w-4 h-4" />
                              <span className="text-sm font-medium">{selectedAspect.progress}% Complete</span>
                            </div>
                            <div className="flex items-center space-x-2 text-slate-400">
                              <Clock className="w-4 h-4" />
                              <span className="text-sm font-medium">{selectedAspect.estimatedTime}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3">
                        <button className="p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-xl transition-colors border border-slate-700/50">
                          <Maximize2 className="w-5 h-5 text-slate-400" />
                        </button>
                        <button className="p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-xl transition-colors border border-slate-700/50">
                          <Settings className="w-5 h-5 text-slate-400" />
                        </button>
                      </div>
                    </div>
                    
                    {/* Enhanced Progress Bar */}
                    <div className="relative">
                      <div className="w-full h-3 bg-slate-800/50 rounded-full overflow-hidden border border-slate-700/30">
                        <div 
                          className={`h-full bg-gradient-to-r ${getProgressColor(selectedAspect.progress)} shadow-lg transition-all duration-1000`}
                          style={{ width: `${selectedAspect.progress}%` }}
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent rounded-full" />
                    </div>
                  </div>

                  {/* Content Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Description Card */}
                    <div className="bg-gradient-to-br from-slate-900/60 to-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:bg-slate-800/50 transition-all duration-300">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500/20 to-violet-500/20 flex items-center justify-center border border-blue-500/30">
                          <Lightbulb className="w-5 h-5 text-blue-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-white">Overview & Best Practices</h3>
                      </div>
                      <p className="text-slate-300 leading-relaxed">{selectedAspect.description}</p>
                      
                      {selectedAspect.dependencies.length > 0 && (
                        <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <Database className="w-4 h-4 text-amber-400" />
                            <span className="text-sm font-medium text-amber-400">Dependencies</span>
                          </div>
                          <div className="space-y-1">
                            {selectedAspect.dependencies.map((dep, idx) => (
                              <div key={idx} className="text-sm text-amber-300/80">
                                • {aspects.find(a => a.id === dep)?.title}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* AI Tools Section */}
                    <div className="bg-gradient-to-br from-violet-900/20 to-blue-900/20 backdrop-blur-sm border border-violet-500/20 rounded-2xl p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-violet-500 to-blue-500 flex items-center justify-center shadow-lg">
                          <Bot className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-lg font-semibold text-white">AI Tools & Automation</h3>
                      </div>
                      <div className="grid gap-3">
                        {selectedAspect.aiTools.map((tool, index) => (
                          <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-slate-800/30 hover:bg-slate-800/50 transition-all duration-300 group cursor-pointer border border-slate-700/30 hover:border-violet-500/30">
                            <div className="flex items-center space-x-3">
                              <div className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-400 to-blue-400 group-hover:scale-125 transition-transform" />
                              <span className="text-slate-200 group-hover:text-white transition-colors font-medium">{tool}</span>
                            </div>
                            <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <div className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="text-xs text-emerald-400 font-medium">READY</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Right Sidebar */}
          <div className="w-96 border-l border-slate-800/50 bg-slate-900/30 backdrop-blur-sm overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Quick Actions */}
              <div className="bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/50 rounded-xl p-4">
                <h4 className="font-semibold text-white mb-3 flex items-center space-x-2">
                  <Zap className="w-4 h-4 text-violet-400" />
                  <span>Quick Actions</span>
                </h4>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <button 
                    onClick={() => setShowFileExplorer(!showFileExplorer)}
                    className={`p-3 rounded-lg transition-all text-sm font-medium ${
                      showFileExplorer 
                        ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30' 
                        : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50'
                    }`}
                  >
                    <Package className="w-4 h-4 mx-auto mb-1" />
                    Files
                  </button>
                  <button 
                    onClick={() => setShowTeamSync(!showTeamSync)}
                    className={`p-3 rounded-lg transition-all text-sm font-medium ${
                      showTeamSync 
                        ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30' 
                        : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50'
                    }`}
                  >
                    <Users className="w-4 h-4 mx-auto mb-1" />
                    Team
                  </button>
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => setShowWorkflowViz(!showWorkflowViz)}
                    className={`p-3 rounded-lg transition-all text-sm font-medium ${
                      showWorkflowViz 
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                        : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50'
                    }`}
                  >
                    <Calendar className="w-4 h-4 mx-auto mb-1" />
                    Workflow
                  </button>
                  <button 
                    onClick={() => setShowAnalytics(!showAnalytics)}
                    className={`p-3 rounded-lg transition-all text-sm font-medium ${
                      showAnalytics 
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                        : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50'
                    }`}
                  >
                    <TrendingUp className="w-4 h-4 mx-auto mb-1" />
                    Analytics
                  </button>
                </div>
                
                <div className="mt-2">
                  <button 
                    onClick={() => setShowQueueManager(!showQueueManager)}
                    className={`w-full p-3 rounded-lg transition-all text-sm font-medium ${
                      showQueueManager 
                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' 
                        : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50'
                    }`}
                  >
                    <BarChart3 className="w-4 h-4 mx-auto mb-1" />
                    Queue Manager
                  </button>
                </div>
                
                {/* Advanced Features */}
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <button 
                    onClick={() => setShowMicroservices(!showMicroservices)}
                    className={`p-3 rounded-lg transition-all text-sm font-medium ${
                      showMicroservices 
                        ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
                        : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50'
                    }`}
                  >
                    <Server className="w-4 h-4 mx-auto mb-1" />
                    Services
                  </button>
                  <button 
                    onClick={() => setShowLocalLLM(!showLocalLLM)}
                    className={`p-3 rounded-lg transition-all text-sm font-medium ${
                      showLocalLLM 
                        ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' 
                        : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50'
                    }`}
                  >
                    <Brain className="w-4 h-4 mx-auto mb-1" />
                    Local AI
                  </button>
                </div>
                
                <div className="mt-2">
                  <button 
                    onClick={() => setShowCollaboration(!showCollaboration)}
                    className={`w-full p-3 rounded-lg transition-all text-sm font-medium ${
                      showCollaboration 
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                        : 'bg-slate-800/50 text-slate-400 border border-slate-700/50 hover:bg-slate-700/50'
                    }`}
                  >
                    <Users className="w-4 h-4 mx-auto mb-1" />
                    Collaboration
                  </button>
                </div>
              </div>

              {/* File Explorer */}
              {showFileExplorer && (
                <div>
                  <FileExplorer />
                </div>
              )}

              {/* Team Sync */}
              {showTeamSync && (
                <div>
                  <TeamSync />
                </div>
              )}

              {/* Enhanced Agent Status */}
              {(isAgentActive || isGamePlaying) && (
                <div className="bg-gradient-to-br from-emerald-900/20 to-blue-900/20 border border-emerald-500/20 rounded-xl p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="relative">
                      <div className="w-4 h-4 rounded-full bg-emerald-400 animate-pulse" />
                      <div className="absolute inset-0 w-4 h-4 rounded-full bg-emerald-400 animate-ping opacity-75" />
                    </div>
                    <span className="text-emerald-400 font-semibold">
                      {isGamePlaying ? 'Game Engine Active' : 'AI Agent Processing'}
                    </span>
                  </div>
                  <div className="text-sm text-slate-300 mb-3">
                    {isGamePlaying 
                      ? 'Real-time game simulation with AI assistance enabled'
                      : `Analyzing and optimizing ${selectedAspect.title.toLowerCase()} workflows...`
                    }
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-slate-400">
                    <Activity className="w-3 h-3" />
                    <span>Performance: Optimal</span>
                    <div className="w-px h-3 bg-slate-600" />
                    <Cloud className="w-3 h-3" />
                    <span>Cloud Sync: Active</span>
                  </div>
                </div>
              )}

              {/* System Status */}
              <div className="bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/50 rounded-xl p-4">
                <h4 className="font-semibold text-white mb-3 flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-blue-400" />
                  <span>System Status</span>
                </h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Engine Status</span>
                    <span className="text-emerald-400 font-medium">Operational</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">AI Services</span>
                    <span className="text-emerald-400 font-medium">4/4 Online</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Memory Usage</span>
                    <span className="text-amber-400 font-medium">2.1GB / 8GB</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Build Status</span>
                    <span className="text-emerald-400 font-medium">Success</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Prompt Agent Modal */}
      <AIPromptAgent 
        isVisible={showPromptAgent} 
        onClose={() => setShowPromptAgent(false)} 
      />
      
      {/* Personalization Panel */}
      <PersonalizationPanel 
        isVisible={showPersonalization} 
        onClose={() => setShowPersonalization(false)} 
      />
    </div>
  );
}

export default App;