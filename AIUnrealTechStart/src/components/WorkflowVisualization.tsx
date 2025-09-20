import React, { useState, useRef, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  AlertTriangle, 
  CheckCircle, 
  Play, 
  Pause,
  ArrowRight,
  Zap,
  Users,
  Target,
  TrendingUp,
  GitBranch,
  Activity,
  Layers,
  Filter,
  MoreHorizontal
} from 'lucide-react';

interface Task {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  progress: number;
  status: 'not-started' | 'in-progress' | 'completed' | 'delayed' | 'blocked';
  dependencies: string[];
  assignee: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  estimatedHours: number;
  actualHours?: number;
  tags: string[];
  microservice?: string;
}

const sampleTasks: Task[] = [
  {
    id: 'game-design',
    name: 'Game Design & Architecture',
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-01-21'),
    progress: 85,
    status: 'in-progress',
    dependencies: [],
    assignee: 'Alex Chen',
    priority: 'critical',
    estimatedHours: 120,
    actualHours: 95,
    tags: ['design', 'architecture'],
    microservice: 'design-service'
  },
  {
    id: 'engine-arch',
    name: 'Engine Architecture Setup',
    startDate: new Date('2024-01-07'),
    endDate: new Date('2024-02-04'),
    progress: 100,
    status: 'completed',
    dependencies: [],
    assignee: 'Sarah Kim',
    priority: 'critical',
    estimatedHours: 160,
    actualHours: 145,
    tags: ['engine', 'backend'],
    microservice: 'engine-service'
  },
  {
    id: 'asset-models',
    name: 'Asset Creation: 3D Models',
    startDate: new Date('2024-01-14'),
    endDate: new Date('2024-02-11'),
    progress: 70,
    status: 'in-progress',
    dependencies: ['engine-arch'],
    assignee: 'Mike Johnson',
    priority: 'high',
    estimatedHours: 200,
    actualHours: 140,
    tags: ['assets', 'modeling'],
    microservice: 'trellis-service'
  },
  {
    id: 'rigging-automation',
    name: 'Automated Character Rigging',
    startDate: new Date('2024-01-20'),
    endDate: new Date('2024-02-15'),
    progress: 45,
    status: 'in-progress',
    dependencies: ['asset-models'],
    assignee: 'Emma Davis',
    priority: 'high',
    estimatedHours: 80,
    actualHours: 35,
    tags: ['rigging', 'automation'],
    microservice: 'unirig-service'
  },
  {
    id: 'animations',
    name: 'AI-Generated Animations',
    startDate: new Date('2024-01-28'),
    endDate: new Date('2024-02-18'),
    progress: 25,
    status: 'blocked',
    dependencies: ['rigging-automation'],
    assignee: 'David Park',
    priority: 'medium',
    estimatedHours: 120,
    tags: ['animation', 'ai'],
    microservice: 'animationgpt-service'
  },
  {
    id: 'ue-integration',
    name: 'Unreal Engine Integration',
    startDate: new Date('2024-02-05'),
    endDate: new Date('2024-02-25'),
    progress: 15,
    status: 'not-started',
    dependencies: ['animations', 'asset-models'],
    assignee: 'Lisa Wong',
    priority: 'high',
    estimatedHours: 100,
    tags: ['integration', 'unreal'],
    microservice: 'ue-integration-service'
  }
];

export const WorkflowVisualization: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(sampleTasks);
  const [viewMode, setViewMode] = useState<'gantt' | 'swimlane' | 'kanban'>('kanban');
  const [draggedTask, setDraggedTask] = useState<string | null>(null);
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  const [selectedAssignee, setSelectedAssignee] = useState<string>('all');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-emerald-500';
      case 'in-progress': return 'bg-blue-500';
      case 'delayed': return 'bg-red-500';
      case 'blocked': return 'bg-orange-500';
      default: return 'bg-slate-500';
    }
  };

  const getStatusTextColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-emerald-400';
      case 'in-progress': return 'text-blue-400';
      case 'delayed': return 'text-red-400';
      case 'blocked': return 'text-orange-400';
      default: return 'text-slate-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'high': return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
      case 'medium': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'low': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  const handleDragStart = (taskId: string) => {
    setDraggedTask(taskId);
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, newStatus: Task['status']) => {
    e.preventDefault();
    if (draggedTask) {
      setTasks(prev => prev.map(task => 
        task.id === draggedTask ? { ...task, status: newStatus } : task
      ));
    }
    setDraggedTask(null);
  };

  const filteredTasks = tasks.filter(task => {
    const priorityMatch = selectedPriority === 'all' || task.priority === selectedPriority;
    const assigneeMatch = selectedAssignee === 'all' || task.assignee === selectedAssignee;
    return priorityMatch && assigneeMatch;
  });

  const uniqueAssignees = [...new Set(tasks.map(task => task.assignee))];

  const renderKanbanView = () => {
    const columns = [
      { id: 'not-started', title: 'Not Started', status: 'not-started' as const },
      { id: 'in-progress', title: 'In Progress', status: 'in-progress' as const },
      { id: 'blocked', title: 'Blocked', status: 'blocked' as const },
      { id: 'completed', title: 'Completed', status: 'completed' as const }
    ];

    return (
      <div className="grid grid-cols-4 gap-6 h-full">
        {columns.map(column => (
          <div
            key={column.id}
            className="bg-slate-800/30 rounded-2xl p-4 border border-slate-700/50"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.status)}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white">{column.title}</h3>
              <span className="text-xs text-slate-400 bg-slate-700/50 px-2 py-1 rounded-full">
                {filteredTasks.filter(task => task.status === column.status).length}
              </span>
            </div>
            
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredTasks
                .filter(task => task.status === column.status)
                .map(task => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={() => handleDragStart(task.id)}
                    onDragEnd={handleDragEnd}
                    className={`p-4 bg-slate-900/50 rounded-xl border border-slate-600/50 cursor-move hover:bg-slate-900/70 transition-all duration-300 ${
                      draggedTask === task.id ? 'opacity-50 scale-95' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-medium text-white text-sm leading-tight">{task.name}</h4>
                      <button className="p-1 hover:bg-slate-700/50 rounded transition-colors">
                        <MoreHorizontal className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                    
                    <div className="flex items-center space-x-2 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      {task.microservice && (
                        <span className="px-2 py-1 bg-violet-500/20 text-violet-400 rounded-full text-xs font-medium border border-violet-500/30">
                          {task.microservice.split('-')[0]}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-slate-400">{task.assignee}</span>
                      <span className="text-xs text-slate-400">
                        {task.actualHours || 0}h / {task.estimatedHours}h
                      </span>
                    </div>
                    
                    <div className="w-full bg-slate-700/50 rounded-full h-2 mb-3">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${getStatusColor(task.status)}`}
                        style={{ width: `${task.progress}%` }}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-1">
                        {task.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="px-2 py-1 bg-slate-700/50 text-slate-300 rounded text-xs">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-medium text-slate-300">{task.progress}%</span>
                    </div>
                    
                    {task.dependencies.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-slate-700/50">
                        <div className="flex items-center space-x-1">
                          <GitBranch className="w-3 h-3 text-amber-400" />
                          <span className="text-xs text-amber-400">
                            Depends on {task.dependencies.length} task{task.dependencies.length > 1 ? 's' : ''}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderGanttChart = () => {
    return (
      <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-600/50">
        <canvas
          ref={canvasRef}
          width={800}
          height={400}
          className="w-full h-96 rounded-lg bg-slate-900/50"
        />
      </div>
    );
  };

  return (
    <div className="bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/50 rounded-2xl overflow-hidden shadow-xl">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between p-6 border-b border-slate-700/50 bg-slate-900/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 flex items-center justify-center shadow-lg">
            <Calendar className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Workflow Orchestration</h3>
            <p className="text-sm text-slate-400">Microservices Pipeline Management</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Filters */}
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select 
              value={selectedPriority}
              onChange={(e) => setSelectedPriority(e.target.value)}
              className="bg-slate-800 text-white text-sm rounded-lg px-3 py-2 border border-slate-600 focus:border-violet-500 focus:outline-none"
            >
              <option value="all">All Priorities</option>
              <option value="critical">Critical</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
            
            <select 
              value={selectedAssignee}
              onChange={(e) => setSelectedAssignee(e.target.value)}
              className="bg-slate-800 text-white text-sm rounded-lg px-3 py-2 border border-slate-600 focus:border-violet-500 focus:outline-none"
            >
              <option value="all">All Assignees</option>
              {uniqueAssignees.map(assignee => (
                <option key={assignee} value={assignee}>{assignee}</option>
              ))}
            </select>
          </div>
          
          {/* View Mode Toggle */}
          <div className="flex items-center space-x-1 bg-slate-800/50 rounded-lg p-1">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                viewMode === 'kanban' ? 'bg-violet-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-4 h-4 mr-2 inline" />
              Kanban
            </button>
            <button
              onClick={() => setViewMode('gantt')}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-all ${
                viewMode === 'gantt' ? 'bg-violet-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4 mr-2 inline" />
              Gantt
            </button>
          </div>
        </div>
      </div>

      {/* Pipeline Statistics */}
      <div className="p-6 border-b border-slate-700/50 bg-slate-800/30">
        <div className="grid grid-cols-6 gap-4">
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <div className="text-2xl font-bold text-blue-400">{filteredTasks.filter(t => t.status === 'in-progress').length}</div>
            <div className="text-xs text-slate-400 font-medium">Active</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <div className="text-2xl font-bold text-emerald-400">{filteredTasks.filter(t => t.status === 'completed').length}</div>
            <div className="text-xs text-slate-400 font-medium">Completed</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <div className="text-2xl font-bold text-orange-400">{filteredTasks.filter(t => t.status === 'blocked').length}</div>
            <div className="text-xs text-slate-400 font-medium">Blocked</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <div className="text-2xl font-bold text-red-400">{filteredTasks.filter(t => t.priority === 'critical').length}</div>
            <div className="text-xs text-slate-400 font-medium">Critical</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <div className="text-2xl font-bold text-violet-400">{[...new Set(filteredTasks.map(t => t.microservice))].length}</div>
            <div className="text-xs text-slate-400 font-medium">Services</div>
          </div>
          <div className="text-center p-3 bg-slate-900/50 rounded-xl border border-slate-700/30">
            <div className="text-2xl font-bold text-amber-400">
              {Math.round(filteredTasks.reduce((sum, t) => sum + t.progress, 0) / filteredTasks.length)}%
            </div>
            <div className="text-xs text-slate-400 font-medium">Overall</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6">
        {viewMode === 'kanban' ? renderKanbanView() : renderGanttChart()}
      </div>

      {/* Bottleneck Analysis */}
      <div className="p-6 border-t border-slate-700/50 bg-slate-900/30">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <span className="text-red-400 font-semibold">Critical Path Alert</span>
            </div>
            <p className="text-sm text-red-300">Animation pipeline blocked - rigging dependency unresolved</p>
            <div className="mt-2 text-xs text-red-400">Impact: 2 downstream tasks affected</div>
          </div>
          
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Clock className="w-5 h-5 text-amber-400" />
              <span className="text-amber-400 font-semibold">Resource Optimization</span>
            </div>
            <p className="text-sm text-amber-300">Mike Johnson overallocated across 3 parallel tasks</p>
            <div className="mt-2 text-xs text-amber-400">Suggestion: Redistribute workload</div>
          </div>
          
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              <span className="text-emerald-400 font-semibold">Performance Insight</span>
            </div>
            <p className="text-sm text-emerald-300">AI automation saving 65% time on rigging tasks</p>
            <div className="mt-2 text-xs text-emerald-400">Efficiency: Above target by 15%</div>
          </div>
        </div>
      </div>
    </div>
  );
};