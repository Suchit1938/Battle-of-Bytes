import { useState, useEffect } from 'react';
import { 
  User, 
  Lock, 
  Eye, 
  EyeOff, 
  Bot, 
  Shield, 
  Activity,
  Sun,
  Moon,
  ChevronRight,
  AlertCircle,
  
} from 'lucide-react';

// Custom Components (reusing the pattern from your existing code)
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}

const Button = ({ children, variant = 'default', size = 'md', onClick, disabled = false, className = '', type = 'button' }: ButtonProps) => {
  const baseClasses = 'inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    default: 'bg-blue-600 text-white hover:bg-blue-700 border border-blue-600',
    outline: 'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700',
    ghost: 'text-gray-900 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-800'
  };
  
  const sizeClasses = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 py-2',
    lg: 'h-12 px-6 py-3 text-lg'
  };
  
  return (
    <button 
      type={type}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
  className?: string;
  icon?: React.ReactNode;
}

const Input = ({ value, onChange, placeholder = '', type = 'text', disabled = false, className = '', icon }: InputProps) => {
  return (
    <div className="relative">
      {icon && (
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500">
          {icon}
        </div>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`flex h-12 w-full rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-4 py-3 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 dark:placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:ring-offset-gray-950 ${icon ? 'pl-10' : ''} ${className}`}
      />
    </div>
  );
};

interface LoginOption {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
  credentials: {
    username: string;
    password: string;
  };
}

interface LoginPageProps {
  onLogin: () => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [selectedLogin, setSelectedLogin] = useState<string | null>(null);
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const loginOptions: LoginOption[] = [
    {
      id: 'operator',
      title: 'Operator Login',
      description: 'Access robot control and monitoring systems',
      icon: <User className="w-8 h-8" />,
      color: 'blue',
      gradient: 'from-blue-500 to-indigo-600',
      credentials: {
        username: 'operator',
        password: 'polo2024'
      }
    },
    {
      id: 'admin',
      title: 'Administrator',
      description: 'Full system access and configuration',
      icon: <Shield className="w-8 h-8" />,
      color: 'purple',
      gradient: 'from-purple-500 to-pink-600',
      credentials: {
        username: 'admin',
        password: 'polo@admin'
      }
    }
  ];

  const handleThemeToggle = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleLoginSelect = (loginId: string) => {
    setSelectedLogin(loginId);
    setLoginError(null);
    setCredentials({ username: '', password: '' });
  };

  const handleBackToSelection = () => {
    setSelectedLogin(null);
    setCredentials({ username: '', password: '' });
    setLoginError(null);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError(null);

    const selectedOption = loginOptions.find(option => option.id === selectedLogin);
    
    // Simulate login process
    setTimeout(() => {
      // Check credentials
      if (selectedOption && 
          credentials.username === selectedOption.credentials.username && 
          credentials.password === selectedOption.credentials.password) {
        setIsLoading(false);
        onLogin(); // Successful login
      } else {
        setIsLoading(false);
        setLoginError('Invalid username or password. Please try again.');
      }
    }, 1000);
  };

//   const fillDemoCredentials = () => {
//     const selectedOption = loginOptions.find(option => option.id === selectedLogin);
//     if (selectedOption) {
//       setCredentials({
//         username: selectedOption.credentials.username,
//         password: selectedOption.credentials.password
//       });
//     }
//   };

  const selectedOption = loginOptions.find(option => option.id === selectedLogin);

  return (
    <div className="min-h-screen w-full flex bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Theme Toggle */}
      <div className="absolute top-6 right-6 z-10">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleThemeToggle}
          className="rounded-full w-10 h-10 hover:bg-white/20 dark:hover:bg-gray-800/20"
        >
          {theme === 'light' ? (
            <Sun className="w-5 h-5 text-gray-600" />
          ) : (
            <Moon className="w-5 h-5 text-gray-400" />
          )}
        </Button>
      </div>

      {/* Left Side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-500 to-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10" />
        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-2xl mb-8">
            <Activity className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold mb-4 text-center">
            POLO Dashboard
          </h1>
          <p className="text-xl text-blue-100 text-center mb-8 max-w-md">
            Advanced Robotics Control & Monitoring System
          </p>
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2">
                <Bot className="w-6 h-6" />
              </div>
              <span className="text-blue-100">Real-time Control</span>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2">
                <Activity className="w-6 h-6" />
              </div>
              <span className="text-blue-100">Live Monitoring</span>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-20 left-20 w-32 h-32 rounded-full bg-white/5 blur-xl" />
        <div className="absolute bottom-20 right-20 w-48 h-48 rounded-full bg-white/5 blur-2xl" />
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {!selectedLogin ? (
            /* Login Selection */
            <div className="space-y-8">
              <div className="text-center">
                <div className="lg:hidden w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg mx-auto mb-6">
                  <Activity className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Welcome Back
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Choose your login type to continue
                </p>
              </div>

              <div className="space-y-4">
                {loginOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleLoginSelect(option.id)}
                    className="w-full p-6 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-lg transition-all duration-200 text-left group"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${option.gradient} flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform duration-200`}>
                          {option.icon}
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                            {option.title}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {option.description}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                            {option.credentials.username} / {option.credentials.password}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300 transition-colors duration-200" />
                    </div>
                  </button>
                ))}
              </div>

              <div className="text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Protected by enterprise-grade security
                </p>
              </div>
            </div>
          ) : (
            /* Login Form */
            <div className="space-y-8">
              <div className="text-center">
                <button
                  onClick={handleBackToSelection}
                  className="inline-flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-6 transition-colors duration-200"
                >
                  ← Back to selection
                </button>
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${selectedOption?.gradient} flex items-center justify-center shadow-lg mx-auto mb-6`}>
                  {selectedOption?.icon}
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  {selectedOption?.title}
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Enter your credentials to continue
                </p>
              </div>

              {/* Demo Credentials Helper */}
              {/* <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4"> */}
                {/* <div className="flex items-start space-x-3"> */}
                  {/* <CheckCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" /> */}
                  {/* <div className="flex-1">
                    <h4 className="text-sm font-medium text-blue-900 dark:text-blue-100 mb-1">
                      Demo Credentials
                    </h4>
                    <p className="text-xs text-blue-700 dark:text-blue-300 mb-2">
                      Username: <span className="font-mono bg-blue-100 dark:bg-blue-800/50 px-1 rounded">{selectedOption?.credentials.username}</span><br />
                      Password: <span className="font-mono bg-blue-100 dark:bg-blue-800/50 px-1 rounded">{selectedOption?.credentials.password}</span>
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={fillDemoCredentials}
                      className="text-xs h-7 px-2 border-blue-300 text-blue-700 hover:bg-blue-100 dark:border-blue-600 dark:text-blue-300 dark:hover:bg-blue-800/30"
                    >
                      Auto-fill
                    </Button>
                  </div> */}
                {/* </div> */}
              {/* </div> */}

              <form onSubmit={handleLogin} className="space-y-6">
                {loginError && (
                  <div className="flex items-center space-x-3 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg">
                    <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
                    <p className="text-sm text-red-700 dark:text-red-300">{loginError}</p>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Username
                    </label>
                    <Input
                      type="text"
                      value={credentials.username}
                      onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
                      placeholder="Enter your username"
                      icon={<User className="w-4 h-4" />}
                      disabled={isLoading}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Input
                        type={showPassword ? 'text' : 'password'}
                        value={credentials.password}
                        onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                        placeholder="Enter your password"
                        icon={<Lock className="w-4 h-4" />}
                        disabled={isLoading}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800"
                    />
                    <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">Remember me</span>
                  </label>
                  <button
                    type="button"
                    className="text-sm text-blue-600 hover:text-blue-500 dark:text-blue-400 transition-colors duration-200"
                  >
                    Forgot password?
                  </button>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={isLoading || !credentials.username || !credentials.password}
                  className={`w-full bg-gradient-to-r ${selectedOption?.gradient} hover:shadow-lg transform hover:scale-[1.02] transition-all duration-200`}
                >
                  {isLoading ? (
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Signing in...</span>
                    </div>
                  ) : (
                    'Sign In'
                  )}
                </Button>
              </form>

              <div className="text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Secure login powered by POLO Security Protocol
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


//Operator: Username: operator, Password: polo2024

//Administrator: Username: admin, Password: polo@admin