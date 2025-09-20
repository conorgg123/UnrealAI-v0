import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  Square, 
  RotateCcw, 
  Maximize, 
  Settings, 
  Camera, 
  Grid3X3,
  Move3D,
  ZoomIn,
  ZoomOut,
  Eye,
  EyeOff,
  Monitor,
  Layers,
  Target,
  Cpu,
  Activity,
  Gauge
} from 'lucide-react';

interface GameViewportProps {
  isPlaying: boolean;
  onPlayToggle: () => void;
  onStop: () => void;
  onReset: () => void;
}

export const GameViewport: React.FC<GameViewportProps> = ({
  isPlaying,
  onPlayToggle,
  onStop,
  onReset
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [viewMode, setViewMode] = useState<'3D' | '2D'>('3D');
  const [showGrid, setShowGrid] = useState(true);
  const [cameraPosition, setCameraPosition] = useState({ x: 0, y: 5, z: 10 });
  const [fps, setFps] = useState(60);
  const [frameCount, setFrameCount] = useState(0);

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let lastTime = 0;

    const animate = (currentTime: number) => {
      if (currentTime - lastTime >= 1000 / 60) { // 60 FPS
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw grid
        if (showGrid) {
          drawGrid(ctx, canvas.width, canvas.height);
        }
        
        // Draw simple 3D scene representation
        draw3DScene(ctx, canvas.width, canvas.height, frameCount);
        
        if (isPlaying) {
          setFrameCount(prev => prev + 1);
        }
        
        lastTime = currentTime;
      }
      
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isPlaying, showGrid, frameCount]);

  const drawGrid = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 1;
    
    const gridSize = 40;
    
    // Vertical lines
    for (let x = 0; x <= width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    
    // Horizontal lines
    for (let y = 0; y <= height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }
    
    // Center lines (stronger)
    ctx.strokeStyle = '#6B7280';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.stroke();
  };

  const draw3DScene = (ctx: CanvasRenderingContext2D, width: number, height: number, frame: number) => {
    const centerX = width / 2;
    const centerY = height / 2;
    
    // Draw a simple animated cube
    const cubeSize = 60;
    const rotation = frame * 0.02;
    
    // Cube vertices (simplified 2D projection)
    const cos = Math.cos(rotation);
    const sin = Math.sin(rotation);
    
    // Front face
    ctx.fillStyle = '#3B82F6';
    ctx.fillRect(
      centerX - cubeSize/2 + sin * 20,
      centerY - cubeSize/2 + cos * 10,
      cubeSize,
      cubeSize
    );
    
    // Top face (lighter)
    ctx.fillStyle = '#60A5FA';
    ctx.beginPath();
    ctx.moveTo(centerX - cubeSize/2 + sin * 20, centerY - cubeSize/2 + cos * 10);
    ctx.lineTo(centerX + cubeSize/2 + sin * 20, centerY - cubeSize/2 + cos * 10);
    ctx.lineTo(centerX + cubeSize/2 + sin * 40, centerY - cubeSize/2 + cos * 30);
    ctx.lineTo(centerX - cubeSize/2 + sin * 40, centerY - cubeSize/2 + cos * 30);
    ctx.closePath();
    ctx.fill();
    
    // Right face (darker)
    ctx.fillStyle = '#1E40AF';
    ctx.beginPath();
    ctx.moveTo(centerX + cubeSize/2 + sin * 20, centerY - cubeSize/2 + cos * 10);
    ctx.lineTo(centerX + cubeSize/2 + sin * 20, centerY + cubeSize/2 + cos * 10);
    ctx.lineTo(centerX + cubeSize/2 + sin * 40, centerY + cubeSize/2 + cos * 30);
    ctx.lineTo(centerX + cubeSize/2 + sin * 40, centerY - cubeSize/2 + cos * 30);
    ctx.closePath();
    ctx.fill();

    // Draw player representation
    ctx.fillStyle = '#10B981';
    ctx.beginPath();
    ctx.arc(
      centerX - 100 + Math.sin(frame * 0.05) * 50,
      centerY + 50,
      15,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Draw FPS counter
    ctx.fillStyle = '#F3F4F6';
    ctx.font = '14px monospace';
    ctx.fillText(`FPS: ${fps}`, 10, 25);
    ctx.fillText(`Frame: ${frameCount}`, 10, 45);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl">
      {/* Viewport Header */}
      <div className="flex items-center justify-between p-4 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700/50">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-2 mr-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-blue-500 to-violet-500 flex items-center justify-center">
              <Monitor className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-white text-sm">Game Viewport</h3>
              <p className="text-xs text-slate-400">Real-time Preview</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <button
              onClick={onPlayToggle}
              className={`p-2.5 rounded-xl transition-all duration-300 shadow-lg ${
                isPlaying 
                  ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-red-500/25' 
                  : 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-emerald-500/25'
              }`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={onStop}
              className="p-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-300 border border-slate-600"
            >
              <Square className="w-4 h-4" />
            </button>
            <button
              onClick={onReset}
              className="p-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-300 border border-slate-600"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          
          <div className="h-6 w-px bg-slate-600" />
          
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setShowGrid(!showGrid)}
              className={`p-2.5 rounded-xl transition-all duration-300 ${
                showGrid 
                  ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-lg shadow-blue-500/25' 
                  : 'bg-slate-700 hover:bg-slate-600 text-white border border-slate-600'
              }`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
            <button className="p-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-300 border border-slate-600">
              <Camera className="w-4 h-4" />
            </button>
            <button className="p-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-300 border border-slate-600">
              <Move3D className="w-4 h-4" />
            </button>
            <button className="p-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-300 border border-slate-600">
              <Layers className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <select 
              value={viewMode}
              onChange={(e) => setViewMode(e.target.value as '3D' | '2D')}
              className="bg-slate-800 text-white text-sm rounded-lg px-3 py-2 border border-slate-600 focus:border-violet-500 focus:outline-none transition-colors"
            >
              <option value="3D">3D View</option>
              <option value="2D">2D View</option>
            </select>
            
            <div className="flex items-center space-x-1 px-3 py-2 bg-slate-800 rounded-lg border border-slate-600">
              <Target className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-slate-300">1:1</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <button className="p-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-300 border border-slate-600">
              <ZoomIn className="w-4 h-4" />
            </button>
            <button className="p-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-300 border border-slate-600">
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>
          
          <div className="h-6 w-px bg-slate-600" />
          
          <button className="p-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-300 border border-slate-600">
            <Maximize className="w-4 h-4" />
          </button>
          <button className="p-2.5 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-all duration-300 border border-slate-600">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Game Canvas */}
      <div className="relative bg-gradient-to-b from-slate-800 to-slate-900">
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          className="w-full h-[600px] bg-gradient-to-b from-slate-800 to-slate-900"
        />
        
        {/* Enhanced Overlay Info */}
        <div className="absolute top-4 right-4 space-y-3">
          {/* Performance Stats */}
          <div className="bg-slate-900/80 backdrop-blur-md rounded-xl p-4 text-white text-sm border border-slate-700/50 shadow-xl">
            <div className="flex items-center space-x-2 mb-3">
              <Activity className="w-4 h-4 text-blue-400" />
              <span className="font-semibold text-blue-400">Performance</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">FPS:</span>
                <span className="font-mono text-emerald-400">{fps}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Frame:</span>
                <span className="font-mono text-slate-300">{frameCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Memory:</span>
                <span className="font-mono text-amber-400">2.1GB</span>
              </div>
            </div>
          </div>
          
          {/* Camera Info */}
          <div className="bg-slate-900/80 backdrop-blur-md rounded-xl p-4 text-white text-sm border border-slate-700/50 shadow-xl">
            <div className="flex items-center space-x-2 mb-3">
              <Camera className="w-4 h-4 text-violet-400" />
              <span className="font-semibold text-violet-400">Camera</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Position:</span>
                <span className="font-mono text-slate-300">
                  ({cameraPosition.x}, {cameraPosition.y}, {cameraPosition.z})
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Mode:</span>
                <span className="font-mono text-slate-300">{viewMode}</span>
              </div>
            </div>
          </div>
          
          {/* Status Indicator */}
          <div className="bg-slate-900/80 backdrop-blur-md rounded-xl p-4 text-white text-sm border border-slate-700/50 shadow-xl">
            <div className={`flex items-center space-x-3 ${isPlaying ? 'text-emerald-400' : 'text-red-400'}`}>
              <div className="relative">
                <div className={`w-3 h-3 rounded-full ${isPlaying ? 'bg-emerald-400' : 'bg-red-400'}`} />
                {isPlaying && (
                  <div className="absolute inset-0 w-3 h-3 rounded-full bg-emerald-400 animate-ping opacity-75" />
                )}
              </div>
              <span className="font-semibold">{isPlaying ? 'Engine Running' : 'Engine Stopped'}</span>
            </div>
          </div>
        </div>
        
        {/* Bottom Status Bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-sm border-t border-slate-700/50 p-3">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Cpu className="w-4 h-4 text-blue-400" />
                <span className="text-slate-400">CPU: 45%</span>
              </div>
              <div className="flex items-center space-x-2">
                <Gauge className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-400">GPU: 62%</span>
              </div>
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-amber-400" />
                <span className="text-slate-400">Draw Calls: 1,247</span>
              </div>
            </div>
            <div className="text-slate-400">
              Resolution: 1920x1080 • Viewport: 800x600
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};