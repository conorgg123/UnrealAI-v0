import React, { useState, useEffect } from 'react';
import { 
  Brain, 
  Zap, 
  Activity, 
  Settings, 
  Play, 
  Pause, 
  Square,
  Download,
  Cpu,
  MemoryStick,
  HardDrive,
  Thermometer,
  MessageSquare,
  Code,
  Image,
  FileText,
  Sparkles,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Layers,
  GitBranch,
  Database,
  Cloud,
  Shield,
  Monitor,
  Workflow
} from 'lucide-react';

interface LLMModel {
  id: string;
  name: string;
  size: string;
  status: 'loaded' | 'loading' | 'unloaded' | 'error';
  type: 'text' | 'code' | 'multimodal';
  parameters: string;
  quantization: string;
  memoryUsage: number;
  inferenceSpeed: number;
  accuracy: number;
  capabilities: string[];
  gpuAccelerated: boolean;
  offlineCapable: boolean;
  ragEnabled: boolean;
}

const availableModels: LLMModel[] = [
  {
    id: 'llama3-8b',
    name: 'Llama 3 8B Instruct',
    size: '4.7 GB',
    status: 'loaded',
    type: 'text',
    parameters: '8B',
    quantization: 'Q4_K_M',
    memoryUsage: 5200,
    inferenceSpeed: 52,
    accuracy: 89,
    capabilities: ['Text Generation', 'Conversation', 'Prompt Optimization', 'Design Suggestions', 'RAG'],
    gpuAccelerated: true,
    offlineCapable: true,
    ragEnabled: true
  },
  {
    id: 'llama3-70b',
    name: 'Llama 3 70B Instruct',
    size: '39.2 GB',
    status: 'unloaded',
    type: 'text',
    parameters: '70B',
    quantization: 'Q4_K_M',
    memoryUsage: 42000,
    inferenceSpeed: 18,
    accuracy: 95,
    capabilities: ['Advanced Reasoning', 'Complex Problem Solving', 'Code Review', 'Architecture Design'],
    gpuAccelerated: true,
    offlineCapable: true,
    ragEnabled: true
  },
  {
    id: 'codellama-13b',
    name: 'Code Llama 13B Instruct',
    size: '7.2 GB',
    status: 'loaded',
    type: 'code',
    parameters: '13B',
    quantization: 'Q4_K_M',
    memoryUsage: 8100,
    inferenceSpeed: 28,
    accuracy: 92,
    capabilities: ['Code Generation', 'Bug Detection', 'Refactoring', 'Documentation', 'UE Blueprint Generation'],
    gpuAccelerated: true,
    offlineCapable: true,
    ragEnabled: false
  },
  {
    id: 'gemma2-9b',
    name: 'Gemma 2 9B Instruct',
    size: '5.4 GB',
    status: 'loading',
    type: 'text',
    parameters: '9B',
    quantization: 'Q4_K_M',
    memoryUsage: 6200,
    inferenceSpeed: 45,
    accuracy: 87,
    capabilities: ['Fast Inference', 'Multilingual', 'Creative Writing', 'Game Narrative'],
    gpuAccelerated: true,
    offlineCapable: true,
    ragEnabled: true
  },
  {
    id: 'llava-13b',
    name: 'LLaVA 13B Multimodal',
    size: '8.9 GB',
    status: 'unloaded',
    type: 'multimodal',
    parameters: '13B',
    quantization: 'Q4_K_M',
    memoryUsage: 9200,
    inferenceSpeed: 22,
    accuracy: 85,
    capabilities: ['Vision Understanding', 'Image Analysis', 'Asset Critique', 'Visual QA', '3D Model Analysis'],
    gpuAccelerated: true,
    offlineCapable: true,
    ragEnabled: false
  }
];

interface SystemMetrics {
  gpuUsage: number;
  gpuMemory: number;
  cpuUsage: number;
  ramUsage: number;
  temperature: number;
  powerDraw: number;
  vramUsage: number;
  inferenceQueue: number;
}

interface RAGStatus {
  enabled: boolean;
  documentsIndexed: number;
  vectorStoreSize: string;
  lastUpdate: string;
}

export const LocalLLMPanel: React.FC = () => {
  const [models, setModels] = useState<LLMModel[]>(availableModels);
  const [selectedModel, setSelectedModel] = useState<LLMModel>(availableModels[0]);
  const [systemMetrics, setSystemMetrics] = useState<SystemMetrics>({
    gpuUsage: 67,
    gpuMemory: 45,
    cpuUsage: 23,
    ramUsage: 38,
    temperature: 72,
    powerDraw: 285,
    vramUsage: 12800,
    inferenceQueue: 3
  });
  const [ragStatus, setRagStatus] = useState<RAGStatus>({
    enabled: true,
    documentsIndexed: 1247,
    vectorStoreSize: '2.3 GB',
    lastUpdate: '2 hours ago'
  });
  const [isInferencing, setIsInferencing] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [promptHistory, setPromptHistory] = useState<string[]>([
    'Generate a combat animation sequence for a sword attack',
    'Create a character rigging workflow for humanoid models',
    'Optimize mesh topology for game engine performance'
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemMetrics(prev => ({
        gpuUsage: Math.max(0, Math.min(100, prev.gpuUsage + (Math.random() - 0.5) * 10)),
        gpuMemory: Math.max(0, Math.min(100, prev.gpuMemory + (Math.random() - 0.5) * 5)),
        cpuUsage: Math.max(0, Math.min(100, prev.cpuUsage + (Math.random() - 0.5) * 8)),
        ramUsage: Math.max(0, Math.min(100, prev.ramUsage + (Math.random() - 0.5) * 3)),
        temperature: Math.max(40, Math.min(90, prev.temperature + (Math.random() - 0.5) * 4)),
        powerDraw: Math.max(150, Math.min(400, prev.powerDraw + (Math.random() - 0.5) * 20)),
        vramUsage: Math.max(8000, Math.min(24000, prev.vramUsage + (Math.random() - 0.5) * 500)),
        inferenceQueue: Math.max(0, Math.min(10, prev.inferenceQueue + Math.floor((Math.random() - 0.5) * 3)))
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'loaded': return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      case 'loading': return <Activity className="w-4 h-4 text-blue-400 animate-spin" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-red-400" />;
      default: return <Square className="w-4 h-4 text-slate-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'loaded': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'loading': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'error': return 'text-red-400 bg-red-500/10 border-red-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'text': return <MessageSquare className="w-4 h-4" />;
      case 'code': return <Code className="w-4 h-4" />;
      case 'multimodal': return <Image className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  const handleModelAction = (modelId: string, action: 'load' | 'unload') => {
    setModels(prev => prev.map(model => 
      model.id === modelId 
        ? { ...model, status: action === 'load' ? 'loading' : 'unloaded' }
        : model
    ));

    setTimeout(() => {
      setModels(prev => prev.map(model => 
        model.id === modelId 
          ? { ...model, status: action === 'load' ? 'loaded' : 'unloaded' }
          : model
      ));
    }, 3000);
  };

  const handleInference = async () => {
    if (!prompt.trim()) return;
    
    setIsInferencing(true);
    setResponse('');
    
    // Add to history
    if (!promptHistory.includes(prompt)) {
      setPromptHistory(prev => [prompt, ...prev.slice(0, 9)]);
    }
    
    // Simulate streaming response with enhanced content
    const sampleResponses = [
      "Based on your game design requirements, I recommend implementing a modular character system with the following components:\n\n1. **Character Controller**: Use a state machine for movement states\n2. **Animation System**: Blend trees for smooth transitions\n3. **AI Behavior**: Behavior trees for complex decision making\n4. **Combat System**: Event-driven damage calculation\n\nThis approach will provide flexibility for future expansions while maintaining performance.",
      "For optimal mesh topology in game engines, consider these key principles:\n\n1. **Quad-based topology**: Maintain quads for better subdivision and deformation\n2. **Edge flow**: Follow natural muscle and bone structure\n3. **Polygon budget**: Target 5K-15K triangles for main characters\n4. **LOD preparation**: Design with multiple detail levels in mind\n\nUse tools like Blender's Retopology workflow or ZBrush's ZRemesher for efficient results.",
      "Creating efficient combat animations requires careful planning:\n\n1. **Root motion**: Use root motion for realistic movement\n2. **Animation layers**: Separate upper/lower body for flexibility\n3. **Blend spaces**: Create 2D blend spaces for directional attacks\n4. **State machines**: Implement robust state transitions\n5. **Impact frames**: Define clear hit and recovery frames\n\nConsider using AnimationGPT for generating base motions, then refine in your preferred animation software."
    ];
    
    const selectedResponse = sampleResponses[Math.floor(Math.random() * sampleResponses.length)];
    
    let currentResponse = '';
    for (let i = 0; i < selectedResponse.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 15));
      currentResponse += selectedResponse[i];
      setResponse(currentResponse);
    }
    
    setIsInferencing(false);
  };

  const loadedModels = models.filter(m => m.status === 'loaded');
  const totalMemoryUsage = loadedModels.reduce((sum, m) => sum + m.memoryUsage, 0);

  return (
    <div className="bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/50 rounded-2xl overflow-hidden shadow-xl">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between p-6 border-b border-slate-700/50 bg-slate-900/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Local LLM Orchestrator</h3>
            <p className="text-sm text-slate-400">GPU-Accelerated AI Models with RAG</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 px-3 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-sm font-medium text-slate-300">{loadedModels.length} Active</span>
          </div>
          <div className="flex items-center space-x-2 px-3 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
            <Database className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-medium text-slate-300">RAG {ragStatus.enabled ? 'ON' : 'OFF'}</span>
          </div>
          <button className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors text-slate-400 hover:text-white">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Enhanced System Metrics */}
      <div className="p-6 border-b border-slate-700/50 bg-slate-800/30">
        <div className="grid grid-cols-8 gap-4">
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <Cpu className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <div className="text-lg font-bold text-blue-400">{systemMetrics.gpuUsage}%</div>
            <div className="text-xs text-slate-400">GPU Usage</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <MemoryStick className="w-6 h-6 text-emerald-400 mx-auto mb-2" />
            <div className="text-lg font-bold text-emerald-400">{systemMetrics.gpuMemory}%</div>
            <div className="text-xs text-slate-400">GPU Memory</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <HardDrive className="w-6 h-6 text-violet-400 mx-auto mb-2" />
            <div className="text-lg font-bold text-violet-400">{(totalMemoryUsage / 1024).toFixed(1)}GB</div>
            <div className="text-xs text-slate-400">Model RAM</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <Thermometer className="w-6 h-6 text-orange-400 mx-auto mb-2" />
            <div className="text-lg font-bold text-orange-400">{systemMetrics.temperature}°C</div>
            <div className="text-xs text-slate-400">Temperature</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <Zap className="w-6 h-6 text-amber-400 mx-auto mb-2" />
            <div className="text-lg font-bold text-amber-400">{systemMetrics.powerDraw}W</div>
            <div className="text-xs text-slate-400">Power Draw</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <TrendingUp className="w-6 h-6 text-pink-400 mx-auto mb-2" />
            <div className="text-lg font-bold text-pink-400">{selectedModel.inferenceSpeed}</div>
            <div className="text-xs text-slate-400">Tokens/sec</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <Monitor className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
            <div className="text-lg font-bold text-cyan-400">{(systemMetrics.vramUsage / 1024).toFixed(1)}GB</div>
            <div className="text-xs text-slate-400">VRAM Used</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <Workflow className="w-6 h-6 text-indigo-400 mx-auto mb-2" />
            <div className="text-lg font-bold text-indigo-400">{systemMetrics.inferenceQueue}</div>
            <div className="text-xs text-slate-400">Queue</div>
          </div>
        </div>
      </div>

      <div className="flex h-96">
        {/* Enhanced Models List */}
        <div className="w-1/2 p-6 border-r border-slate-700/50 overflow-y-auto">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-white">Available Models</h4>
            <div className="flex items-center space-x-2">
              <button className="p-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors">
                <Download className="w-4 h-4" />
              </button>
              <button className="p-2 bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 rounded-lg transition-colors">
                <Database className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="space-y-3">
            {models.map(model => (
              <button
                key={model.id}
                onClick={() => setSelectedModel(model)}
                className={`w-full p-4 rounded-xl text-left transition-all duration-300 hover:bg-slate-800/50 border ${
                  selectedModel.id === model.id 
                    ? 'bg-slate-800/60 border-purple-500/30 shadow-lg' 
                    : 'bg-slate-800/20 border-slate-700/30'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(model.status)}
                    <div className="flex items-center space-x-2">
                      {getTypeIcon(model.type)}
                      <div>
                        <div className="font-semibold text-white text-sm">{model.name}</div>
                        <div className="text-xs text-slate-400 flex items-center space-x-2">
                          <span>{model.parameters} • {model.size}</span>
                          {model.gpuAccelerated && <Zap className="w-3 h-3 text-amber-400" />}
                          {model.offlineCapable && <Shield className="w-3 h-3 text-emerald-400" />}
                          {model.ragEnabled && <Database className="w-3 h-3 text-violet-400" />}
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(model.status)}`}>
                    {model.status.toUpperCase()}
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                  <div className="text-slate-400">Speed: {model.inferenceSpeed} t/s</div>
                  <div className="text-slate-400">Accuracy: {model.accuracy}%</div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-xs text-slate-500">{model.quantization}</div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleModelAction(model.id, model.status === 'loaded' ? 'unload' : 'load');
                    }}
                    className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                      model.status === 'loaded' 
                        ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30' 
                        : 'bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30'
                    }`}
                  >
                    {model.status === 'loaded' ? 'Unload' : 'Load'}
                  </button>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Enhanced Model Details & Inference */}
        <div className="w-1/2 p-6 flex flex-col">
          <div className="mb-4">
            <h4 className="text-lg font-semibold text-white mb-2">{selectedModel.name}</h4>
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedModel.capabilities.map(capability => (
                <span key={capability} className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded text-xs border border-purple-500/30">
                  {capability}
                </span>
              ))}
            </div>
            
            {/* Enhanced Features */}
            <div className="flex items-center space-x-4 mb-4">
              <div className={`flex items-center space-x-1 px-2 py-1 rounded text-xs ${
                selectedModel.gpuAccelerated ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-500/20 text-slate-400'
              }`}>
                <Zap className="w-3 h-3" />
                <span>GPU Accelerated</span>
              </div>
              <div className={`flex items-center space-x-1 px-2 py-1 rounded text-xs ${
                selectedModel.offlineCapable ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-500/20 text-slate-400'
              }`}>
                <Shield className="w-3 h-3" />
                <span>Offline Capable</span>
              </div>
              {selectedModel.ragEnabled && (
                <div className="flex items-center space-x-1 px-2 py-1 bg-violet-500/20 text-violet-400 rounded text-xs">
                  <Database className="w-3 h-3" />
                  <span>RAG Enabled</span>
                </div>
              )}
            </div>
          </div>

          {/* Enhanced Inference Interface */}
          <div className="flex-1 flex flex-col">
            {/* Prompt History */}
            <div className="mb-3">
              <label className="block text-sm font-medium text-slate-300 mb-2">Recent Prompts</label>
              <div className="flex flex-wrap gap-2">
                {promptHistory.slice(0, 3).map((historyPrompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => setPrompt(historyPrompt)}
                    className="px-2 py-1 bg-slate-700/50 hover:bg-slate-700 text-slate-300 rounded text-xs transition-colors truncate max-w-32"
                  >
                    {historyPrompt.substring(0, 30)}...
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-300 mb-2">Prompt</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enter your prompt for AI assistance..."
                className="w-full h-20 bg-slate-800/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 resize-none"
              />
            </div>

            <button
              onClick={handleInference}
              disabled={isInferencing || !prompt.trim() || selectedModel.status !== 'loaded'}
              className="flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 mb-4"
            >
              {isInferencing ? (
                <>
                  <Activity className="w-4 h-4 animate-spin" />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Generate Response</span>
                </>
              )}
            </button>

            {/* Enhanced Response Area */}
            <div className="flex-1 bg-slate-800/50 border border-slate-600/50 rounded-lg p-3 overflow-y-auto">
              <div className="text-sm text-slate-300 whitespace-pre-wrap">
                {response || (
                  <span className="text-slate-500 italic">
                    AI response will appear here...
                  </span>
                )}
              </div>
            </div>

            {/* RAG Status */}
            {selectedModel.ragEnabled && (
              <div className="mt-3 p-3 bg-violet-500/10 border border-violet-500/20 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Database className="w-4 h-4 text-violet-400" />
                    <span className="text-sm font-medium text-violet-400">RAG System</span>
                  </div>
                  <span className="text-xs text-violet-300">{ragStatus.lastUpdate}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="text-slate-300">Documents: {ragStatus.documentsIndexed.toLocaleString()}</div>
                  <div className="text-slate-300">Vector Store: {ragStatus.vectorStoreSize}</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};