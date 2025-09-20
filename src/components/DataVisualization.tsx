import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BarChart3, TrendingUp, Waves, Thermometer, Droplets, Wind } from 'lucide-react';

// Sample ocean data for visualization
const temperatureData = [
  { depth: 0, temperature: 24.5, salinity: 35.2 },
  { depth: 10, temperature: 24.2, salinity: 35.3 },
  { depth: 50, temperature: 22.1, salinity: 35.8 },
  { depth: 100, temperature: 18.5, salinity: 36.1 },
  { depth: 200, temperature: 15.2, salinity: 36.3 },
  { depth: 500, temperature: 8.7, salinity: 35.9 },
  { depth: 1000, temperature: 4.2, salinity: 35.1 },
  { depth: 2000, temperature: 2.1, salinity: 34.8 },
];

const floatProfiles = [
  { id: 'Float_001', lat: -45.2, lng: 180.5, profiles: 127, lastTemp: 12.5 },
  { id: 'Float_002', lat: 35.8, lng: -75.2, profiles: 93, lastTemp: 18.3 },
  { id: 'Float_003', lat: -20.1, lng: 165.7, profiles: 156, lastTemp: 25.2 },
  { id: 'Float_004', lat: 55.3, lng: -30.4, profiles: 78, lastTemp: 8.7 },
];

export const DataVisualization = () => {
  const [selectedFloat, setSelectedFloat] = useState(floatProfiles[0]);

  const DepthProfileChart = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Card className="shadow-surface">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Thermometer className="h-4 w-4 text-red-500" />
              Temperature Profile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {temperatureData.slice(0, 6).map((point, index) => (
                <div key={index} className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">{point.depth}m</span>
                  <div className="flex items-center gap-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-blue-500 to-red-500" 
                      style={{ width: `${(point.temperature / 25) * 100}px` }}
                    />
                    <span className="font-medium w-12">{point.temperature}°C</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-surface">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Droplets className="h-4 w-4 text-blue-500" />
              Salinity Profile
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {temperatureData.slice(0, 6).map((point, index) => (
                <div key={index} className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">{point.depth}m</span>
                  <div className="flex items-center gap-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-green-500 to-blue-500" 
                      style={{ width: `${((point.salinity - 34) / 2) * 100}px` }}
                    />
                    <span className="font-medium w-12">{point.salinity} PSU</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-surface">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Depth-Temperature Relationship
          </CardTitle>
          <CardDescription>
            Vertical temperature profile showing thermocline structure
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative h-64 bg-gradient-to-b from-red-100 via-yellow-100 to-blue-200 rounded-lg p-4">
            {temperatureData.map((point, index) => (
              <div
                key={index}
                className="absolute left-4 right-4 flex justify-between items-center"
                style={{ 
                  top: `${(point.depth / 2000) * 100}%`,
                  transform: 'translateY(-50%)'
                }}
              >
                <Badge variant="secondary" className="text-xs">
                  {point.depth}m
                </Badge>
                <Badge variant="outline" className="text-xs">
                  {point.temperature}°C
                </Badge>
              </div>
            ))}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-primary/20 transform -translate-x-1/2" />
          </div>
        </CardContent>
      </Card>
    </div>
  );

  const ProfileComparison = () => (
    <div className="space-y-4">
      <Card className="shadow-surface">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" />
            Float Profile Comparison
          </CardTitle>
          <CardDescription>
            Compare measurements across different ARGO floats
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {floatProfiles.map((float) => (
                <Button
                  key={float.id}
                  variant={selectedFloat.id === float.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFloat(float)}
                  className="text-xs"
                >
                  {float.id}
                </Button>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Waves className="h-4 w-4 text-blue-500" />
                    <span className="text-sm font-medium">Position</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {selectedFloat.lat.toFixed(1)}°N<br />
                    {selectedFloat.lng.toFixed(1)}°E
                  </p>
                </div>
              </Card>

              <Card className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-green-500" />
                    <span className="text-sm font-medium">Profiles</span>
                  </div>
                  <p className="text-lg font-bold text-primary">{selectedFloat.profiles}</p>
                </div>
              </Card>

              <Card className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Thermometer className="h-4 w-4 text-red-500" />
                    <span className="text-sm font-medium">Last Temp</span>
                  </div>
                  <p className="text-lg font-bold text-primary">{selectedFloat.lastTemp}°C</p>
                </div>
              </Card>

              <Card className="p-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Wind className="h-4 w-4 text-purple-500" />
                    <span className="text-sm font-medium">Status</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">Active</Badge>
                </div>
              </Card>
            </div>

            <Card className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50">
              <h4 className="font-medium text-sm mb-2">Recent Trends</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Surface warming:</span>
                  <span className="text-red-600 font-medium">+0.3°C/month</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mixed layer depth:</span>
                  <span className="text-blue-600 font-medium">45m average</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Data quality:</span>
                  <Badge variant="secondary" className="text-xs">Excellent</Badge>
                </div>
              </div>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-foreground">Ocean Data Visualization</h2>
        <p className="text-muted-foreground">
          Interactive visualizations of ARGO float measurements and oceanographic data
        </p>
      </div>

      <Tabs defaultValue="profiles" className="space-y-4">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="profiles">Depth Profiles</TabsTrigger>
          <TabsTrigger value="comparison">Float Comparison</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profiles" className="space-y-4">
          <DepthProfileChart />
        </TabsContent>
        
        <TabsContent value="comparison" className="space-y-4">
          <ProfileComparison />
        </TabsContent>
      </Tabs>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="shadow-surface">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">1,247</div>
            <div className="text-sm text-muted-foreground">Active Floats</div>
          </CardContent>
        </Card>
        <Card className="shadow-surface">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">89.2k</div>
            <div className="text-sm text-muted-foreground">Profiles Collected</div>
          </CardContent>
        </Card>
        <Card className="shadow-surface">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">24.5°C</div>
            <div className="text-sm text-muted-foreground">Avg Surface Temp</div>
          </CardContent>
        </Card>
        <Card className="shadow-surface">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">35.2</div>
            <div className="text-sm text-muted-foreground">Avg Salinity (PSU)</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};