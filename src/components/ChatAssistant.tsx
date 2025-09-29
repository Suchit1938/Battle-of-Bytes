import { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Send, Bot, User, Maximize2 } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

// Custom Card Components
interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card = ({ children, className = '' }: CardProps) => {
  return (
    <div
      className={`rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm ${className}`}
    >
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
    <h3
      className={`text-lg font-semibold leading-none tracking-tight text-gray-900 dark:text-gray-100 ${className}`}
    >
      {children}
    </h3>
  );
};

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

const CardContent = ({ children, className = '' }: CardContentProps) => {
  return <div className={`p-6 pt-0 ${className}`}>{children}</div>;
};

// ✅ Fixed Custom Button Component
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'default' | 'outline' | 'ghost' | 'secondary';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

const Button = ({
  children,
  variant = 'default',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
}: ButtonProps) => {
  const baseClasses =
    'inline-flex items-center justify-center rounded-md font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  const variantClasses = {
    default:
      'bg-blue-600 text-white hover:bg-blue-700 border border-blue-600',
    outline:
      'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700',
    ghost:
      'text-gray-900 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-800',
    secondary:
      'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600',
  };

  const sizeClasses = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 py-2',
    lg: 'h-12 px-6 py-3 text-lg',
    icon: 'h-10 w-10 flex items-center justify-center flex-shrink-0', // ✅ fixed
  };

  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="text-current flex items-center justify-center w-full h-full">
        {children}
      </span>
    </button>
  );
};

// Custom Input Component
interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  type?: string;
}

const Input = ({
  value,
  onChange,
  onKeyDown,
  placeholder = '',
  disabled = false,
  className = '',
  type = 'text',
}: InputProps) => {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      onKeyDown={onKeyDown}
      placeholder={placeholder}
      disabled={disabled}
      className={`flex h-10 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 dark:placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:ring-offset-gray-950 ${className}`}
    />
  );
};

// Custom ScrollArea Component
interface ScrollAreaProps {
  children: React.ReactNode;
  className?: string;
}

const ScrollArea = ({ children, className = '' }: ScrollAreaProps) => {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div className="h-full w-full overflow-auto scrollbar-thin scrollbar-track-gray-100 dark:scrollbar-track-gray-800 scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600 hover:scrollbar-thumb-gray-400 dark:hover:scrollbar-thumb-gray-500">
        {children}
      </div>
    </div>
  );
};

export function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI assistant. Ask me anything about robotics, science, or general topics!",
      isUser: false,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });
  const scrollAreaInnerRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Dynamic window size tracking
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (scrollAreaInnerRef.current) {
      scrollAreaInnerRef.current.scrollTop =
        scrollAreaInnerRef.current.scrollHeight;
    }
  }, [messages]);

  // Dynamic sizing based on screen size
  const isMobile = windowSize.width < 768;
  const isTablet = windowSize.width >= 768 && windowSize.width < 1024;

  const generateResponse = (question: string): string => {
    const responses: { [key: string]: string } = {
      photosynthesis:
        'Photosynthesis is the process by which plants convert sunlight, carbon dioxide, and water into glucose and oxygen. This process occurs primarily in the chloroplasts of plant cells.',
      robot: 'Robots are programmable machines designed to perform tasks autonomously or with human guidance. They typically consist of sensors, actuators, and control systems.',
      hello: 'Hello! How can I help you today?',
      battery: `POLO's current battery level is at 82%. The robot should be recharged when the battery drops below 20%.`,
      temperature: `The current system temperature is 36.5°C, which is within normal operating parameters.`,
      position: `POLO is currently at position (x=20, y=45) in the coordinate system.`,
      weather: `Current weather conditions: Clear skies, 24°C, light breeze from the northwest.`,
      status: `All systems operational. Last maintenance check completed successfully.`,
    };

    const lowerQuestion = question.toLowerCase();

    for (const [key, response] of Object.entries(responses)) {
      if (lowerQuestion.includes(key)) {
        return response;
      }
    }

    return `I understand you're asking about "${question}". While I can help with many topics, I'd recommend consulting scientific resources for detailed information. Is there something specific about robotics or POLO's operations I can help with?`;
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isUser: true,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentInput = inputText;
    setInputText('');
    setIsLoading(true);

    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateResponse(currentInput),
        isUser: false,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleVoiceRecognition = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition =
        (window as any).webkitSpeechRecognition ||
        (window as any).SpeechRecognition;
      if (!recognitionRef.current) {
        recognitionRef.current = new SpeechRecognition();
      }
      const recognition = recognitionRef.current;

      if (!isListening) {
        recognition.start();
        setIsListening(true);

        recognition.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputText(transcript);
          setIsListening(false);
        };

        recognition.onerror = (event: any) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };
      } else {
        recognition.stop();
        setIsListening(false);
      }
    } else {
      alert('Speech recognition is not supported in this browser.');
    }
  };

  // Dynamic classes based on screen size and state
  const containerClasses = `
    ${isMinimized ? 'h-16' : isMobile ? 'h-[85vh]' : isTablet ? 'h-[75vh]' : 'h-full'}
    transition-all duration-300 ease-in-out
    ${isMobile ? 'rounded-t-2xl' : 'rounded-xl'}
    shadow-lg hover:shadow-xl
    ${isMobile ? 'fixed bottom-0 left-0 right-0 z-50' : 'relative'}
    backdrop-blur-sm bg-white/95 dark:bg-gray-900/95
    border border-gray-200/50 dark:border-gray-700/50
  `;

  const headerClasses = `
    ${isMobile ? 'px-4 py-3' : 'px-6 py-4'}
    border-b border-gray-200/50 dark:border-gray-700/50
    bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900
    ${isMobile ? 'rounded-t-2xl' : 'rounded-t-xl'}
  `;

  const messageContainerClasses = (isUser: boolean) => `
    flex gap-2 sm:gap-3 
    ${isUser ? 'justify-end' : 'justify-start'}
    ${isMobile ? 'px-3' : 'px-0'}
    animate-in slide-in-from-bottom-2 duration-300
  `;

  const messageBubbleClasses = (isUser: boolean) => `
    ${isMobile ? 'max-w-[85%]' : isTablet ? 'max-w-[75%]' : 'max-w-[70%]'}
    ${isMobile ? 'p-2.5' : 'p-3'}
    rounded-2xl
    ${
      isUser
        ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-md'
        : 'bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-800 text-gray-900 dark:text-gray-100 shadow-sm border border-gray-200/50 dark:border-gray-600/50'
    }
    transition-all duration-200 hover:scale-[1.02] hover:shadow-lg
    ${isUser ? 'rounded-br-md' : 'rounded-bl-md'}
  `;

  const avatarClasses = `
    ${isMobile ? 'w-7 h-7' : 'w-8 h-8'}
    rounded-full flex items-center justify-center flex-shrink-0
    transition-all duration-200 hover:scale-110
    shadow-md
  `;

  const inputContainerClasses = `
    flex gap-2 
    ${isMobile ? 'p-3' : 'p-4'}
    bg-gray-50/50 dark:bg-gray-800/50
    ${isMobile ? 'rounded-none' : 'rounded-b-xl'}
    border-t border-gray-200/50 dark:border-gray-700/50
    backdrop-blur-sm
  `;

  if (isMinimized) {
    return (
      <div className={containerClasses}>
        <div className={headerClasses}>
          <div className="flex items-center justify-between">
            <CardTitle
              className={`${
                isMobile ? 'text-lg' : 'text-xl'
              } font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent`}
            >
              AI Assistant
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMinimized(false)}
              className="hover:bg-blue-100 dark:hover:bg-gray-700"
            >
              <Maximize2 className="w-4 h-4 text-current" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Card className={containerClasses}>
      <CardHeader className={headerClasses}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <CardTitle
                className={`${
                  isMobile ? 'text-lg' : 'text-xl'
                } font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent`}
              >
                AI Assistant
              </CardTitle>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {messages.length > 1
                  ? `${messages.length - 1} messages`
                  : 'Ready to help'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div
              className={`w-2 h-2 rounded-full ${
                isLoading ? 'bg-yellow-400' : 'bg-green-400'
              } animate-pulse`}
            />
          </div>
        </div>
      </CardHeader>

      <CardContent
        className={`flex flex-col ${
          isMinimized
            ? 'h-0 p-0'
            : isMobile
            ? 'h-[calc(85vh-5rem)]'
            : 'h-[calc(100%-5rem)]'
        } transition-all duration-300`}
      >
        <ScrollArea
          className={`flex-1 ${isMobile ? 'pr-2 mb-3' : 'pr-4 mb-4'}`}
        >
          <div
            className={`space-y-3 ${isMobile ? 'py-2' : 'py-4'}`}
            ref={scrollAreaInnerRef}
          >
            {messages.map((message) => (
              <div
                key={message.id}
                className={messageContainerClasses(message.isUser)}
              >
                {!message.isUser && (
                  <div
                    className={`${avatarClasses} bg-gradient-to-br from-purple-500 to-pink-500`}
                  >
                    <Bot
                      className={`${
                        isMobile ? 'w-3.5 h-3.5' : 'w-4 h-4'
                      } text-white`}
                    />
                  </div>
                )}

                <div className={messageBubbleClasses(message.isUser)}>
                  <p
                    className={`${
                      isMobile ? 'text-sm' : 'text-sm'
                    } whitespace-pre-wrap leading-relaxed`}
                  >
                    {message.text}
                  </p>
                  <span
                    className={`text-xs opacity-70 mt-1 block ${
                      isMobile ? 'text-[10px]' : 'text-xs'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>

                {message.isUser && (
                  <div
                    className={`${avatarClasses} bg-gradient-to-br from-blue-500 to-cyan-500`}
                  >
                    <User
                      className={`${
                        isMobile ? 'w-3.5 h-3.5' : 'w-4 h-4'
                      } text-white`}
                    />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className={messageContainerClasses(false)}>
                <div
                  className={`${avatarClasses} bg-gradient-to-br from-purple-500 to-pink-500`}
                >
                  <Bot
                    className={`${
                      isMobile ? 'w-3.5 h-3.5' : 'w-4 h-4'
                    } text-white`}
                  />
                </div>
                <div className="bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-800 p-3 rounded-2xl rounded-bl-md shadow-sm border border-gray-200/50 dark:border-gray-600/50">
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className={inputContainerClasses}>
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            disabled={isLoading}
            className="rounded-xl"
          />
          <Button
            variant="outline"
            size="icon"
            onClick={toggleVoiceRecognition}
            className={`
              ${
                isListening
                  ? 'bg-red-100 text-red-600 border-red-300 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-600'
                  : 'hover:bg-gray-100 dark:hover:bg-gray-700'
              }
              rounded-xl shadow-sm hover:shadow-md transition-all duration-200
            `}
            disabled={isLoading}
          >
            {isListening ? (
              <MicOff className="w-4 h-4 text-current" />
            ) : (
              <Mic className="w-4 h-4 text-current" />
            )}
          </Button>
          <Button
            onClick={handleSendMessage}
            size="icon"
            className="
              bg-gradient-to-r from-blue-500 to-indigo-600 
              hover:from-blue-600 hover:to-indigo-700
              rounded-xl shadow-md hover:shadow-lg
              transition-all duration-200
              disabled:opacity-50 disabled:cursor-not-allowed
            "
            disabled={isLoading || !inputText.trim()}
          >
            <Send className="w-4 h-4 text-current" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
