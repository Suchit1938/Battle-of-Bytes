import { useState, useEffect } from 'react';
import { 
  LogOut, 
  User, 
  Activity, 
  ChevronDown,
  Shield,
  Battery,
  Thermometer,
  MapPin,
  Gauge,
  Wifi,
  WifiOff,
  AlertTriangle,
  CheckCircle,
  Cpu,
  HardDrive,
  Sun,
  Moon
} from 'lucide-react';

interface HeaderBarProps {
  onLogout: () => void;
}

interface TelemetryData {
  battery: number;
  temperature: number;
  position: { x: number; y: number };
  speed: number;
  cpuUsage: number;
  memoryUsage: number;
  isConnected: boolean;
  signalStrength: number;
  systemHealth: 'excellent' | 'good' | 'warning' | 'critical';
}

// Mini Progress Bar Component
const MiniProgress = ({ value, className = '', color = 'blue' }: { value: number; className?: string; color?: string }) => {
  const colorClasses = {
    blue: 'bg-blue-500',
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500',
    purple: 'bg-purple-500'
  };

  return (
    <div className={`w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 ${className}`}>
      <div 
        className={`h-full rounded-full transition-all duration-300 ${colorClasses[color as keyof typeof colorClasses]}`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
};

export function HeaderBar({ onLogout }: HeaderBarProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [currentUser, setCurrentUser] = useState<string>('');
  const [userRole, setUserRole] = useState<string>('');
  const [telemetry, setTelemetry] = useState<TelemetryData>({
    battery: 82,
    temperature: 36.5,
    position: { x: 20, y: 45 },
    speed: 2.3,
    cpuUsage: 45,
    memoryUsage: 68,
    isConnected: true,
    signalStrength: 85,
    systemHealth: 'good'
  });

  // Get current user info from localStorage and initialize theme
  useEffect(() => {
    const savedSession = localStorage.getItem('polo_dashboard_session');
    if (savedSession) {
      try {
        const sessionData = JSON.parse(savedSession);
        setCurrentUser(sessionData.username || 'operator');
        setUserRole(sessionData.role === 'admin' ? 'Administrator' : 'Operator');
      } catch (error) {
        setCurrentUser('operator');
        setUserRole('Operator');
      }
    }

    // Load theme preference
    const savedTheme = localStorage.getItem('polo_dashboard_theme') as 'light' | 'dark' || 'light';
    setTheme(savedTheme);
    
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  // Simulate real-time telemetry updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (telemetry.isConnected) {
        setTelemetry(prev => ({
          ...prev,
          battery: Math.max(0, prev.battery - Math.random() * 0.1),
          temperature: 36.5 + (Math.random() - 0.5) * 3,
          position: {
            x: prev.position.x + (Math.random() - 0.5) * 2,
            y: prev.position.y + (Math.random() - 0.5) * 2
          },
          speed: Math.max(0, prev.speed + (Math.random() - 0.5) * 0.8),
          cpuUsage: Math.max(0, Math.min(100, prev.cpuUsage + (Math.random() - 0.5) * 10)),
          memoryUsage: Math.max(0, Math.min(100, prev.memoryUsage + (Math.random() - 0.5) * 5)),
          signalStrength: Math.max(0, Math.min(100, prev.signalStrength + (Math.random() - 0.5) * 10)),
          systemHealth: prev.battery < 20 || prev.temperature > 45 ? 'critical' : 
                       prev.battery < 40 || prev.temperature > 40 ? 'warning' : 
                       prev.cpuUsage > 80 ? 'warning' : 'good'
        }));
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [telemetry.isConnected]);

  const handleThemeToggle = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('polo_dashboard_theme', newTheme);
    
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleConnectionToggle = () => {
    setTelemetry(prev => ({
      ...prev,
      isConnected: !prev.isConnected,
      speed: !prev.isConnected ? Math.random() * 2 : 0,
      signalStrength: !prev.isConnected ? Math.max(50, Math.random() * 50 + 50) : 0
    }));
  };

  const handleLogout = () => {
    // Clear stored authentication data
    localStorage.removeItem('polo_dashboard_auth');
    localStorage.removeItem('polo_dashboard_user_role');
    localStorage.removeItem('polo_dashboard_session');
    setShowUserMenu(false);
    onLogout();
  };

  const getBatteryColor = (level: number) => {
    if (level > 50) return 'green';
    if (level > 20) return 'yellow';
    return 'red';
  };

  const getSystemHealthColor = (health: string) => {
    switch (health) {
      case 'excellent': return 'text-green-600 dark:text-green-400';
      case 'good': return 'text-green-500 dark:text-green-400';
      case 'warning': return 'text-yellow-500 dark:text-yellow-400';
      case 'critical': return 'text-red-500 dark:text-red-400';
      default: return 'text-gray-500 dark:text-gray-400';
    }
  };

  const getSystemHealthIcon = (health: string) => {
    switch (health) {
      case 'excellent':
      case 'good':
        return <CheckCircle className="w-4 h-4" />;
      case 'warning':
      case 'critical':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <Activity className="w-4 h-4" />;
    }
  };

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left Section - Logo & Title */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                POLO Dashboard
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Robotics Control System
              </p>
            </div>
          </div>
        </div>

        {/* Center Section - Telemetry Data */}
        <div className="hidden lg:flex items-center space-x-6">
          {/* Connection Status with Toggle Button */}
          <div className="flex items-center space-x-3">
            <button
              onClick={handleConnectionToggle}
              className={`flex items-center space-x-2 px-3 py-2 rounded-lg border-2 transition-all duration-200 ${
                telemetry.isConnected 
                  ? 'bg-green-50 border-green-200 text-green-700 hover:bg-green-100 dark:bg-green-900/20 dark:border-green-700 dark:text-green-400 dark:hover:bg-green-900/30' 
                  : 'bg-red-50 border-red-200 text-red-700 hover:bg-red-100 dark:bg-red-900/20 dark:border-red-700 dark:text-red-400 dark:hover:bg-red-900/30'
              }`}
              title={telemetry.isConnected ? 'Click to disconnect' : 'Click to connect'}
            >
              <div className="flex items-center space-x-2">
                {telemetry.isConnected ? (
                  <div className="relative">
                    <Wifi className="w-5 h-5" strokeWidth={2} />
                  </div>
                ) : (
                  <div className="relative">
                    <WifiOff className="w-5 h-5" strokeWidth={2} />
                  </div>
                )}
                <div className="flex flex-col items-start">
                  <span className="text-sm font-semibold">
                    {telemetry.isConnected ? 'Connected' : 'Disconnected'}
                  </span>
                  {telemetry.isConnected && (
                    <span className="text-xs opacity-75">
                      Signal: {telemetry.signalStrength.toFixed(0)}%
                    </span>
                  )}
                </div>
              </div>
            </button>
          </div>

          {/* Battery */}
          <div className="flex items-center space-x-2">
            <Battery className="w-4 h-4 text-gray-500 dark:text-gray-400" strokeWidth={2} />
            <div className="flex flex-col">
              <div className="flex items-center space-x-2">
                <MiniProgress value={telemetry.battery} color={getBatteryColor(telemetry.battery)} className="w-8" />
                <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                  {telemetry.battery.toFixed(0)}%
                </span>
              </div>
            </div>
            {telemetry.battery < 20 && <AlertTriangle className="w-3 h-3 text-red-500 animate-pulse" strokeWidth={2} />}
          </div>

          {/* Temperature */}
          <div className="flex items-center space-x-2">
            <Thermometer className="w-4 h-4 text-gray-500 dark:text-gray-400" strokeWidth={2} />
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              {telemetry.temperature.toFixed(1)}°C
            </span>
            {telemetry.temperature > 45 && <AlertTriangle className="w-3 h-3 text-red-500 animate-pulse" strokeWidth={2} />}
          </div>

          {/* Position */}
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-gray-500 dark:text-gray-400" strokeWidth={2} />
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              {telemetry.position.x.toFixed(0)}, {telemetry.position.y.toFixed(0)}
            </span>
          </div>

          {/* Speed */}
          <div className="flex items-center space-x-2">
            <Gauge className="w-4 h-4 text-gray-500 dark:text-gray-400" strokeWidth={2} />
            <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
              {telemetry.speed.toFixed(1)} m/s
            </span>
          </div>

          {/* CPU Usage */}
          <div className="flex items-center space-x-2">
            <Cpu className="w-4 h-4 text-gray-500 dark:text-gray-400" strokeWidth={2} />
            <div className="flex items-center space-x-1">
              <MiniProgress value={telemetry.cpuUsage} color={telemetry.cpuUsage > 80 ? 'red' : telemetry.cpuUsage > 60 ? 'yellow' : 'green'} className="w-8" />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                {telemetry.cpuUsage.toFixed(0)}%
              </span>
            </div>
          </div>

          {/* Memory Usage */}
          <div className="flex items-center space-x-2">
            <HardDrive className="w-4 h-4 text-gray-500 dark:text-gray-400" strokeWidth={2} />
            <div className="flex items-center space-x-1">
              <MiniProgress value={telemetry.memoryUsage} color={telemetry.memoryUsage > 80 ? 'red' : telemetry.memoryUsage > 60 ? 'yellow' : 'purple'} className="w-8" />
              <span className="text-xs font-medium text-gray-600 dark:text-gray-300">
                {telemetry.memoryUsage.toFixed(0)}%
              </span>
            </div>
          </div>

          {/* System Health */}
          <div className={`flex items-center space-x-2 px-2 py-1 rounded-md bg-gray-50 dark:bg-gray-700/50`}>
            <div className={getSystemHealthColor(telemetry.systemHealth)}>
              {getSystemHealthIcon(telemetry.systemHealth)}
            </div>
            <span className={`text-xs font-medium capitalize ${getSystemHealthColor(telemetry.systemHealth)}`}>
              {telemetry.systemHealth}
            </span>
          </div>
        </div>

        {/* Right Section - Controls */}
        <div className="flex items-center space-x-3">
          {/* Theme Toggle Button */}
          <button
            onClick={handleThemeToggle}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 group"
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            <div className="relative">
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors duration-200" strokeWidth={2} />
              ) : (
                <Sun className="w-5 h-5 text-gray-600 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-gray-100 transition-colors duration-200" strokeWidth={2} />
              )}
            </div>
          </button>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <div className="flex items-center space-x-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  userRole === 'Administrator' ? 'bg-gradient-to-br from-purple-500 to-pink-600' : 'bg-gradient-to-br from-blue-500 to-indigo-600'
                }`}>
                  {userRole === 'Administrator' ? (
                    <Shield className="w-4 h-4 text-white" strokeWidth={2} />
                  ) : (
                    <User className="w-4 h-4 text-white" strokeWidth={2} />
                  )}
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100 capitalize">
                    {currentUser}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {userRole}
                  </div>
                </div>
              </div>
              <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${showUserMenu ? 'rotate-180' : ''}`} strokeWidth={2} />
            </button>

            {/* User Dropdown Menu */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50">
                <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                  <div>
                    <div className="text-sm font-medium text-gray-900 dark:text-gray-100 capitalize">
                      {currentUser}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {userRole}
                    </div>
                  </div>
                </div>

                {/* Theme Toggle in Menu */}
                <div className="py-1">
                  <button
                    onClick={handleThemeToggle}
                    className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center space-x-3 transition-colors duration-200"
                  >
                    {theme === 'light' ? (
                      <Moon className="w-4 h-4" strokeWidth={2} />
                    ) : (
                      <Sun className="w-4 h-4" strokeWidth={2} />
                    )}
                    <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
                  </button>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 py-1">
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center space-x-3 transition-colors duration-200"
                  >
                    <LogOut className="w-4 h-4" strokeWidth={2} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Telemetry Bar */}
      <div className="lg:hidden px-4 pb-3 border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between mb-2">
          <button
            onClick={handleConnectionToggle}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200 ${
              telemetry.isConnected 
                ? 'bg-green-100 text-green-700 border border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-700' 
                : 'bg-red-100 text-red-700 border border-red-200 dark:bg-red-900/20 dark:text-red-400 dark:border-red-700'
            }`}
          >
            {telemetry.isConnected ? (
              <Wifi className="w-4 h-4" strokeWidth={2} />
            ) : (
              <WifiOff className="w-4 h-4" strokeWidth={2} />
            )}
            <span>{telemetry.isConnected ? 'Connected' : 'Disconnected'}</span>
          </button>
          
          {/* Mobile Theme Toggle */}
          <div className="flex items-center space-x-2">
            <button
              onClick={handleThemeToggle}
              className="p-1.5 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4 text-gray-600 dark:text-gray-300" strokeWidth={2} />
              ) : (
                <Sun className="w-4 h-4 text-gray-600 dark:text-gray-300" strokeWidth={2} />
              )}
            </button>
            
            <div className={`flex items-center space-x-2 px-2 py-1 rounded-md text-xs ${getSystemHealthColor(telemetry.systemHealth)}`}>
              {getSystemHealthIcon(telemetry.systemHealth)}
              <span className="capitalize">{telemetry.systemHealth}</span>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-4 gap-4 text-xs">
          <div className="flex items-center space-x-1">
            <Battery className="w-3 h-3 text-gray-500" strokeWidth={2} />
            <span className="text-gray-600 dark:text-gray-300">{telemetry.battery.toFixed(0)}%</span>
          </div>
          <div className="flex items-center space-x-1">
            <Thermometer className="w-3 h-3 text-gray-500" strokeWidth={2} />
            <span className="text-gray-600 dark:text-gray-300">{telemetry.temperature.toFixed(1)}°C</span>
          </div>
          <div className="flex items-center space-x-1">
            <Gauge className="w-3 h-3 text-gray-500" strokeWidth={2} />
            <span className="text-gray-600 dark:text-gray-300">{telemetry.speed.toFixed(1)} m/s</span>
          </div>
          <div className="flex items-center space-x-1">
            <Cpu className="w-3 h-3 text-gray-500" strokeWidth={2} />
            <span className="text-gray-600 dark:text-gray-300">{telemetry.cpuUsage.toFixed(0)}%</span>
          </div>
        </div>
      </div>

      {/* Click outside to close menu */}
      {showUserMenu && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowUserMenu(false)}
        />
      )}
    </header>
  );
}
