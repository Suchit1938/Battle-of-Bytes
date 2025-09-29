import { useState, useEffect } from 'react';
import { HeaderBar } from "./components/HeaderBar";
import { CameraFeed } from "./components/CameraFeed";
import { ChatAssistant } from "./components/ChatAssistant";
import { LoginPage } from './components/login-page';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ Load login state from localStorage when app starts
  useEffect(() => {
    const storedLogin = localStorage.getItem("isLoggedIn");
    if (storedLogin === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true"); // ✅ persist login
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    localStorage.removeItem("isLoggedIn"); // ✅ clear on logout
  };

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  // Show main dashboard if logged in
  return (
    <div className="min-h-screen w-full flex flex-col bg-gray-50 dark:bg-gray-900">
      {/* Header Bar with logout option */}
      <HeaderBar onLogout={handleLogout} /> 

      {/* Main Content Area */}
      <main className="flex-1 p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
          {/* Camera Feed */}
          <div className="col-span-1 flex flex-col h-full">
            <CameraFeed />
          </div>

          {/* Chat Assistant */}
          <div className="col-span-1 flex flex-col h-full">
            <ChatAssistant />
          </div>
        </div>
      </main>
    </div>
  );
}
