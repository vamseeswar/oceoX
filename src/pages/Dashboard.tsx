import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FilterSidebar } from '@/components/FilterSidebar';
import { OceanMap } from '@/components/OceanMap';
import { ChatInterface } from '@/components/ChatInterface';
import { DataVisualization } from '@/components/DataVisualization';
import { DataTable } from '@/components/DataTable';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Waves, Map, MessageSquare, BarChart3, Database, Activity } from 'lucide-react';

export const Dashboard = () => {
  const [filters, setFilters] = useState({});

  const handleFiltersChange = (newFilters: any) => {
    setFilters(newFilters);
    console.log('Filters updated:', newFilters);
    // In production, this would trigger data fetching from the backend
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-surface">
        <div className="px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-ocean-surface rounded-lg shadow-ocean">
                <Waves className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">FloatChat</h1>
                <p className="text-sm text-muted-foreground">
                  AI-Powered ARGO Ocean Data Discovery & Visualization
                </p>
              </div>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <div className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-xs">
                <Activity className="h-3 w-3" />
                System Online
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <FilterSidebar onFiltersChange={handleFiltersChange} />

        {/* Main Content */}
        <main className="flex-1 min-h-screen">
          <Tabs defaultValue="visualizations" className="h-full">
            <div className="border-b border-border bg-card">
              <TabsList className="h-12 w-full justify-start rounded-none border-0 bg-transparent p-0">
                <TabsTrigger 
                  value="visualizations" 
                  className="h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Visualizations
                </TabsTrigger>
                <TabsTrigger 
                  value="map" 
                  className="h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <Map className="h-4 w-4 mr-2" />
                  Geospatial Map
                </TabsTrigger>
                <TabsTrigger 
                  value="chatbot" 
                  className="h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <MessageSquare className="h-4 w-4 mr-2" />
                  AI Chatbot
                </TabsTrigger>
                <TabsTrigger 
                  value="data" 
                  className="h-12 rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent"
                >
                  <Database className="h-4 w-4 mr-2" />
                  Data Table
                </TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="visualizations" className="h-[calc(100vh-8rem)] overflow-y-auto">
              <DataVisualization />
            </TabsContent>

            <TabsContent value="map" className="h-[calc(100vh-8rem)] p-6">
              <Card className="h-full shadow-deep">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Map className="h-5 w-5 text-primary" />
                    ARGO Float Locations
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[calc(100%-5rem)]">
                  <OceanMap />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="chatbot" className="h-[calc(100vh-8rem)] p-6">
              <Card className="h-full shadow-deep">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-5 w-5 text-primary" />
                    AI Ocean Data Assistant
                  </CardTitle>
                </CardHeader>
                <CardContent className="h-[calc(100%-5rem)] p-0">
                  <ChatInterface />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="data" className="h-[calc(100vh-8rem)] overflow-y-auto">
              <DataTable />
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
};