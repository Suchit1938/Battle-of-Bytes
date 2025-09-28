import { useState } from 'react';
import { HeaderBar } from "./components/HeaderBar";
import { CameraFeed } from "./components/CameraFeed";
import { ChatAssistant } from "./components/ChatAssistant";
import { LoginPage } from './components/login-page';


export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Show main dashboard if logged in
  return (
    <div className="min-h-screen w-full flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Header Bar */}
      <HeaderBar /> 

      {/* Main Content Area */}
      <main className="flex-1 p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
          {/* Camera Feed - Responsive */}
          <div className="col-span-1 flex flex-col h-full">
            <CameraFeed />
          </div>

          {/* Chat Assistant - Responsive */}
          <div className="col-span-1 flex flex-col h-full">
            <ChatAssistant />
          </div>
        </div>
      </main>
    </div>
  );
}
