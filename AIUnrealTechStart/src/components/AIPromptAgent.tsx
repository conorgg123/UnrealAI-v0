import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Play, 
  Square, 
  Settings, 
  Code, 
  Zap,
  CheckCircle,
  AlertCircle,
  Clock
} from 'lucide-react';
import { integratedAITools } from '../data/aiTools';
import { promptTemplates } from '../data/promptTemplates';
import { AIWorkflow, WorkflowStep } from '../types';

interface AIPromptAgentProps {
  isVisible: boolean;
  onClose: () => void;
}

export const AIPromptAgent: React.FC<AIPromptAgentProps> = ({ isVisible, onClose }) => {
  const [prompt, setPrompt] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentWorkflow, setCurrentWorkflow] = useState<AIWorkflow | null>(null);
  const [chatHistory, setChatHistory] = useState<Array<{
    type: 'user' | 'agent';
    content: string;
    timestamp: Date;
    workflow?: AIWorkflow;
  }>>([
    {
      type: 'agent',
      content: 'Hello! I\'m your AI Game Development Agent. I can help you create characters, animations, 3D models, and automate Blender workflows using integrated AI tools like UniRig, AnimationGPT, and Trellis Projector. What would you like to create today?',
      timestamp: new Date()
    }
  ]);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isProcessing) return;

    const userMessage = {
      type: 'user' as const,
      content: prompt,
      timestamp: new Date()
    };

    setChatHistory(prev => [...prev, userMessage]);
    setIsProcessing(true);
    
    // Simulate AI processing and workflow generation
    setTimeout(() => {
      const workflow = generateWorkflowFromPrompt(prompt);
      const agentResponse = {
        type: 'agent' as const,
        content: `I've analyzed your request and created a workflow using our integrated AI tools. This will involve ${workflow.steps.length} steps using ${getUniqueTools(workflow.steps).join(', ')}.`,
        timestamp: new Date(),
        workflow
      };
      
      setChatHistory(prev => [...prev, agentResponse]);
      setCurrentWorkflow(workflow);
      setIsProcessing(false);
      executeWorkflow(workflow);
    }, 2000);

    setPrompt('');
  };

  const generateWorkflowFromPrompt = (userPrompt: string): AIWorkflow => {
    const steps: WorkflowStep[] = [];
    const lowerPrompt = userPrompt.toLowerCase();

    // Analyze prompt and generate appropriate workflow steps
    if (lowerPrompt.includes('character') || lowerPrompt.includes('rig')) {
      steps.push({
        id: 'step-1',
        tool: 'unirig',
        action: 'generate_rig',
        parameters: { characterType: 'humanoid', complexity: 'medium' },
        status: 'pending'
      });
    }

    if (lowerPrompt.includes('animation') || lowerPrompt.includes('animate')) {
      steps.push({
        id: 'step-2',
        tool: 'animationgpt',
        action: 'generate_animation',
        parameters: { type: 'walk_cycle', duration: 2 },
        status: 'pending'
      });
    }

    if (lowerPrompt.includes('model') || lowerPrompt.includes('mesh') || lowerPrompt.includes('3d')) {
      steps.push({
        id: 'step-3',
        tool: 'trellis-projector',
        action: 'generate_mesh',
        parameters: { quality: 'high', style: 'realistic' },
        status: 'pending'
      });
    }

    if (lowerPrompt.includes('blender') || lowerPrompt.includes('render')) {
      steps.push({
        id: 'step-4',
        tool: 'blender-integration',
        action: 'automate_workflow',
        parameters: { task: 'optimization', export: 'fbx' },
        status: 'pending'
      });
    }

    // Default workflow if no specific tools detected
    if (steps.length === 0) {
      steps.push({
        id: 'step-1',
        tool: 'blender-integration',
        action: 'general_task',
        parameters: { description: userPrompt },
        status: 'pending'
      });
    }

    return {
      id: `workflow-${Date.now()}`,
      name: `Generated Workflow`,
      description: `Automated workflow based on: "${userPrompt}"`,
      steps,
      status: 'idle'
    };
  };

  const getUniqueTools = (steps: WorkflowStep[]): string[] => {
    const toolNames = steps.map(step => {
      const tool = integratedAITools.find(t => t.id === step.tool);
      return tool?.name || step.tool;
    });
    return [...new Set(toolNames)];
  };

  const executeWorkflow = async (workflow: AIWorkflow) => {
    setCurrentWorkflow({ ...workflow, status: 'running' });
    
    for (let i = 0; i < workflow.steps.length; i++) {
      // Simulate step execution
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      setCurrentWorkflow(prev => {
        if (!prev) return null;
        const updatedSteps = [...prev.steps];
        updatedSteps[i] = { ...updatedSteps[i], status: 'completed' };
        return { ...prev, steps: updatedSteps };
      });
    }

    setCurrentWorkflow(prev => prev ? { ...prev, status: 'completed' } : null);
    
    // Add completion message
    setTimeout(() => {
      setChatHistory(prev => [...prev, {
        type: 'agent',
        content: '✅ Workflow completed successfully! All AI tools have finished processing your request.',
        timestamp: new Date()
      }]);
    }, 1000);
  };

  const getStepIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'running': return <Zap className="w-4 h-4 text-blue-400 animate-pulse" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-red-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">AI Prompt Agent</h2>
              <p className="text-sm text-slate-400">Integrated AI Tools: UniRig, AnimationGPT, Trellis, Blender</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {chatHistory.map((message, index) => (
                <div key={index} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl ${
                    message.type === 'user' 
                      ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white' 
                      : 'bg-slate-800 text-slate-200 border border-slate-700'
                  }`}>
                    <p className="text-sm leading-relaxed">{message.content}</p>
                    <p className="text-xs opacity-70 mt-2">
                      {message.timestamp.toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
              
              {isProcessing && (
                <div className="flex justify-start">
                  <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl">
                    <div className="flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                      <span className="text-slate-200">Analyzing request and generating workflow...</span>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={chatEndRef} />
            </div>

            {/* Input */}
            <div className="p-6 border-t border-slate-700">
              <form onSubmit={handleSubmit} className="flex space-x-3">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe what you want to create (e.g., 'Create a walking character with animations')"
                  className="flex-1 bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500 transition-colors"
                  disabled={isProcessing}
                />
                <button
                  type="submit"
                  disabled={isProcessing || !prompt.trim()}
                  className="px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl hover:from-purple-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center space-x-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send</span>
                </button>
              </form>
            </div>
          </div>

          {/* Workflow Panel */}
          {currentWorkflow && (
            <div className="w-80 border-l border-slate-700 bg-slate-800/50 p-6 overflow-y-auto">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white mb-2">Active Workflow</h3>
                <div className={`px-3 py-1 rounded-full text-xs font-medium inline-block ${
                  currentWorkflow.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                  currentWorkflow.status === 'running' ? 'bg-blue-500/20 text-blue-400' :
                  'bg-gray-500/20 text-gray-400'
                }`}>
                  {currentWorkflow.status.toUpperCase()}
                </div>
              </div>

              <div className="space-y-3">
                {currentWorkflow.steps.map((step, index) => {
                  const tool = integratedAITools.find(t => t.id === step.tool);
                  return (
                    <div key={step.id} className="p-3 bg-slate-700/50 rounded-lg border border-slate-600">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-white">
                          Step {index + 1}: {tool?.name || step.tool}
                        </span>
                        {getStepIcon(step.status)}
                      </div>
                      <p className="text-xs text-slate-400">{step.action.replace('_', ' ')}</p>
                      {step.status === 'running' && (
                        <div className="mt-2 w-full bg-slate-600 rounded-full h-1">
                          <div className="bg-blue-400 h-1 rounded-full animate-pulse" style={{ width: '60%' }} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};