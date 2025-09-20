import React, { useState, useEffect } from 'react';
import { Users, Wifi, WifiOff, FolderSync as Sync, Clock, CheckCircle, AlertCircle, User, GitBranch, Download, Upload, RefreshCw, Globe, Lock, Unlock } from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  status: 'online' | 'offline' | 'away';
  lastSeen: string;
  currentBranch: string;
  isEditing?: string;
}

interface SyncStatus {
  status: 'synced' | 'syncing' | 'conflict' | 'offline';
  lastSync: string;
  pendingChanges: number;
  conflicts: number;
}

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Alex Chen',
    avatar: '👨‍💻',
    status: 'online',
    lastSeen: 'now',
    currentBranch: 'feature/character-system',
    isEditing: 'Player.lua'
  },
  {
    id: '2',
    name: 'Sarah Kim',
    avatar: '👩‍🎨',
    status: 'online',
    lastSeen: '2 min ago',
    currentBranch: 'feature/ui-redesign',
    isEditing: 'UI.lua'
  },
  {
    id: '3',
    name: 'Mike Johnson',
    avatar: '👨‍🎨',
    status: 'away',
    lastSeen: '15 min ago',
    currentBranch: 'main'
  },
  {
    id: '4',
    name: 'Emma Davis',
    avatar: '👩‍💻',
    status: 'offline',
    lastSeen: '2 hours ago',
    currentBranch: 'feature/audio-system'
  }
];

export const TeamSync: React.FC = () => {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>({
    status: 'synced',
    lastSync: '2 minutes ago',
    pendingChanges: 0,
    conflicts: 0
  });
  const [isAutoSync, setIsAutoSync] = useState(true);
  const [connectionStatus, setConnectionStatus] = useState<'connected' | 'connecting' | 'disconnected'>('connected');

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      if (isAutoSync && connectionStatus === 'connected') {
        setSyncStatus(prev => ({
          ...prev,
          lastSync: 'just now',
          pendingChanges: Math.max(0, prev.pendingChanges - 1)
        }));
      }
    }, 30000);

    return () => clearInterval(interval);
  }, [isAutoSync, connectionStatus]);

  const handleManualSync = () => {
    setSyncStatus(prev => ({ ...prev, status: 'syncing' }));
    setConnectionStatus('connecting');
    
    setTimeout(() => {
      setSyncStatus({
        status: 'synced',
        lastSync: 'just now',
        pendingChanges: 0,
        conflicts: 0
      });
      setConnectionStatus('connected');
    }, 2000);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'synced': return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'syncing': return <RefreshCw className="w-4 h-4 text-blue-400 animate-spin" />;
      case 'conflict': return <AlertCircle className="w-4 h-4 text-yellow-400" />;
      case 'offline': return <WifiOff className="w-4 h-4 text-red-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-400';
      case 'away': return 'bg-yellow-400';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  return (
    <div className="bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/50 rounded-2xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-700/50 bg-slate-900/50">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Team Sync</h3>
            <p className="text-xs text-slate-400">Real-time Collaboration</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <div className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-medium border ${
            connectionStatus === 'connected' ? 'bg-green-500/20 text-green-400' :
            connectionStatus === 'connecting' ? 'bg-blue-500/20 text-blue-400' :
            'bg-red-500/20 text-red-400'
          }`}>
            {connectionStatus === 'connected' ? <Wifi className="w-3 h-3" /> :
             connectionStatus === 'connecting' ? <RefreshCw className="w-3 h-3 animate-spin" /> :
             <WifiOff className="w-3 h-3" />}
            <span>{connectionStatus.toUpperCase()}</span>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Sync Status */}
        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-600/50">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              {getStatusIcon(syncStatus.status)}
              <div>
                <h4 className="font-semibold text-white text-sm">Sync Status</h4>
                <p className="text-xs text-slate-400">Last sync: {syncStatus.lastSync}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsAutoSync(!isAutoSync)}
                className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 border ${
                  isAutoSync 
                    ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' 
                    : 'bg-slate-700/50 text-slate-400 border-slate-600/50 hover:bg-slate-700'
                }`}
              >
                {isAutoSync ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                <span>{isAutoSync ? 'Auto' : 'Manual'}</span>
              </button>
              
              <button
                onClick={handleManualSync}
                disabled={syncStatus.status === 'syncing'}
                className="flex items-center space-x-2 px-3 py-1.5 bg-gradient-to-r from-blue-500 to-violet-500 hover:from-blue-600 hover:to-violet-600 disabled:opacity-50 text-white rounded-lg text-xs font-medium transition-all duration-300 shadow-lg"
              >
                <Sync className={`w-3 h-3 ${syncStatus.status === 'syncing' ? 'animate-spin' : ''}`} />
                <span>Sync</span>
              </button>
            </div>
          </div>

          {/* Sync Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center p-3 bg-gradient-to-br from-slate-800/60 to-slate-700/40 rounded-xl border border-slate-600/30">
              <div className="text-xl font-bold text-white">{syncStatus.pendingChanges}</div>
              <div className="text-xs text-slate-400 font-medium">Pending</div>
            </div>
            <div className="text-center p-3 bg-gradient-to-br from-slate-800/60 to-slate-700/40 rounded-xl border border-slate-600/30">
              <div className="text-xl font-bold text-amber-400">{syncStatus.conflicts}</div>
              <div className="text-xs text-slate-400 font-medium">Conflicts</div>
            </div>
            <div className="text-center p-3 bg-gradient-to-br from-slate-800/60 to-slate-700/40 rounded-xl border border-slate-600/30">
              <div className="text-xl font-bold text-emerald-400">{teamMembers.filter(m => m.status === 'online').length}</div>
              <div className="text-xs text-slate-400 font-medium">Online</div>
            </div>
          </div>
        </div>

        {/* Team Members */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-white">Team Members</h4>
            <span className="text-xs text-slate-400 bg-slate-800/50 px-2 py-1 rounded-full">{teamMembers.length} total</span>
          </div>
          <div className="space-y-2">
            {teamMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-3 bg-slate-900/40 rounded-xl hover:bg-slate-900/60 transition-all duration-300 border border-slate-700/30 hover:border-slate-600/50">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center text-sm border-2 border-slate-500">
                      {member.avatar}
                    </div>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-slate-900 ${getStatusColor(member.status)}`} />
                  </div>
                  <div>
                    <div className="font-medium text-white text-sm">{member.name}</div>
                    <div className="text-xs text-slate-400 flex items-center space-x-1.5">
                      <GitBranch className="w-3 h-3" />
                      <span className="truncate max-w-24">{member.currentBranch}</span>
                      {member.isEditing && (
                        <>
                          <span className="text-slate-600">•</span>
                          <span className="text-blue-400">Editing {member.isEditing}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className={`text-xs font-medium mb-0.5 ${
                    member.status === 'online' ? 'text-green-400' :
                    member.status === 'away' ? 'text-yellow-400' :
                    'text-gray-400'
                  }`}>
                    {member.status.toUpperCase()}
                  </div>
                  <div className="text-xs text-slate-500">{member.lastSeen}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-white">Recent Activity</h4>
            <button className="text-xs text-slate-400 hover:text-white transition-colors">View All</button>
          </div>
          <div className="space-y-2">
            <div className="flex items-center space-x-3 p-3 bg-slate-900/30 rounded-lg hover:bg-slate-900/50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <Upload className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-slate-300 font-medium">Alex Chen</div>
                <div className="text-xs text-slate-400">pushed changes to Player.lua</div>
              </div>
              <span className="text-xs text-slate-500">2m</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-slate-900/30 rounded-lg hover:bg-slate-900/50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Download className="w-4 h-4 text-blue-400" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-slate-300 font-medium">Sarah Kim</div>
                <div className="text-xs text-slate-400">pulled latest changes</div>
              </div>
              <span className="text-xs text-slate-500">5m</span>
            </div>
            <div className="flex items-center space-x-3 p-3 bg-slate-900/30 rounded-lg hover:bg-slate-900/50 transition-colors">
              <div className="w-8 h-8 rounded-lg bg-violet-500/20 flex items-center justify-center">
                <GitBranch className="w-4 h-4 text-violet-400" />
              </div>
              <div className="flex-1">
                <div className="text-sm text-slate-300 font-medium">Mike Johnson</div>
                <div className="text-xs text-slate-400">created branch feature/audio-system</div>
              </div>
              <span className="text-xs text-slate-500">1h</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};