import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  ArrowUp, 
  ArrowDown, 
  ArrowLeft, 
  ArrowRight, 
  Square,
  Battery,
  Thermometer,
  MapPin,
  Gauge
} from 'lucide-react';

export function ControlPanel() {
  const [telemetry, setTelemetry] = useState({
    battery: 82,
    temperature: 36.5,
    position: { x: 20, y: 45 },
    speed: 0
  });

  const handleCommand = (command: string) => {
    console.log(`Robot command: ${command}`);
    // Update speed based on command
    if (command === 'stop') {
      setTelemetry(prev => ({ ...prev, speed: 0 }));
    } else {
      setTelemetry(prev => ({ ...prev, speed: Math.random() * 5 + 1 }));
    }
  };

  const getBatteryColor = (level: number) => {
    if (level > 50) return 'text-green-600';
    if (level > 20) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Control Buttons */}
      <Card>
        <CardHeader>
          <CardTitle>Robot Control</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <div></div>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => handleCommand('forward')}
              className="h-16"
            >
              <ArrowUp className="w-6 h-6" />
            </Button>
            <div></div>
            
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => handleCommand('left')}
              className="h-16"
            >
              <ArrowLeft className="w-6 h-6" />
            </Button>
            
            <Button 
              size="lg" 
              variant="destructive"
              onClick={() => handleCommand('stop')}
              className="h-16"
            >
              <Square className="w-6 h-6" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => handleCommand('right')}
              className="h-16"
            >
              <ArrowRight className="w-6 h-6" />
            </Button>
            
            <div></div>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => handleCommand('backward')}
              className="h-16"
            >
              <ArrowDown className="w-6 h-6" />
            </Button>
            <div></div>
          </div>
        </CardContent>
      </Card>

      {/* Telemetry */}
      <Card className="flex-1">
        <CardHeader>
          <CardTitle>Telemetry</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Battery */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Battery className={`w-4 h-4 ${getBatteryColor(telemetry.battery)}`} />
              <span>Battery</span>
              <Badge variant="outline">{telemetry.battery}%</Badge>
            </div>
            <Progress value={telemetry.battery} className="h-2" />
          </div>

          {/* Temperature */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-blue-600" />
              <span>Temperature</span>
            </div>
            <Badge variant="outline">{telemetry.temperature}°C</Badge>
          </div>

          {/* Position */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-green-600" />
              <span>Position</span>
            </div>
            <Badge variant="outline">
              x={telemetry.position.x}, y={telemetry.position.y}
            </Badge>
          </div>

          {/* Speed */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Gauge className="w-4 h-4 text-purple-600" />
              <span>Speed</span>
            </div>
            <Badge variant="outline">{telemetry.speed.toFixed(1)} m/s</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}