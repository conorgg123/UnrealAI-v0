import React, { useState } from 'react';
import { 
  Folder, 
  FolderOpen, 
  File, 
  FileText, 
  Image, 
  Music, 
  Video, 
  Code, 
  Settings,
  Plus,
  Search,
  MoreVertical,
  Download,
  Upload,
  Trash2,
  Package
} from 'lucide-react';

interface FileNode {
  id: string;
  name: string;
  type: 'folder' | 'file';
  extension?: string;
  size?: string;
  modified?: string;
  children?: FileNode[];
  isExpanded?: boolean;
}

const gameFiles: FileNode[] = [
  {
    id: 'workspace',
    name: 'Workspace',
    type: 'folder',
    isExpanded: true,
    children: [
      {
        id: 'assets',
        name: 'Assets',
        type: 'folder',
        isExpanded: true,
        children: [
          {
            id: 'models',
            name: 'Models',
            type: 'folder',
            children: [
              { id: 'character.fbx', name: 'character.fbx', type: 'file', extension: 'fbx', size: '2.4 MB' },
              { id: 'environment.obj', name: 'environment.obj', type: 'file', extension: 'obj', size: '1.8 MB' }
            ]
          },
          {
            id: 'textures',
            name: 'Textures',
            type: 'folder',
            children: [
              { id: 'diffuse.png', name: 'diffuse.png', type: 'file', extension: 'png', size: '512 KB' },
              { id: 'normal.png', name: 'normal.png', type: 'file', extension: 'png', size: '256 KB' }
            ]
          },
          {
            id: 'animations',
            name: 'Animations',
            type: 'folder',
            children: [
              { id: 'walk.anim', name: 'walk.anim', type: 'file', extension: 'anim', size: '128 KB' },
              { id: 'idle.anim', name: 'idle.anim', type: 'file', extension: 'anim', size: '64 KB' }
            ]
          },
          {
            id: 'audio',
            name: 'Audio',
            type: 'folder',
            children: [
              { id: 'bgm.mp3', name: 'bgm.mp3', type: 'file', extension: 'mp3', size: '3.2 MB' },
              { id: 'sfx.wav', name: 'sfx.wav', type: 'file', extension: 'wav', size: '256 KB' }
            ]
          }
        ]
      },
      {
        id: 'scripts',
        name: 'Scripts',
        type: 'folder',
        isExpanded: true,
        children: [
          { id: 'player.lua', name: 'Player.lua', type: 'file', extension: 'lua', size: '4.2 KB' },
          { id: 'gamemanager.lua', name: 'GameManager.lua', type: 'file', extension: 'lua', size: '8.1 KB' },
          { id: 'ui.lua', name: 'UI.lua', type: 'file', extension: 'lua', size: '2.8 KB' }
        ]
      },
      {
        id: 'scenes',
        name: 'Scenes',
        type: 'folder',
        children: [
          { id: 'main.scene', name: 'Main.scene', type: 'file', extension: 'scene', size: '1.2 MB' },
          { id: 'menu.scene', name: 'Menu.scene', type: 'file', extension: 'scene', size: '512 KB' }
        ]
      }
    ]
  },
  {
    id: 'services',
    name: 'Services',
    type: 'folder',
    isExpanded: true,
    children: [
      { id: 'camera', name: 'Camera', type: 'folder' },
      { id: 'terrain', name: 'Terrain', type: 'folder' },
      { id: 'lighting', name: 'Lighting', type: 'folder' },
      { id: 'players', name: 'Players', type: 'folder' },
      { id: 'replicatedstorage', name: 'ReplicatedStorage', type: 'folder' },
      { id: 'serverstorage', name: 'ServerStorage', type: 'folder' }
    ]
  }
];

export const FileExplorer: React.FC = () => {
  const [files, setFiles] = useState<FileNode[]>(gameFiles);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const getFileIcon = (node: FileNode) => {
    if (node.type === 'folder') {
      return node.isExpanded ? <FolderOpen className="w-4 h-4" /> : <Folder className="w-4 h-4" />;
    }
    
    switch (node.extension) {
      case 'lua':
      case 'js':
      case 'ts':
        return <Code className="w-4 h-4 text-blue-400" />;
      case 'png':
      case 'jpg':
      case 'jpeg':
        return <Image className="w-4 h-4 text-green-400" />;
      case 'mp3':
      case 'wav':
        return <Music className="w-4 h-4 text-purple-400" />;
      case 'mp4':
      case 'avi':
        return <Video className="w-4 h-4 text-red-400" />;
      case 'scene':
        return <Settings className="w-4 h-4 text-yellow-400" />;
      default:
        return <File className="w-4 h-4 text-slate-400" />;
    }
  };

  const toggleFolder = (nodeId: string) => {
    const updateNode = (nodes: FileNode[]): FileNode[] => {
      return nodes.map(node => {
        if (node.id === nodeId && node.type === 'folder') {
          return { ...node, isExpanded: !node.isExpanded };
        }
        if (node.children) {
          return { ...node, children: updateNode(node.children) };
        }
        return node;
      });
    };
    
    setFiles(updateNode(files));
  };

  const renderFileTree = (nodes: FileNode[], depth = 0) => {
    return nodes.map(node => (
      <div key={node.id}>
        <div
          className={`flex items-center space-x-2 p-2 hover:bg-slate-700/50 cursor-pointer rounded-lg transition-colors ${
            selectedFile === node.id ? 'bg-slate-700' : ''
          }`}
          style={{ paddingLeft: `${depth * 16 + 8}px` }}
          onClick={() => {
            if (node.type === 'folder') {
              toggleFolder(node.id);
            } else {
              setSelectedFile(node.id);
            }
          }}
        >
          {getFileIcon(node)}
          <span className="text-sm text-slate-200 flex-1">{node.name}</span>
          {node.size && (
            <span className="text-xs text-slate-400">{node.size}</span>
          )}
          {node.type === 'file' && (
            <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-600 rounded transition-all">
              <MoreVertical className="w-3 h-3" />
            </button>
          )}
        </div>
        {node.type === 'folder' && node.isExpanded && node.children && (
          <div>
            {renderFileTree(node.children, depth + 1)}
          </div>
        )}
      </div>
    ));
  };

  return (
    <div className="bg-gradient-to-br from-slate-900/60 to-slate-800/40 border border-slate-700/50 rounded-2xl overflow-hidden shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-700/50 bg-slate-900/50">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center">
            <Package className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Project Explorer</h3>
            <p className="text-xs text-slate-400">Asset Management</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-white">
            <Upload className="w-4 h-4" />
          </button>
          <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-white">
            <Plus className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="p-4 border-b border-slate-700/50 bg-slate-800/30">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-violet-500 focus:bg-slate-700 transition-all duration-300"
          />
        </div>
      </div>

      {/* File Tree */}
      <div className="p-2 max-h-96 overflow-y-auto">
        <div className="space-y-1 group">
          {renderFileTree(files)}
        </div>
      </div>

      {/* File Actions */}
      {selectedFile && (
        <div className="p-4 border-t border-slate-700/50 bg-slate-900/50">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-violet-400" />
              <span className="text-sm font-medium text-slate-300">{selectedFile}</span>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-white">
                <Download className="w-4 h-4" />
              </button>
              <button className="p-2 hover:bg-slate-700/50 rounded-lg transition-colors text-slate-400 hover:text-red-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};