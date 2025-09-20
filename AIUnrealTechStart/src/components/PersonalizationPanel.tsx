import React, { useState } from 'react';
import { 
  Settings, 
  Sun, 
  Moon, 
  Monitor, 
  Eye, 
  EyeOff, 
  Grid3X3,
  List,
  Filter,
  Star,
  Layout,
  Palette,
  Zap,
  Save,
  RotateCcw
} from 'lucide-react';

interface PanelConfig {
  id: string;
  name: string;
  visible: boolean;
  pinned: boolean;
  position: number;
}

interface PersonalizationPanelProps {
  isVisible: boolean;
  onClose: () => void;
}

export const PersonalizationPanel: React.FC<PersonalizationPanelProps> = ({ isVisible, onClose }) => {
  const [theme, setTheme] = useState<'dark' | 'light' | 'auto'>('dark');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [panels, setPanels] = useState<PanelConfig[]>([
    { id: 'pipeline', name: 'Development Pipeline', visible: true, pinned: true, position: 1 },
    { id: 'viewport', name: 'Game Viewport', visible: true, pinned: false, position: 2 },
    { id: 'ai-tools', name: 'AI Tools & Automation', visible: true, pinned: true, position: 3 },
    { id: 'file-explorer', name: 'Project Explorer', visible: true, pinned: false, position: 4 },
    { id: 'team-sync', name: 'Team Sync', visible: true, pinned: false, position: 5 },
    { id: 'workflow-viz', name: 'Workflow Visualization', visible: false, pinned: false, position: 6 },
    { id: 'analytics', name: 'Project Analytics', visible: false, pinned: false, position: 7 }
  ]);

  const togglePanelVisibility = (panelId: string) => {
    setPanels(prev => prev.map(panel => 
      panel.id === panelId ? { ...panel, visible: !panel.visible } : panel
    ));
  };

  const togglePanelPin = (panelId: string) => {
    setPanels(prev => prev.map(panel => 
      panel.id === panelId ? { ...panel, pinned: !panel.pinned } : panel
    ));
  };

  const resetToDefaults = () => {
    setTheme('dark');
    setViewMode('grid');
    setPriorityFilter('all');
    setPanels([
      { id: 'pipeline', name: 'Development Pipeline', visible: true, pinned: true, position: 1 },
      { id: 'viewport', name: 'Game Viewport', visible: true, pinned: false, position: 2 },
      { id: 'ai-tools', name: 'AI Tools & Automation', visible: true, pinned: true, position: 3 },
      { id: 'file-explorer', name: 'Project Explorer', visible: true, pinned: false, position: 4 },
      { id: 'team-sync', name: 'Team Sync', visible: true, pinned: false, position: 5 },
      { id: 'workflow-viz', name: 'Workflow Visualization', visible: false, pinned: false, position: 6 },
      { id: 'analytics', name: 'Project Analytics', visible: false, pinned: false, position: 7 }
    ]);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl w-full max-w-2xl max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 flex items-center justify-center">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Personalize Dashboard</h2>
              <p className="text-sm text-slate-400">Customize your workspace</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-8 overflow-y-auto max-h-[calc(80vh-120px)]">
          {/* Theme Settings */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Palette className="w-5 h-5 text-violet-400" />
              <h3 className="text-lg font-semibold text-white">Theme & Appearance</h3>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setTheme('dark')}
                className={`p-4 rounded-xl border transition-all ${
                  theme === 'dark' 
                    ? 'bg-slate-800 border-violet-500 text-violet-400' 
                    : 'bg-slate-800/50 border-slate-600 text-slate-400 hover:border-slate-500'
                }`}
              >
                <Moon className="w-6 h-6 mx-auto mb-2" />
                <span className="text-sm font-medium">Dark</span>
              </button>
              <button
                onClick={() => setTheme('light')}
                className={`p-4 rounded-xl border transition-all ${
                  theme === 'light' 
                    ? 'bg-slate-800 border-violet-500 text-violet-400' 
                    : 'bg-slate-800/50 border-slate-600 text-slate-400 hover:border-slate-500'
                }`}
              >
                <Sun className="w-6 h-6 mx-auto mb-2" />
                <span className="text-sm font-medium">Light</span>
              </button>
              <button
                onClick={() => setTheme('auto')}
                className={`p-4 rounded-xl border transition-all ${
                  theme === 'auto' 
                    ? 'bg-slate-800 border-violet-500 text-violet-400' 
                    : 'bg-slate-800/50 border-slate-600 text-slate-400 hover:border-slate-500'
                }`}
              >
                <Monitor className="w-6 h-6 mx-auto mb-2" />
                <span className="text-sm font-medium">Auto</span>
              </button>
            </div>
          </div>

          {/* View Mode */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Layout className="w-5 h-5 text-blue-400" />
              <h3 className="text-lg font-semibold text-white">View Mode</h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-4 rounded-xl border transition-all ${
                  viewMode === 'grid' 
                    ? 'bg-slate-800 border-blue-500 text-blue-400' 
                    : 'bg-slate-800/50 border-slate-600 text-slate-400 hover:border-slate-500'
                }`}
              >
                <Grid3X3 className="w-6 h-6 mx-auto mb-2" />
                <span className="text-sm font-medium">Grid View</span>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-4 rounded-xl border transition-all ${
                  viewMode === 'list' 
                    ? 'bg-slate-800 border-blue-500 text-blue-400' 
                    : 'bg-slate-800/50 border-slate-600 text-slate-400 hover:border-slate-500'
                }`}
              >
                <List className="w-6 h-6 mx-auto mb-2" />
                <span className="text-sm font-medium">List View</span>
              </button>
            </div>
          </div>

          {/* Priority Filter */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Filter className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-semibold text-white">Priority Filter</h3>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {['all', 'high', 'medium', 'low'].map((priority) => (
                <button
                  key={priority}
                  onClick={() => setPriorityFilter(priority as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                    priorityFilter === priority 
                      ? 'bg-emerald-500 text-white' 
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  {priority}
                </button>
              ))}
            </div>
          </div>

          {/* Panel Management */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Zap className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-semibold text-white">Panel Management</h3>
            </div>
            <div className="space-y-3">
              {panels.map((panel) => (
                <div key={panel.id} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg border border-slate-600/50">
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => togglePanelVisibility(panel.id)}
                      className={`p-1 rounded transition-colors ${
                        panel.visible ? 'text-emerald-400' : 'text-slate-500'
                      }`}
                    >
                      {panel.visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                    <span className="text-white font-medium">{panel.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => togglePanelPin(panel.id)}
                      className={`p-1 rounded transition-colors ${
                        panel.pinned ? 'text-amber-400' : 'text-slate-500'
                      }`}
                    >
                      <Star className={`w-4 h-4 ${panel.pinned ? 'fill-current' : ''}`} />
                    </button>
                    <span className="text-xs text-slate-400 bg-slate-700 px-2 py-1 rounded">
                      #{panel.position}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-slate-700">
          <button
            onClick={resetToDefaults}
            className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-300"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset to Defaults</span>
          </button>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={onClose}
              className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-violet-500 to-blue-500 text-white rounded-xl hover:from-violet-600 hover:to-blue-600 transition-all duration-300"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};