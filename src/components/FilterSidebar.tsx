import { useState } from "react";
import { Calendar, MapPin, Database, Waves, RefreshCw, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

interface FilterSidebarProps {
  onFiltersChange: (filters: any) => void;
}

export const FilterSidebar = ({ onFiltersChange }: FilterSidebarProps) => {
  const [filters, setFilters] = useState({
    dataset: '',
    region: '',
    parameters: [] as string[],
    timeRange: { start: '', end: '' }
  });

  const datasets = [
    { value: 'argo-netcdf', label: 'ARGO NetCDF' },
    { value: 'ctd-insitu', label: 'In-situ CTD' },
    { value: 'bgc-insitu', label: 'In-situ BGC' },
    { value: 'satellite', label: 'Satellite Data' }
  ];

  const regions = [
    { value: 'global', label: 'Global Ocean' },
    { value: 'indian', label: 'Indian Ocean' },
    { value: 'pacific', label: 'Pacific Ocean' },
    { value: 'atlantic', label: 'Atlantic Ocean' },
    { value: 'southern', label: 'Southern Ocean' }
  ];

  const parameters = [
    { value: 'temperature', label: 'Temperature', color: 'bg-red-100 text-red-800' },
    { value: 'salinity', label: 'Salinity', color: 'bg-blue-100 text-blue-800' },
    { value: 'oxygen', label: 'Oxygen', color: 'bg-green-100 text-green-800' },
    { value: 'chlorophyll', label: 'Chlorophyll', color: 'bg-emerald-100 text-emerald-800' },
    { value: 'nitrate', label: 'Nitrate', color: 'bg-purple-100 text-purple-800' }
  ];

  const handleParameterToggle = (paramValue: string) => {
    const newParams = filters.parameters.includes(paramValue)
      ? filters.parameters.filter(p => p !== paramValue)
      : [...filters.parameters, paramValue];
    
    const newFilters = { ...filters, parameters: newParams };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleFilterChange = (key: string, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleRefresh = () => {
    // Trigger data refresh
    onFiltersChange(filters);
  };

  return (
    <div className="w-80 bg-card border-r border-border p-6 space-y-6 overflow-y-auto">
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold text-foreground">Data Filters</h2>
        </div>
        <p className="text-sm text-muted-foreground">Configure your ocean data selection</p>
      </div>

      {/* Dataset Selection */}
      <Card className="shadow-surface">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Database className="h-4 w-4 text-primary" />
            Dataset
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <Select value={filters.dataset} onValueChange={(value) => handleFilterChange('dataset', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select dataset" />
            </SelectTrigger>
            <SelectContent>
              {datasets.map((dataset) => (
                <SelectItem key={dataset.value} value={dataset.value}>
                  {dataset.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Region Selection */}
      <Card className="shadow-surface">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-primary" />
            Region
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <Select value={filters.region} onValueChange={(value) => handleFilterChange('region', value)}>
            <SelectTrigger>
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent>
              {regions.map((region) => (
                <SelectItem key={region.value} value={region.value}>
                  {region.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Parameters */}
      <Card className="shadow-surface">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Waves className="h-4 w-4 text-primary" />
            Parameters
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          <div className="grid gap-2">
            {parameters.map((param) => (
              <div
                key={param.value}
                className={`flex items-center gap-2 p-2 rounded-md cursor-pointer transition-colors ${
                  filters.parameters.includes(param.value) 
                    ? 'bg-primary/10 border border-primary/20' 
                    : 'hover:bg-muted/50'
                }`}
                onClick={() => handleParameterToggle(param.value)}
              >
                <div className={`w-3 h-3 rounded-full ${param.color.split(' ')[0]} border-2 ${
                  filters.parameters.includes(param.value) ? 'border-primary' : 'border-muted'
                }`} />
                <span className="text-sm">{param.label}</span>
              </div>
            ))}
          </div>
          
          {filters.parameters.length > 0 && (
            <>
              <Separator />
              <div className="space-y-2">
                <span className="text-xs text-muted-foreground">Selected:</span>
                <div className="flex flex-wrap gap-1">
                  {filters.parameters.map((paramValue) => {
                    const param = parameters.find(p => p.value === paramValue);
                    return (
                      <Badge
                        key={paramValue}
                        variant="secondary"
                        className="text-xs cursor-pointer hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => handleParameterToggle(paramValue)}
                      >
                        {param?.label} ×
                      </Badge>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Time Range */}
      <Card className="shadow-surface">
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-primary" />
            Time Range
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-0 space-y-3">
          <div className="space-y-2">
            <label className="text-xs text-muted-foreground">Start Date</label>
            <input
              type="date"
              className="w-full px-3 py-2 text-sm border border-input rounded-md bg-background"
              value={filters.timeRange.start}
              onChange={(e) => handleFilterChange('timeRange', { ...filters.timeRange, start: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs text-muted-foreground">End Date</label>
            <input
              type="date"
              className="w-full px-3 py-2 text-sm border border-input rounded-md bg-background"
              value={filters.timeRange.end}
              onChange={(e) => handleFilterChange('timeRange', { ...filters.timeRange, end: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Refresh Button */}
      <Button 
        onClick={handleRefresh}
        className="w-full bg-gradient-ocean-surface hover:bg-gradient-ocean-twilight shadow-ocean"
        size="lg"
      >
        <RefreshCw className="h-4 w-4 mr-2" />
        Refresh Data
      </Button>
    </div>
  );
};