import { HeaderBar } from "./components/HeaderBar";
import { CameraFeed } from "./components/CameraFeed";
import { ChatAssistant } from "./components/ChatAssistant";

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col bg-background">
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
