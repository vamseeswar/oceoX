import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Waves, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

// Sample ARGO float data
const sampleFloats = [
  { id: 1, lat: -45.2, lng: 180.5, status: 'active', lastUpdate: '2024-01-15', temperature: 12.5 },
  { id: 2, lat: 35.8, lng: -75.2, status: 'active', lastUpdate: '2024-01-15', temperature: 18.3 },
  { id: 3, lat: -20.1, lng: 165.7, status: 'inactive', lastUpdate: '2024-01-10', temperature: 25.2 },
  { id: 4, lat: 55.3, lng: -30.4, status: 'active', lastUpdate: '2024-01-15', temperature: 8.7 },
  { id: 5, lat: -10.5, lng: -160.2, status: 'active', lastUpdate: '2024-01-14', temperature: 28.1 },
  { id: 6, lat: 25.7, lng: 140.8, status: 'maintenance', lastUpdate: '2024-01-12', temperature: 22.4 },
];

export const OceanMap = () => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [mapboxToken, setMapboxToken] = useState('');
  const [showTokenInput, setShowTokenInput] = useState(true);
  const [selectedFloat, setSelectedFloat] = useState<any>(null);

  const initializeMap = (token: string) => {
    if (!mapContainer.current || map.current) return;

    mapboxgl.accessToken = token;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',
      projection: 'globe' as any,
      zoom: 2,
      center: [0, 20],
      pitch: 0,
    });

    // Add navigation controls
    map.current.addControl(
      new mapboxgl.NavigationControl({
        visualizePitch: true,
      }),
      'top-right'
    );

    // Add atmosphere
    map.current.on('style.load', () => {
      if (!map.current) return;
      
      map.current.setFog({
        color: 'rgb(186, 210, 235)',
        'high-color': 'rgb(36, 92, 223)',
        'horizon-blend': 0.02,
        'space-color': 'rgb(11, 11, 25)',
        'star-intensity': 0.6,
      });

      // Add float markers
      addFloatMarkers();
    });
  };

  const addFloatMarkers = () => {
    if (!map.current) return;

    sampleFloats.forEach((float) => {
      const el = document.createElement('div');
      el.className = 'float-marker';
      el.style.cssText = `
        width: 12px;
        height: 12px;
        border-radius: 50%;
        border: 2px solid white;
        cursor: pointer;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        background-color: ${
          float.status === 'active' ? '#22c55e' : 
          float.status === 'inactive' ? '#ef4444' : '#f59e0b'
        };
      `;

      el.addEventListener('click', () => {
        setSelectedFloat(float);
      });

      new mapboxgl.Marker(el)
        .setLngLat([float.lng, float.lat])
        .addTo(map.current!);
    });
  };

  const handleTokenSubmit = () => {
    if (mapboxToken.trim()) {
      setShowTokenInput(false);
      initializeMap(mapboxToken);
    }
  };

  useEffect(() => {
    return () => {
      map.current?.remove();
    };
  }, []);

  if (showTokenInput) {
    return (
      <Card className="h-full flex items-center justify-center">
        <CardContent className="max-w-md space-y-4 text-center">
          <div className="space-y-2">
            <MapPin className="h-12 w-12 text-primary mx-auto" />
            <h3 className="text-lg font-semibold">Ocean Map Configuration</h3>
            <p className="text-sm text-muted-foreground">
              Enter your Mapbox public token to view ARGO float locations
            </p>
          </div>
          
          <div className="space-y-3">
            <Input
              placeholder="pk.eyJ1IjoieW91ci11c2VybmFtZSIsImEiOi..."
              value={mapboxToken}
              onChange={(e) => setMapboxToken(e.target.value)}
              type="password"
            />
            <Button 
              onClick={handleTokenSubmit}
              className="w-full bg-gradient-ocean-surface hover:bg-gradient-ocean-twilight"
              disabled={!mapboxToken.trim()}
            >
              Initialize Map
            </Button>
          </div>

          <div className="text-xs text-muted-foreground space-y-1">
            <p>Get your token at: <span className="text-primary">mapbox.com</span></p>
            <p>Look for the "Tokens" section in your dashboard</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainer} className="absolute inset-0 rounded-lg overflow-hidden shadow-deep" />
      
      {/* Float Info Panel */}
      {selectedFloat && (
        <Card className="absolute top-4 left-4 w-72 shadow-ocean">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Waves className="h-4 w-4 text-primary" />
              ARGO Float #{selectedFloat.id}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-muted-foreground">Status:</span>
                <div className="flex items-center gap-1 mt-1">
                  <div className={`w-2 h-2 rounded-full ${
                    selectedFloat.status === 'active' ? 'bg-green-500' :
                    selectedFloat.status === 'inactive' ? 'bg-red-500' : 'bg-yellow-500'
                  }`} />
                  <span className="capitalize">{selectedFloat.status}</span>
                </div>
              </div>
              <div>
                <span className="text-muted-foreground">Temperature:</span>
                <p className="font-medium">{selectedFloat.temperature}°C</p>
              </div>
            </div>
            
            <div className="text-sm">
              <span className="text-muted-foreground">Position:</span>
              <p className="font-mono text-xs">
                {selectedFloat.lat.toFixed(2)}°N, {selectedFloat.lng.toFixed(2)}°E
              </p>
            </div>
            
            <div className="text-sm">
              <span className="text-muted-foreground">Last Update:</span>
              <p>{selectedFloat.lastUpdate}</p>
            </div>
            
            <Button 
              size="sm" 
              className="w-full mt-3"
              onClick={() => setSelectedFloat(null)}
            >
              Close
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Legend */}
      <Card className="absolute bottom-4 right-4 shadow-ocean">
        <CardContent className="p-3">
          <h4 className="text-sm font-medium mb-2">Float Status</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span>Active</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span>Maintenance</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span>Inactive</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};