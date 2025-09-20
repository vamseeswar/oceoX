import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Download, Search, Filter, Database, ExternalLink } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// Sample ARGO data
const sampleData = [
  {
    id: 'ARGO_001',
    floatId: '6902458',
    cycle: 127,
    date: '2024-01-15',
    lat: -45.234,
    lng: 180.567,
    temperature: 12.5,
    salinity: 35.2,
    pressure: 1023.4,
    oxygen: 6.8,
    status: 'active'
  },
  {
    id: 'ARGO_002',
    floatId: '6902459',
    cycle: 93,
    date: '2024-01-14',
    lat: 35.876,
    lng: -75.234,
    temperature: 18.3,
    salinity: 36.1,
    pressure: 1019.2,
    oxygen: 7.2,
    status: 'active'
  },
  {
    id: 'ARGO_003',
    floatId: '6902460',
    cycle: 156,
    date: '2024-01-13',
    lat: -20.123,
    lng: 165.789,
    temperature: 25.2,
    salinity: 35.8,
    pressure: 1015.7,
    oxygen: 5.9,
    status: 'active'
  },
  {
    id: 'ARGO_004',
    floatId: '6902461',
    cycle: 78,
    date: '2024-01-12',
    lat: 55.345,
    lng: -30.456,
    temperature: 8.7,
    salinity: 34.9,
    pressure: 1028.1,
    oxygen: 8.1,
    status: 'maintenance'
  },
  {
    id: 'ARGO_005',
    floatId: '6902462',
    cycle: 201,
    date: '2024-01-11',
    lat: -10.567,
    lng: -160.234,
    temperature: 28.1,
    salinity: 35.5,
    pressure: 1012.3,
    oxygen: 5.4,
    status: 'active'
  },
];

export const DataTable = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  const filteredData = sampleData.filter(item => {
    const matchesSearch = item.floatId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleRowSelect = (id: string) => {
    setSelectedRows(prev => 
      prev.includes(id) 
        ? prev.filter(rowId => rowId !== id)
        : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedRows(
      selectedRows.length === filteredData.length 
        ? [] 
        : filteredData.map(item => item.id)
    );
  };

  const exportData = (format: 'csv' | 'netcdf') => {
    const dataToExport = selectedRows.length > 0 
      ? filteredData.filter(item => selectedRows.includes(item.id))
      : filteredData;
    
    // Simulate download
    const dataStr = format === 'csv' 
      ? convertToCSV(dataToExport)
      : 'NetCDF export would be generated here';
    
    const blob = new Blob([dataStr], { type: format === 'csv' ? 'text/csv' : 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `argo_data.${format}`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const convertToCSV = (data: any[]) => {
    const headers = Object.keys(data[0]).join(',');
    const rows = data.map(item => Object.values(item).join(','));
    return [headers, ...rows].join('\n');
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      active: 'bg-green-100 text-green-800',
      maintenance: 'bg-yellow-100 text-yellow-800',
      inactive: 'bg-red-100 text-red-800'
    };
    return (
      <Badge className={variants[status as keyof typeof variants] || 'bg-gray-100 text-gray-800'}>
        {status}
      </Badge>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold text-foreground">ARGO Data Explorer</h2>
        <p className="text-muted-foreground">
          Browse, filter, and export oceanographic data from ARGO float measurements
        </p>
      </div>

      {/* Controls */}
      <Card className="shadow-surface">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5 text-primary" />
            Data Controls
          </CardTitle>
          <CardDescription>
            Search and filter the dataset, then export your selection
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by Float ID or Record ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex gap-2">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => exportData('csv')}
                disabled={filteredData.length === 0}
              >
                <Download className="h-4 w-4 mr-2" />
                CSV
              </Button>

              <Button
                variant="outline"
                onClick={() => exportData('netcdf')}
                disabled={filteredData.length === 0}
              >
                <Download className="h-4 w-4 mr-2" />
                NetCDF
              </Button>
            </div>
          </div>

          {selectedRows.length > 0 && (
            <div className="mt-4 p-3 bg-primary/10 rounded-lg">
              <p className="text-sm text-primary font-medium">
                {selectedRows.length} rows selected
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card className="shadow-surface">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <input
                      type="checkbox"
                      checked={selectedRows.length === filteredData.length && filteredData.length > 0}
                      onChange={handleSelectAll}
                      className="rounded border-gray-300"
                    />
                  </TableHead>
                  <TableHead>Float ID</TableHead>
                  <TableHead>Cycle</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Position</TableHead>
                  <TableHead>Temperature</TableHead>
                  <TableHead>Salinity</TableHead>
                  <TableHead>Pressure</TableHead>
                  <TableHead>Oxygen</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredData.map((item) => (
                  <TableRow key={item.id} className="hover:bg-muted/50">
                    <TableCell>
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(item.id)}
                        onChange={() => handleRowSelect(item.id)}
                        className="rounded border-gray-300"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{item.floatId}</TableCell>
                    <TableCell>{item.cycle}</TableCell>
                    <TableCell>{item.date}</TableCell>
                    <TableCell className="font-mono text-xs">
                      {item.lat.toFixed(2)}°N<br />
                      {item.lng.toFixed(2)}°E
                    </TableCell>
                    <TableCell>{item.temperature}°C</TableCell>
                    <TableCell>{item.salinity} PSU</TableCell>
                    <TableCell>{item.pressure} hPa</TableCell>
                    <TableCell>{item.oxygen} mg/L</TableCell>
                    <TableCell>{getStatusBadge(item.status)}</TableCell>
                    <TableCell>
                      <Button size="sm" variant="ghost">
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="shadow-surface">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{filteredData.length}</div>
            <div className="text-sm text-muted-foreground">Records Shown</div>
          </CardContent>
        </Card>
        <Card className="shadow-surface">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{selectedRows.length}</div>
            <div className="text-sm text-muted-foreground">Selected</div>
          </CardContent>
        </Card>
        <Card className="shadow-surface">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">
              {filteredData.filter(item => item.status === 'active').length}
            </div>
            <div className="text-sm text-muted-foreground">Active Floats</div>
          </CardContent>
        </Card>
        <Card className="shadow-surface">
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">
              {new Set(filteredData.map(item => item.date)).size}
            </div>
            <div className="text-sm text-muted-foreground">Collection Days</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};