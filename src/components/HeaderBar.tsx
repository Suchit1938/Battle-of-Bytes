import { useState, useEffect } from 'react';
import { 
  Settings, 
  Wifi, 
  WifiOff,
  Battery,
  Thermometer,
  MapPin,
  Gauge,
  Activity,
  AlertTriangle,
  Sun,
  Moon
} from 'lucide-react';

interface TelemetryData {
  battery: number;
  temperature: number;
  position: { x: number; y: number };
  speed: number;
  isConnected: boolean;
}

// Custom Badge Component
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'destructive';
  className?: string;
}

const Badge = ({ children, variant = 'default', className = '' }: BadgeProps) => {
  const baseClasses = 'inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium transition-all duration-200';
  const variantClasses = {
    default: 'bg-blue-100 text-blue-800 border border-blue-300 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-700',
    destructive: 'bg-red-100 text-red-800 border border-red-300 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-700'
  };
  
  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
};

// Custom Button Component
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'icon';
  onClick?: () => void;
  className?: string;
}

const Button = ({ children, variant = 'default', size = 'md', onClick, className = '' }: ButtonProps) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    default: 'bg-blue-600 text-white hover:bg-blue-700 border border-blue-600',
    outline: 'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700',
    ghost: 'text-gray-900 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-800'
  };
  
  const sizeClasses = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 py-2',
    icon: 'h-10 w-10'
  };
  
  return (
    <button 
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

// Custom Progress Component
interface ProgressProps {
  value: number;
  className?: string;
}

const Progress = ({ value, className = '' }: ProgressProps) => {
  const clampedValue = Math.min(100, Math.max(0, value));
  
  return (
    <div className={`w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden ${className}`}>
      <div 
        className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-300 ease-out"
        style={{ width: `${clampedValue}%` }}
      />
    </div>
  );
};

export function HeaderBar() {
  const [telemetry, setTelemetry] = useState<TelemetryData>({
    battery: 82,
    temperature: 36.5,
    position: { x: 20, y: 45 },
    speed: 0,
    isConnected: false
  });

  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Simulate real-time telemetry updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (telemetry.isConnected) {
        setTelemetry(prev => ({
          ...prev,
          battery: Math.max(0, prev.battery - Math.random() * 0.1),
          temperature: 36.5 + (Math.random() - 0.5) * 2,
          position: {
            x: prev.position.x + (Math.random() - 0.5) * 2,
            y: prev.position.y + (Math.random() - 0.5) * 2
          },
          speed: Math.max(0, prev.speed + (Math.random() - 0.5) * 0.5)
        }));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [telemetry.isConnected]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isSettingsOpen) {
        const target = event.target as Element;
        if (!target.closest('.settings-dropdown')) {
          setIsSettingsOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSettingsOpen]);

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const getBatteryColor = (level: number) => {
    if (level > 50) return 'text-green-600 bg-green-50 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-700';
    if (level > 20) return 'text-yellow-600 bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-700';
    return 'text-red-600 bg-red-50 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-700';
  };

  const getTemperatureColor = (temp: number) => {
    if (temp > 40) return 'text-red-600 bg-red-50 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-700';
    if (temp > 35) return 'text-yellow-600 bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-700';
    return 'text-blue-600 bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-700';
  };

  const getSpeedColor = (speed: number) => {
    if (speed > 3) return 'text-red-600 bg-red-50 border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-700';
    if (speed > 1) return 'text-orange-600 bg-orange-50 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-700';
    return 'text-purple-600 bg-purple-50 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-700';
  };

  const handleConnectionToggle = () => {
    setTelemetry(prev => ({
      ...prev,
      isConnected: !prev.isConnected,
      speed: !prev.isConnected ? Math.random() * 2 : 0
    }));
  };

  const handleThemeToggle = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
    setIsSettingsOpen(false);
  };

  return (
    <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between p-4 bg-gradient-to-r from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      {/* Title and Connection Status */}
      <div className="flex items-center gap-4 mb-4 lg:mb-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              POLO Dashboard
            </h1>
          </div>
        </div>
        
        <Badge 
          variant={telemetry.isConnected ? "default" : "destructive"}
          className={`flex items-center gap-2 px-3 py-1.5 ${
            telemetry.isConnected 
              ? 'bg-green-100 text-green-800 border-green-300 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-700' 
              : 'bg-red-100 text-red-800 border-red-300 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-700'
          }`}
        >
          {telemetry.isConnected ? <Wifi className="w-4 h-4" /> : <WifiOff className="w-4 h-4" />}
          {telemetry.isConnected ? "Connected" : "Disconnected"}
        </Badge>
      </div>

      {/* Telemetry Data */}
      <div className="flex flex-wrap items-center gap-3 lg:gap-4 mb-4 lg:mb-0">
        {/* Battery */}
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200 hover:shadow-md ${getBatteryColor(telemetry.battery)}`}>
          <Battery className="w-4 h-4" />
          <div className="flex flex-col">
            <span className="text-xs font-medium">Battery</span>
            <div className="flex items-center gap-2">
              <Progress 
                value={telemetry.battery} 
                className="h-1.5 w-12" 
              />
              <span className="text-xs font-semibold">{telemetry.battery.toFixed(0)}%</span>
            </div>
          </div>
          {telemetry.battery < 20 && <AlertTriangle className="w-3 h-3 animate-pulse" />}
        </div>

        {/* Temperature */}
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200 hover:shadow-md ${getTemperatureColor(telemetry.temperature)}`}>
          <Thermometer className="w-4 h-4" />
          <div className="flex flex-col">
            <span className="text-xs font-medium">Temp</span>
            <span className="text-sm font-semibold">{telemetry.temperature.toFixed(1)}°C</span>
          </div>
          {telemetry.temperature > 40 && <AlertTriangle className="w-3 h-3 animate-pulse" />}
        </div>

        {/* Position */}
        <div className="flex items-center gap-2 px-3 py-2 rounded-lg border bg-green-50 text-green-600 border-green-200 transition-all duration-200 hover:shadow-md hover:bg-green-100 dark:bg-green-900/20 dark:text-green-400 dark:border-green-700 dark:hover:bg-green-900/30">
          <MapPin className="w-4 h-4" />
          <div className="flex flex-col">
            <span className="text-xs font-medium">Position</span>
            <span className="text-sm font-semibold">
              {telemetry.position.x.toFixed(0)}, {telemetry.position.y.toFixed(0)}
            </span>
          </div>
        </div>

        {/* Speed */}
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200 hover:shadow-md ${getSpeedColor(telemetry.speed)}`}>
          <Gauge className="w-4 h-4" />
          <div className="flex flex-col">
            <span className="text-xs font-medium">Speed</span>
            <span className="text-sm font-semibold">{telemetry.speed.toFixed(1)} m/s</span>
          </div>
        </div>

        {/* System Status */}
        <div className={`flex items-center gap-2 px-3 py-2 rounded-lg border transition-all duration-200 hover:shadow-md ${
          telemetry.isConnected 
            ? 'bg-green-50 text-green-600 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-700' 
            : 'bg-gray-50 text-gray-500 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            telemetry.isConnected ? 'bg-green-400 animate-pulse' : 'bg-gray-400'
          }`} />
          <div className="flex flex-col">
            <span className="text-xs font-medium">Status</span>
            <span className="text-sm font-semibold">
              {telemetry.isConnected ? 'Active' : 'Standby'}
            </span>
          </div>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="flex items-center gap-2 relative">
        <Button
          variant="outline"
          size="sm"
          onClick={handleConnectionToggle}
          className={`transition-all duration-200 ${
            telemetry.isConnected 
              ? 'hover:bg-red-50 hover:text-red-600 hover:border-red-300 dark:hover:bg-red-900/20 dark:hover:text-red-400 dark:hover:border-red-600' 
              : 'hover:bg-green-50 hover:text-green-600 hover:border-green-300 dark:hover:bg-green-900/20 dark:hover:text-green-400 dark:hover:border-green-600'
          }`}
        >
          {telemetry.isConnected ? "Disconnect" : "Connect"}
        </Button>
        
        {/* Settings Dropdown */}
        <div className="relative settings-dropdown">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className={`hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 ${
              isSettingsOpen ? 'bg-gray-100 dark:bg-gray-800' : ''
            }`}
          >
            <Settings className={`w-4 h-4 transition-transform duration-200 ${
              isSettingsOpen ? 'rotate-45' : ''
            }`} />
          </Button>

          {/* Dropdown Menu */}
          {isSettingsOpen && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 transform opacity-100 scale-100 transition-all duration-200 animate-in slide-in-from-top-2">
              <div className="p-2">
                <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider border-b border-gray-100 dark:border-gray-700 mb-2">
                  Appearance
                </div>
                
                <button
                  onClick={handleThemeToggle}
                  className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-md transition-all duration-200"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-1.5 rounded-full transition-all duration-200 ${
                      theme === 'light' 
                        ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400' 
                        : 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400'
                    }`}>
                      {theme === 'light' ? (
                        <Sun className="w-4 h-4" />
                      ) : (
                        <Moon className="w-4 h-4" />
                      )}
                    </div>
                    <span className="font-medium">
                      {theme === 'light' ? 'Light Mode' : 'Dark Mode'}
                    </span>
                  </div>
                  
                  {/* Toggle Switch */}
                  <div className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 ${
                    theme === 'dark' ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-600'
                  }`}>
                    <span
                      className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform duration-200 ${
                        theme === 'dark' ? 'translate-x-5' : 'translate-x-0.5'
                      }`}
                    />
                  </div>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
