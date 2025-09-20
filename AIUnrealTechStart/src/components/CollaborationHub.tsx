import React, { useState, useEffect } from 'react';
import { CollaborationEditor } from './CollaborationEditor';
import { 
  Users, 
  MessageCircle, 
  Video, 
  Share2, 
  GitBranch, 
  Merge,
  AlertCircle,
  CheckCircle,
  Clock,
  Eye,
  Edit,
  Lock,
  Unlock,
  Activity,
  Bell,
  Settings,
  Plus,
  Search,
  Filter,
  Download,
  Upload,
  RefreshCw,
  Shield,
  UserCheck,
  GitCommit,
  GitPullRequest,
  FileText,
  Code,
  Image as ImageIcon,
  Zap,
  Target,
  TrendingUp
} from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  role: string;
  status: 'online' | 'away' | 'busy' | 'offline';
  currentTask: string;
  branch: string;
  lastActive: string;
  permissions: string[];
  productivity: number;
  contributions: number;
}

interface ConflictItem {
  id: string;
  file: string;
  type: 'merge' | 'lock' | 'version' | 'crdt';
  description: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  assignedTo: string;
  createdAt: string;
  autoResolvable: boolean;
}

interface ActivityItem {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
  type: 'commit' | 'merge' | 'comment' | 'review' | 'deploy' | 'conflict' | 'asset';
  impact: 'low' | 'medium' | 'high';
}

interface CollaborationMetrics {
  activeUsers: number;
  conflictsResolved: number;
  mergeSuccessRate: number;
  averageResponseTime: string;
  codeReviewCoverage: number;
}

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Alex Chen',
    avatar: '👨‍💻',
    role: 'Lead Developer',
    status: 'online',
    currentTask: 'Character Rigging System',
    branch: 'feature/character-system',
    lastActive: 'now',
    permissions: ['admin', 'deploy', 'merge'],
    productivity: 95,
    contributions: 247
  },
  {
    id: '2',
    name: 'Sarah Kim',
    avatar: '👩‍🎨',
    role: 'Technical Artist',
    status: 'online',
    currentTask: 'Animation Pipeline',
    branch: 'feature/animation-tools',
    lastActive: '2 min ago',
    permissions: ['edit', 'review'],
    productivity: 88,
    contributions: 189
  },
  {
    id: '3',
    name: 'Mike Johnson',
    avatar: '👨‍🎨',
    role: '3D Artist',
    status: 'busy',
    currentTask: 'Environment Assets',
    branch: 'feature/environments',
    lastActive: '15 min ago',
    permissions: ['edit'],
    productivity: 92,
    contributions: 156
  },
  {
    id: '4',
    name: 'Emma Davis',
    avatar: '👩‍💻',
    role: 'AI Engineer',
    status: 'away',
    currentTask: 'LLM Integration',
    branch: 'feature/ai-models',
    lastActive: '1 hour ago',
    permissions: ['edit', 'review', 'deploy'],
    productivity: 91,
    contributions: 203
  },
  {
    id: '5',
    name: 'David Park',
    avatar: '👨‍🔬',
    role: 'DevOps Engineer',
    status: 'online',
    currentTask: 'CI/CD Pipeline',
    branch: 'feature/deployment',
    lastActive: '5 min ago',
    permissions: ['admin', 'deploy', 'infrastructure'],
    productivity: 87,
    contributions: 134
  }
];

const conflicts: ConflictItem[] = [
  {
    id: '1',
    file: 'CharacterController.cs',
    type: 'merge',
    description: 'Conflicting changes in movement system implementation',
    severity: 'high',
    assignedTo: 'Alex Chen',
    createdAt: '10 min ago',
    autoResolvable: false
  },
  {
    id: '2',
    file: 'PlayerModel.fbx',
    type: 'lock',
    description: 'Asset locked by multiple users simultaneously',
    severity: 'medium',
    assignedTo: 'Sarah Kim',
    createdAt: '25 min ago',
    autoResolvable: true
  },
  {
    id: '3',
    file: 'AnimationBlueprint.uasset',
    type: 'crdt',
    description: 'Real-time editing conflict in animation graph',
    severity: 'low',
    assignedTo: 'Mike Johnson',
    createdAt: '45 min ago',
    autoResolvable: true
  }
];

const activities: ActivityItem[] = [
  {
    id: '1',
    user: 'Alex Chen',
    action: 'merged',
    target: 'feature/character-system → main',
    timestamp: '5 min ago',
    type: 'merge',
    impact: 'high'
  },
  {
    id: '2',
    user: 'Sarah Kim',
    action: 'committed',
    target: 'Animation blend tree improvements',
    timestamp: '12 min ago',
    type: 'commit',
    impact: 'medium'
  },
  {
    id: '3',
    user: 'Mike Johnson',
    action: 'uploaded',
    target: '15 environment models',
    timestamp: '30 min ago',
    type: 'asset',
    impact: 'high'
  },
  {
    id: '4',
    user: 'Emma Davis',
    action: 'resolved',
    target: 'LLM integration conflict',
    timestamp: '45 min ago',
    type: 'conflict',
    impact: 'medium'
  },
  {
    id: '5',
    user: 'David Park',
    action: 'deployed',
    target: 'staging environment',
    timestamp: '1 hour ago',
    type: 'deploy',
    impact: 'high'
  }
];

export const CollaborationHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'team' | 'conflicts' | 'activity' | 'metrics'>('team');
  const [selectedMember, setSelectedMember] = useState<TeamMember>(teamMembers[0]);
  const [chatMessage, setChatMessage] = useState('');
  const [isVideoCall, setIsVideoCall] = useState(false);
  const [collaborationMetrics, setCollaborationMetrics] = useState<CollaborationMetrics>({
    activeUsers: 4,
    conflictsResolved: 23,
    mergeSuccessRate: 94,
    averageResponseTime: '2.3h',
    codeReviewCoverage: 87
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-emerald-400';
      case 'away': return 'bg-amber-400';
      case 'busy': return 'bg-red-400';
      default: return 'bg-slate-400';
    }
  };

  const getConflictColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-500/10 border-red-500/20';
      case 'high': return 'text-orange-400 bg-orange-500/10 border-orange-500/20';
      case 'medium': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'low': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      default: return 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    }
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'merge': return <Merge className="w-4 h-4 text-blue-400" />;
      case 'commit': return <GitCommit className="w-4 h-4 text-emerald-400" />;
      case 'review': return <Eye className="w-4 h-4 text-violet-400" />;
      case 'deploy': return <Upload className="w-4 h-4 text-amber-400" />;
      case 'conflict': return <AlertCircle className="w-4 h-4 text-red-400" />;
      case 'asset': return <ImageIcon className="w-4 h-4 text-cyan-400" />;
      default: return <Activity className="w-4 h-4 text-slate-400" />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-red-400 bg-red-500/20';
      case 'medium': return 'text-amber-400 bg-amber-500/20';
      case 'low': return 'text-emerald-400 bg-emerald-500/20';
      default: return 'text-slate-400 bg-slate-500/20';
    }
  };

  const onlineMembers = teamMembers.filter(m => m.status === 'online').length;
  const averageProductivity = Math.round(teamMembers.reduce((sum, m) => sum + m.productivity, 0) / teamMembers.length);

  return (
    <div className="bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/50 rounded-2xl overflow-hidden shadow-xl">
      {/* Enhanced Header */}
      <div className="flex items-center justify-between p-6 border-b border-slate-700/50 bg-slate-900/50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg">
            <Users className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Collaboration Hub</h3>
            <p className="text-sm text-slate-400">Real-time Team Coordination & CRDT Sync</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 px-3 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-sm font-medium text-slate-300">{onlineMembers} Online</span>
          </div>
          
          <div className="flex items-center space-x-2 px-3 py-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
            <TrendingUp className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-medium text-slate-300">{averageProductivity}% Productivity</span>
          </div>
          
          <button
            onClick={() => setIsVideoCall(!isVideoCall)}
            className={`p-2 rounded-lg transition-colors ${
              isVideoCall 
                ? 'bg-blue-500/20 text-blue-400' 
                : 'bg-slate-700 hover:bg-slate-600 text-slate-400 hover:text-white'
            }`}
          >
            <Video className="w-5 h-5" />
          </button>
          
          <button className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors text-slate-400 hover:text-white">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Enhanced Tab Navigation */}
      <div className="flex items-center space-x-1 p-6 border-b border-slate-700/50 bg-slate-800/30">
        <button
          onClick={() => setActiveTab('team')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'team' 
              ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
              : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Team ({teamMembers.length})</span>
        </button>
        
        <button
          onClick={() => setActiveTab('conflicts')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'conflicts' 
              ? 'bg-red-500/20 text-red-400 border border-red-500/30' 
              : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <AlertCircle className="w-4 h-4" />
          <span>Conflicts ({conflicts.length})</span>
        </button>
        
        <button
          onClick={() => setActiveTab('activity')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'activity' 
              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' 
              : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>Activity</span>
        </button>
        
        <button
          onClick={() => setActiveTab('metrics')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === 'metrics' 
              ? 'bg-violet-500/20 text-violet-400 border border-violet-500/30' 
              : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <Target className="w-4 h-4" />
          <span>Metrics</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="h-96 overflow-hidden">
        {activeTab === 'team' && (
          <div className="flex h-full">
            {/* Enhanced Team Members List */}
            <div className="w-1/2 p-6 border-r border-slate-700/50 overflow-y-auto">
              <div className="space-y-3">
                {teamMembers.map(member => (
                  <button
                    key={member.id}
                    onClick={() => setSelectedMember(member)}
                    className={`w-full p-4 rounded-xl text-left transition-all duration-300 hover:bg-slate-800/50 border ${
                      selectedMember.id === member.id 
                        ? 'bg-slate-800/60 border-emerald-500/30 shadow-lg' 
                        : 'bg-slate-800/20 border-slate-700/30'
                    }`}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-lg border-2 border-slate-500">
                          {member.avatar}
                        </div>
                        <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-slate-900 ${getStatusColor(member.status)}`} />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-white text-sm">{member.name}</div>
                        <div className="text-xs text-slate-400">{member.role}</div>
                      </div>
                      <div className="text-right">
                        <div className={`text-xs font-medium mb-1 ${
                          member.status === 'online' ? 'text-emerald-400' :
                          member.status === 'busy' ? 'text-red-400' :
                          member.status === 'away' ? 'text-amber-400' :
                          'text-slate-400'
                        }`}>
                          {member.status.toUpperCase()}
                        </div>
                        <div className="text-xs text-slate-500">{member.lastActive}</div>
                      </div>
                    </div>
                    
                    <div className="text-xs text-slate-400 mb-2">
                      Working on: <span className="text-blue-400">{member.currentTask}</span>
                    </div>
                    
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-1">
                        <GitBranch className="w-3 h-3 text-violet-400" />
                        <span className="text-xs text-violet-400">{member.branch}</span>
                      </div>
                      <div className="text-xs text-slate-400">
                        {member.contributions} contributions
                      </div>
                    </div>
                    
                    {/* Productivity Bar */}
                    <div className="mb-2">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400">Productivity</span>
                        <span className="text-emerald-400">{member.productivity}%</span>
                      </div>
                      <div className="w-full bg-slate-700 rounded-full h-1.5">
                        <div 
                          className="bg-emerald-400 h-1.5 rounded-full transition-all duration-300"
                          style={{ width: `${member.productivity}%` }}
                        />
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex space-x-1">
                        {member.permissions.includes('admin') && (
                          <span className="px-1.5 py-0.5 bg-red-500/20 text-red-400 rounded text-xs">Admin</span>
                        )}
                        {member.permissions.includes('deploy') && (
                          <span className="px-1.5 py-0.5 bg-amber-500/20 text-amber-400 rounded text-xs">Deploy</span>
                        )}
                        {member.permissions.includes('review') && (
                          <span className="px-1.5 py-0.5 bg-violet-500/20 text-violet-400 rounded text-xs">Review</span>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Enhanced Member Details & Chat */}
            <div className="w-1/2 p-6 flex flex-col">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-semibold text-white">{selectedMember.name}</h4>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-colors">
                      <MessageCircle className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 rounded-lg transition-colors">
                      <Video className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-violet-500/20 hover:bg-violet-500/30 text-violet-400 rounded-lg transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                    <div className="text-sm text-slate-400 mb-1">Current Task</div>
                    <div className="font-medium text-white text-sm">{selectedMember.currentTask}</div>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                    <div className="text-sm text-slate-400 mb-1">Branch</div>
                    <div className="font-medium text-violet-400 text-sm">{selectedMember.branch}</div>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                    <div className="text-sm text-slate-400 mb-1">Productivity</div>
                    <div className="font-medium text-emerald-400 text-sm">{selectedMember.productivity}%</div>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-3 border border-slate-700/50">
                    <div className="text-sm text-slate-400 mb-1">Contributions</div>
                    <div className="font-medium text-blue-400 text-sm">{selectedMember.contributions}</div>
                  </div>
                </div>
              </div>

              {/* Enhanced Quick Chat */}
              <div className="flex-1 flex flex-col">
                <div className="flex-1 bg-slate-800/50 border border-slate-600/50 rounded-lg p-3 mb-3 overflow-y-auto">
                  <div className="text-sm text-slate-500 italic text-center">
                    Start a conversation with {selectedMember.name}
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={chatMessage}
                    onChange={(e) => setChatMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-slate-800/50 border border-slate-600/50 rounded-lg px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 text-sm"
                  />
                  <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* CRDT Collaborative Editor */}
              <div className="mt-4">
                <h5 className="text-sm font-medium text-white mb-2">Shared Editor</h5>
                <div className="border rounded-lg shadow-lg">
                  <div className="p-2 bg-gray-100 text-sm font-medium text-gray-700">
                    Collaborative Editor - Room: room-1
                  </div>
                  <div className="h-64 p-4 text-gray-500">
                    Placeholder for collaborative editing (Yjs/CRDT integration)
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'conflicts' && (
          <div className="p-6 space-y-4 overflow-y-auto h-full">
            {conflicts.map(conflict => (
              <div key={conflict.id} className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/30">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-white">{conflict.file}</h4>
                      <p className="text-sm text-slate-300 mt-1">{conflict.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getConflictColor(conflict.severity)}`}>
                      {conflict.severity.toUpperCase()}
                    </span>
                    {conflict.autoResolvable && (
                      <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-medium border border-emerald-500/30">
                        AUTO-RESOLVABLE
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-slate-400">
                    <span>Type: <span className="text-blue-400">{conflict.type.toUpperCase()}</span></span>
                    <span>Assigned to: <span className="text-violet-400">{conflict.assignedTo}</span></span>
                    <span>{conflict.createdAt}</span>
                  </div>
                  <div className="flex space-x-2">
                    {conflict.autoResolvable && (
                      <button className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded text-xs hover:bg-emerald-500/30 transition-colors">
                        Auto-Resolve
                      </button>
                    )}
                    <button className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded text-xs hover:bg-blue-500/30 transition-colors">
                      Resolve
                    </button>
                    <button className="px-3 py-1 bg-slate-700 text-slate-300 rounded text-xs hover:bg-slate-600 transition-colors">
                      Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="p-6 space-y-3 overflow-y-auto h-full">
            {activities.map(activity => (
              <div key={activity.id} className="flex items-center space-x-4 p-3 bg-slate-800/30 rounded-lg hover:bg-slate-800/50 transition-colors">
                <div className="flex-shrink-0">
                  {getActivityIcon(activity.type)}
                </div>
                <div className="flex-1">
                  <div className="text-sm text-slate-300">
                    <span className="font-medium text-white">{activity.user}</span>
                    <span className="mx-1">{activity.action}</span>
                    <span className="text-blue-400">{activity.target}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">{activity.timestamp}</div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getImpactColor(activity.impact)}`}>
                    {activity.impact.toUpperCase()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'metrics' && (
          <div className="p-6 space-y-6 overflow-y-auto h-full">
            {/* Collaboration Metrics Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center space-x-2 mb-2">
                  <Users className="w-5 h-5 text-emerald-400" />
                  <span className="font-semibold text-white">Active Users</span>
                </div>
                <div className="text-2xl font-bold text-emerald-400">{collaborationMetrics.activeUsers}</div>
                <div className="text-xs text-slate-400">Currently online</div>
              </div>
              
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-blue-400" />
                  <span className="font-semibold text-white">Conflicts Resolved</span>
                </div>
                <div className="text-2xl font-bold text-blue-400">{collaborationMetrics.conflictsResolved}</div>
                <div className="text-xs text-slate-400">This week</div>
              </div>
              
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center space-x-2 mb-2">
                  <Merge className="w-5 h-5 text-violet-400" />
                  <span className="font-semibold text-white">Merge Success</span>
                </div>
                <div className="text-2xl font-bold text-violet-400">{collaborationMetrics.mergeSuccessRate}%</div>
                <div className="text-xs text-slate-400">Success rate</div>
              </div>
            </div>

            {/* Additional Metrics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="w-5 h-5 text-amber-400" />
                  <span className="font-semibold text-white">Avg Response Time</span>
                </div>
                <div className="text-2xl font-bold text-amber-400">{collaborationMetrics.averageResponseTime}</div>
                <div className="text-xs text-slate-400">For code reviews</div>
              </div>
              
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center space-x-2 mb-2">
                  <Eye className="w-5 h-5 text-cyan-400" />
                  <span className="font-semibold text-white">Review Coverage</span>
                </div>
                <div className="text-2xl font-bold text-cyan-400">{collaborationMetrics.codeReviewCoverage}%</div>
                <div className="text-xs text-slate-400">Code reviewed</div>
              </div>
            </div>

            {/* Team Productivity Chart */}
            <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
              <h4 className="font-semibold text-white mb-4">Team Productivity Overview</h4>
              <div className="space-y-3">
                {teamMembers.map(member => (
                  <div key={member.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-lg">{member.avatar}</span>
                      <span className="text-sm font-medium text-white">{member.name}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-24 bg-slate-700 rounded-full h-2">
                        <div 
                          className="bg-emerald-400 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${member.productivity}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-emerald-400 w-10">{member.productivity}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};