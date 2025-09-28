import { useState, useRef, useEffect } from 'react';
import { 
  Maximize2,  
  Camera, 
  CameraOff,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Square,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Settings,
  X
} from 'lucide-react';

// Custom Card Components
interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div className={`rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm ${className}`}>
      {children}
    </div>
  );
};

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

const CardHeader = ({ children, className = '' }: CardHeaderProps) => {
  return (
    <div className={`flex flex-col space-y-1.5 p-6 pb-4 ${className}`}>
      {children}
    </div>
  );
};

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}

const CardTitle = ({ children, className = '' }: CardTitleProps) => {
  return (
    <h3 className={`text-lg font-semibold leading-none tracking-tight text-gray-900 dark:text-gray-100 ${className}`}>
      {children}
    </h3>
  );
};

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

const CardContent = ({ children, className = '' }: CardContentProps) => {
  return (
    <div className={`p-6 pt-0 ${className}`}>
      {children}
    </div>
  );
};

// Custom Button Component
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'ghost' | 'secondary';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const Button = ({ children, variant = 'default', size = 'md', onClick, disabled = false, className = '' }: ButtonProps) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    default: 'bg-blue-600 text-white hover:bg-blue-700 border border-blue-600',
    outline: 'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700',
    ghost: 'text-gray-900 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-800',
    secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600'
  };
  
  const sizeClasses = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 py-2',
    lg: 'h-12 px-6 py-3 text-lg',
    icon: 'h-10 w-10'
  };
  
  return (
    <button 
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export function CameraFeed() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [controlsTimeout, setControlsTimeout] = useState<ReturnType<typeof setTimeout> | null>(null);
  const [cameraSettings, setCameraSettings] = useState({
    zoom: 1,
    panX: 0,
    panY: 0,
    rotation: 0
  });
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isCameraOn && videoRef.current) {
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(err => {
          console.error("Error accessing camera:", err);
          setIsCameraOn(false);
        });
    } else if (!isCameraOn && videoRef.current) {
      const stream = videoRef.current.srcObject as MediaStream;
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
        videoRef.current.srcObject = null;
      }
    }
  }, [isCameraOn]);

  // Handle mouse movement to show/hide controls in fullscreen
  useEffect(() => {
    if (!isFullscreen) return;

    const handleMouseMove = () => {
      setShowControls(true);
      
      if (controlsTimeout) {
        clearTimeout(controlsTimeout);
      }
      
      const timeout = setTimeout(() => {
        setShowControls(false);
      }, 3000); // Hide after 3 seconds of inactivity
      
      setControlsTimeout(timeout);
    };

    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
      }
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('keydown', handleKeyPress);
    
    // Initial timeout
    handleMouseMove();

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('keydown', handleKeyPress);
      if (controlsTimeout) clearTimeout(controlsTimeout);
    };
  }, [isFullscreen, controlsTimeout]);

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    setShowControls(true);
  };

  const toggleCamera = () => {
    setIsCameraOn(!isCameraOn);
  };

  const handleCameraControl = (action: string) => {
    console.log(`Camera control: ${action}`);
    
    setCameraSettings(prev => {
      switch (action) {
        case 'pan-up':
          return { ...prev, panY: Math.max(-50, prev.panY - 5) };
        case 'pan-down':
          return { ...prev, panY: Math.min(50, prev.panY + 5) };
        case 'pan-left':
          return { ...prev, panX: Math.max(-50, prev.panX - 5) };
        case 'pan-right':
          return { ...prev, panX: Math.min(50, prev.panX + 5) };
        case 'zoom-in':
          return { ...prev, zoom: Math.min(3, prev.zoom + 0.1) };
        case 'zoom-out':
          return { ...prev, zoom: Math.max(0.5, prev.zoom - 0.1) };
        case 'rotate':
          return { ...prev, rotation: (prev.rotation + 90) % 360 };
        case 'center':
          return { zoom: 1, panX: 0, panY: 0, rotation: 0 };
        default:
          return prev;
      }
    });
  };

  const videoStyle = {
    transform: `scale(${cameraSettings.zoom}) translate(${cameraSettings.panX}px, ${cameraSettings.panY}px) rotate(${cameraSettings.rotation}deg)`
  };

  // Fullscreen Controls Component
  const FullscreenControls = () => (
    <div 
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        showControls ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/70 to-transparent p-4">
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <Camera className="w-5 h-5" />
            <span className="font-medium">Camera Feed - Fullscreen</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleFullscreen}
            className="text-white hover:bg-white/20"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Camera Info Overlay */}
      {isCameraOn && (
        <div className="absolute top-16 left-4 bg-black/70 text-white px-3 py-2 rounded-lg text-sm font-mono">
          Zoom: {cameraSettings.zoom.toFixed(1)}x | 
          Pan: {cameraSettings.panX}, {cameraSettings.panY} | 
          Rot: {cameraSettings.rotation}°
        </div>
      )}

      {/* Bottom Controls Panel */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {/* Quick Controls */}
          <div className="flex justify-center gap-4">
            <Button
              variant="ghost"
              size="lg"
              onClick={toggleCamera}
              className="text-white hover:bg-white/20 h-12 px-6"
            >
              {isCameraOn ? <CameraOff className="w-5 h-5 mr-2" /> : <Camera className="w-5 h-5 mr-2" />}
              {isCameraOn ? 'Turn Off' : 'Turn On'}
            </Button>
            
            <Button
              variant="ghost"
              size="lg"
              onClick={() => handleCameraControl('center')}
              className="text-white hover:bg-white/20 h-12 px-6"
              disabled={!isCameraOn}
            >
              <Square className="w-5 h-5 mr-2" />
              Reset
            </Button>
          </div>

          {/* Pan Controls */}
          <div className="flex justify-center">
            <div className="grid grid-cols-3 gap-3">
              <div></div>
              <Button 
                variant="ghost"
                size="lg"
                onClick={() => handleCameraControl('pan-up')}
                className="text-white hover:bg-white/20 h-12 w-12"
                disabled={!isCameraOn}
              >
                <ArrowUp className="w-5 h-5" />
              </Button>
              <div></div>
              
              <Button 
                variant="ghost"
                size="lg"
                onClick={() => handleCameraControl('pan-left')}
                className="text-white hover:bg-white/20 h-12 w-12"
                disabled={!isCameraOn}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              
              <Button 
                variant="ghost"
                size="lg"
                onClick={() => handleCameraControl('center')}
                className="text-white hover:bg-white/20 h-12 w-12"
                disabled={!isCameraOn}
              >
                <Square className="w-5 h-5" />
              </Button>
              
              <Button 
                variant="ghost"
                size="lg"
                onClick={() => handleCameraControl('pan-right')}
                className="text-white hover:bg-white/20 h-12 w-12"
                disabled={!isCameraOn}
              >
                <ArrowRight className="w-5 h-5" />
              </Button>
              
              <div></div>
              <Button 
                variant="ghost"
                size="lg"
                onClick={() => handleCameraControl('pan-down')}
                className="text-white hover:bg-white/20 h-12 w-12"
                disabled={!isCameraOn}
              >
                <ArrowDown className="w-5 h-5" />
              </Button>
              <div></div>
            </div>
          </div>

          {/* Zoom and Rotation Controls */}
          <div className="flex justify-center gap-4">
            <Button
              variant="ghost"
              size="lg"
              onClick={() => handleCameraControl('zoom-out')}
              className="text-white hover:bg-white/20 h-12 px-4"
              disabled={!isCameraOn}
            >
              <ZoomOut className="w-5 h-5 mr-2" />
              Zoom Out
            </Button>
            
            <Button
              variant="ghost"
              size="lg"
              onClick={() => handleCameraControl('zoom-in')}
              className="text-white hover:bg-white/20 h-12 px-4"
              disabled={!isCameraOn}
            >
              <ZoomIn className="w-5 h-5 mr-2" />
              Zoom In
            </Button>
            
            <Button
              variant="ghost"
              size="lg"
              onClick={() => handleCameraControl('rotate')}
              className="text-white hover:bg-white/20 h-12 px-4"
              disabled={!isCameraOn}
            >
              <RotateCw className="w-5 h-5 mr-2" />
              Rotate
            </Button>
          </div>
        </div>
      </div>
    </div>
  );

  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-40 bg-black flex items-center justify-center">
        {/* Fullscreen Video */}
        <div className="relative w-full h-full flex items-center justify-center">
          {isCameraOn ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="max-w-full max-h-full object-contain transition-transform duration-200"
              style={videoStyle}
            />
          ) : (
            <div className="text-center text-gray-400">
              <Camera className="w-24 h-24 mx-auto mb-6 opacity-50" />
              <p className="text-2xl font-medium mb-2">Camera feed not available</p>
              <p className="text-lg opacity-75">Move mouse to show controls</p>
            </div>
          )}
        </div>
        
        <FullscreenControls />
      </div>
    );
  }

  return (
    <Card className="h-full dashboard-card">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="flex items-center gap-2">
          <Camera className="w-5 h-5" />
          Camera Feed
        </CardTitle>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={toggleCamera}>
            {isCameraOn ? <CameraOff className="w-4 h-4" /> : <Camera className="w-4 h-4" />}
          </Button>
          <Button variant="outline" size="sm" onClick={toggleFullscreen}>
            <Maximize2 className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="p-4 space-y-4">
        {/* Camera Display */}
        <div className="relative bg-gray-900 rounded-lg overflow-hidden shadow-inner" style={{ aspectRatio: '16/9' }}>
          {isCameraOn ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover transition-transform duration-200"
              style={videoStyle}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <div className="text-center">
                <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium">Camera feed not available</p>
                <p className="text-sm opacity-75">Click camera button to enable webcam</p>
              </div>
            </div>
          )}
          
          {/* Camera Info Overlay */}
          {isCameraOn && (
            <div className="absolute top-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs font-mono">
              Zoom: {cameraSettings.zoom.toFixed(1)}x | 
              Pan: {cameraSettings.panX}, {cameraSettings.panY} | 
              Rot: {cameraSettings.rotation}°
            </div>
          )}
        </div>

        {/* Robot Camera Controls */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300">
            <Settings className="w-4 h-4" />
            Camera Controls
          </div>
          
          {/* Pan Controls */}
          <div className="grid grid-cols-3 gap-2">
            <div></div>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleCameraControl('pan-up')}
              className="h-12 hover:bg-blue-50 hover:border-blue-300 dark:hover:bg-blue-900/20"
              disabled={!isCameraOn}
            >
              <ArrowUp className="w-4 h-4" />
            </Button>
            <div></div>
            
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleCameraControl('pan-left')}
              className="h-12 hover:bg-blue-50 hover:border-blue-300 dark:hover:bg-blue-900/20"
              disabled={!isCameraOn}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleCameraControl('center')}
              className="h-12 hover:bg-green-50 hover:border-green-300 dark:hover:bg-green-900/20"
              disabled={!isCameraOn}
            >
              <Square className="w-4 h-4" />
            </Button>
            
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleCameraControl('pan-right')}
              className="h-12 hover:bg-blue-50 hover:border-blue-300 dark:hover:bg-blue-900/20"
              disabled={!isCameraOn}
            >
              <ArrowRight className="w-4 h-4" />
            </Button>
            
            <div></div>
            <Button 
              size="sm" 
              variant="outline"
              onClick={() => handleCameraControl('pan-down')}
              className="h-12 hover:bg-blue-50 hover:border-blue-300 dark:hover:bg-blue-900/20"
              disabled={!isCameraOn}
            >
              <ArrowDown className="w-4 h-4" />
            </Button>
            <div></div>
          </div>

          {/* Zoom and Rotation Controls */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleCameraControl('zoom-in')}
              className="flex items-center gap-2 h-10 hover:bg-purple-50 hover:border-purple-300 dark:hover:bg-purple-900/20"
              disabled={!isCameraOn}
            >
              <ZoomIn className="w-4 h-4" />
              Zoom In
            </Button>
            
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleCameraControl('zoom-out')}
              className="flex items-center gap-2 h-10 hover:bg-purple-50 hover:border-purple-300 dark:hover:bg-purple-900/20"
              disabled={!isCameraOn}
            >
              <ZoomOut className="w-4 h-4" />
              Zoom Out
            </Button>
            
            <Button
              size="sm"
              variant="outline"
              onClick={() => handleCameraControl('rotate')}
              className="flex items-center gap-2 h-10 hover:bg-orange-50 hover:border-orange-300 dark:hover:bg-orange-900/20"
              disabled={!isCameraOn}
            >
              <RotateCw className="w-4 h-4" />
              Rotate
            </Button>
            
            <Button
              size="sm"
              variant="secondary"
              onClick={() => handleCameraControl('center')}
              className="flex items-center gap-2 h-10"
              disabled={!isCameraOn}
            >
              <Square className="w-4 h-4" />
              Reset
            </Button>
          </div>

          {/* Camera Status */}
          <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 pt-2 border-t border-gray-200 dark:border-gray-700">
            <span>Status:</span>
            <span className={`font-medium ${isCameraOn ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
              {isCameraOn ? 'Camera Active' : 'Camera Inactive'}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
