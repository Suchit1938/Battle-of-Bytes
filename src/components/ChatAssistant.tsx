import { useState, useRef, useEffect } from 'react';
import {  Send, Bot, User, Maximize2 } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

// ✅ Card Components
interface CardProps {
  children: React.ReactNode;
  className?: string;
}
const Card = ({ children, className = '' }: CardProps) => (
  <div className={`rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm ${className}`}>
    {children}
  </div>
);

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}
const CardHeader = ({ children, className = '' }: CardHeaderProps) => (
  <div className={`flex flex-col space-y-1.5 p-6 pb-4 ${className}`}>{children}</div>
);

interface CardTitleProps {
  children: React.ReactNode;
  className?: string;
}
const CardTitle = ({ children, className = '' }: CardTitleProps) => (
  <h3 className={`text-lg font-semibold leading-none tracking-tight text-gray-900 dark:text-gray-100 ${className}`}>
    {children}
  </h3>
);

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}
const CardContent = ({ children, className = '' }: CardContentProps) => (
  <div className={`flex flex-col h-full ${className}`}>{children}</div>
);

// ✅ Button Component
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
    default: 'bg-blue-600 text-white hover:bg-blue-700 border border-blue-600',
    outline:
      'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-100 dark:border-gray-600 dark:hover:bg-gray-700',
    ghost: 'text-gray-900 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-800',
    secondary:
      'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600',
  };

  const sizeClasses = {
    sm: 'h-8 px-3 text-sm',
    md: 'h-10 px-4 py-2',
    lg: 'h-12 px-6 py-3 text-lg',
    icon: 'h-10 w-10',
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

// ✅ Input Component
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
}: InputProps) => (
  <input
    type={type}
    value={value}
    onChange={onChange}
    onKeyDown={onKeyDown}
    placeholder={placeholder}
    disabled={disabled}
    className={`flex h-10 w-full rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm placeholder:text-gray-500 dark:placeholder:text-gray-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
  />
);

// ✅ ScrollArea
// const ScrollArea = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
//   <div
//     className={`h-full w-full overflow-auto ${className}`}
//     style={{ scrollbarWidth: 'thin', scrollbarColor: '#CBD5E1 #F1F5F9' }}
//   >
//     <style >{`
//       div::-webkit-scrollbar {
//         width: 6px;
//       }
//       div::-webkit-scrollbar-track {
//         background: #f1f5f9;
//       }
//       div::-webkit-scrollbar-thumb {
//         background: #cbd5e1;
//         border-radius: 3px;
//       }
//       div::-webkit-scrollbar-thumb:hover {
//         background: #94a3b8;
//       }
//       .dark div::-webkit-scrollbar-track {
//         background: #1f2937;
//       }
//       .dark div::-webkit-scrollbar-thumb {
//         background: #4b5563;
//       }
//       .dark div::-webkit-scrollbar-thumb:hover {
//         background: #6b7280;
//       }
//     `}</style>
//     {children}
//   </div>
// );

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
  // const [isListening, setIsListening] = useState(false); // COMMENTED OUT (voice recognition state) [web:3]
  const [isLoading, setIsLoading] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });
  const scrollAreaInnerRef = useRef<HTMLDivElement>(null);
  // const recognitionRef = useRef<any>(null); // COMMENTED OUT (voice recognition ref) [web:3]

  // Track window size
  useEffect(() => {
    const handleResize = () => {
      setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollAreaInnerRef.current) {
      scrollAreaInnerRef.current.scrollTop = scrollAreaInnerRef.current.scrollHeight;
    }
  }, [messages]);

  const isMobile = windowSize.width < 768;
  const isTablet = windowSize.width >= 768 && windowSize.width < 1024;

  // Mock AI response
  const generateResponse = (question: string): string => {
    const responses: { [key: string]: string } = {
      hello: 'Hello! How can I help you today?',
      robot: 'Robots are programmable machines designed to perform tasks autonomously or with human guidance.',
      photosynthesis:
        'Photosynthesis is the process by which plants convert sunlight, carbon dioxide, and water into glucose and oxygen.',
    };
    const lower = question.toLowerCase();
    for (const [key, value] of Object.entries(responses)) {
      if (lower.includes(key)) return value;
    }
    return `You asked: "${question}". I don’t have a detailed answer right now.`;
  };

  const handleSendMessage = () => {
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
    }, 1000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // const toggleVoiceRecognition = () => {                          // COMMENTED OUT (entire voice toggle) [web:3]
  //   if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
  //     const SpeechRecognition =
  //       (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
  //     if (!recognitionRef.current) {
  //       recognitionRef.current = new SpeechRecognition();
  //     }
  //     const recognition = recognitionRef.current;
  //
  //     if (!isListening) {
  //       recognition.start();
  //       setIsListening(true);
  //       recognition.onresult = (event: any) => {
  //         const transcript = event.results[0][0].transcript;
  //         setInputText(transcript);
  //         setIsListening(false);
  //       };
  //       recognition.onerror = () => setIsListening(false);
  //       recognition.onend = () => setIsListening(false);
  //     } else {
  //       recognition.stop();
  //       setIsListening(false);
  //     }
  //   } else {
  //     alert('Speech recognition not supported in this browser.');
  //   }
  // };

  // Styles
  const containerClasses = `
    ${isMinimized ? 'h-16' : isMobile ? 'h-[85vh]' : isTablet ? 'h-[75vh]' : 'h-full'}
    flex flex-col transition-all duration-300
    ${isMobile ? 'rounded-t-2xl fixed bottom-0 left-0 right-0 z-50' : 'rounded-xl relative'}
    shadow-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700
  `;

  const headerClasses = `
    ${isMobile ? 'px-4 py-3' : 'px-6 py-4'}
    border-b border-gray-200 dark:border-gray-700
    bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900
    ${isMobile ? 'rounded-t-2xl' : 'rounded-t-xl'}
  `;

  const messageContainerClasses = (isUser: boolean) =>
    `flex gap-2 ${isUser ? 'justify-end' : 'justify-start'} ${isMobile ? 'px-3' : 'px-4'} animate-in`;

  const messageBubbleClasses = (isUser: boolean) =>
    `max-w-[75%] p-3 rounded-2xl ${
      isUser
        ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-br-md'
        : 'bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-md border border-gray-200 dark:border-gray-600'
    }`;

  const avatarClasses = `w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 shadow-md`;

  const inputContainerClasses = `
    flex gap-2 p-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700
  `;

  if (isMinimized) {
    return (
      <div className={containerClasses}>
        <div className={headerClasses}>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AI Assistant
            </CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setIsMinimized(false)}>
              <Maximize2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Card className={containerClasses}>
      <CardHeader className={headerClasses}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <CardTitle className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              AI Assistant
            </CardTitle>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {messages.length > 1 ? `${messages.length - 1} messages` : 'Ready to help'}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto px-2 py-3" ref={scrollAreaInnerRef}>
          <div className="space-y-3">
            {messages.map((m) => (
              <div key={m.id} className={messageContainerClasses(m.isUser)}>
                {!m.isUser && (
                  <div className={`${avatarClasses} bg-gradient-to-br from-purple-500 to-pink-500`}>
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                <div className={messageBubbleClasses(m.isUser)}>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed">{m.text}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                {m.isUser && (
                  <div className={`${avatarClasses} bg-gradient-to-br from-blue-500 to-cyan-500`}>
                    <User className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className={messageContainerClasses(false)}>
                <div className={`${avatarClasses} bg-gradient-to-br from-purple-500 to-pink-500`}>
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 p-3 rounded-2xl rounded-bl-md border border-gray-200 dark:border-gray-600">
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200" />
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-400" />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Input Area pinned at bottom */}
        <div className={inputContainerClasses}>
          <Input
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message..."
            disabled={isLoading}
            className="flex-1 rounded-xl"
          />

          {/* Mic button hidden/disabled since voice recognition is commented out [web:3] */}
          {/* <Button
            variant="outline"
            size="icon"
            onClick={toggleVoiceRecognition}
            disabled={isLoading}
            className={`rounded-xl border-2 ${
              isListening
                ? 'bg-red-50 text-red-600 border-red-300'
                : 'bg-white text-gray-700 border-gray-300'
            }`}
          >
            {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </Button> */}

          {/* Optional: keep a disabled placeholder button to preserve layout */}
          {/* <Button
            variant="outline"
            size="icon"
            disabled
            className="rounded-xl border-2 opacity-40 pointer-events-none"
          >
            <Mic className="w-4 h-4" />
          </Button> */}

          <Button
            onClick={handleSendMessage}
            size="icon"
            disabled={isLoading || !inputText.trim()}
            className="rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
