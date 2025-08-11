import { useState } from 'react';
import { Search, Plus, Truck, Route, MapPin, Clock } from 'lucide-react';

interface Freight {
  id: string;
  cargoId: string;
  mode: 'road' | 'rail' | 'sea';
  vehicleId: string;
  route: string;
  status: 'scheduled' | 'in-transit' | 'delivered' | 'delayed';
  departure: string;
  eta: string;
  driver?: string;
}

export default function LogisticsModule() {
  const [searchTerm, setSearchTerm] = useState('');
  const [modeFilter, setModeFilter] = useState('all');

  const freight: Freight[] = [
    {
      id: 'F001',
      cargoId: 'C001',
      mode: 'road',
      vehicleId: 'TR-001',
      route: 'Port → Hamburg',
      status: 'in-transit',
      departure: '2024-01-15 10:00',
      eta: '2024-01-15 18:00',
      driver: 'John Smith'
    },
    {
      id: 'F002',
      cargoId: 'C002',
      mode: 'rail',
      vehicleId: 'RW-005',
      route: 'Port → Rotterdam',
      status: 'scheduled',
      departure: '2024-01-16 06:00',
      eta: '2024-01-16 14:00'
    },
    {
      id: 'F003',
      cargoId: 'C003',
      mode: 'road',
      vehicleId: 'TR-003',
      route: 'Port → Antwerp',
      status: 'delivered',
      departure: '2024-01-14 08:00',
      eta: '2024-01-14 16:00',
      driver: 'Mike Johnson'
    },
    {
      id: 'F004',
      cargoId: 'C004',
      mode: 'road',
      vehicleId: 'TR-007',
      route: 'Port → London',
      status: 'delayed',
      departure: '2024-01-15 12:00',
      eta: '2024-01-15 22:00',
      driver: 'Sarah Wilson'
    }
  ];

  const statusColors = {
    scheduled: 'bg-blue-100 text-blue-800',
    'in-transit': 'bg-yellow-100 text-yellow-800',
    delivered: 'bg-green-100 text-green-800',
    delayed: 'bg-red-100 text-red-800'
  };

  const modeIcons = {
    road: Truck,
    rail: Route,
    sea: MapPin
  };

  const filteredFreight = freight.filter(item => {
    const matchesSearch = item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.cargoId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.vehicleId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesMode = modeFilter === 'all' || item.mode === modeFilter;
    return matchesSearch && matchesMode;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Logistics & Transport</h1>
        <button className="bg-purple-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-purple-700 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Schedule Transport</span>
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search freight..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
          <select
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="all">All Modes</option>
            <option value="road">Road</option>
            <option value="rail">Rail</option>
            <option value="sea">Sea</option>
          </select>
        </div>
      </div>

      {/* Route Optimization Tool */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Route Optimization</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Source</label>
            <input
              type="text"
              placeholder="Enter source location"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Destination</label>
            <input
              type="text"
              placeholder="Enter destination"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-end">
            <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700 transition-colors">
              Optimize Route
            </button>
          </div>
        </div>
      </div>

      {/* Freight Table */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Freight
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Mode & Vehicle
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Route
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Schedule
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredFreight.map((item) => {
                const ModeIcon = modeIcons[item.mode];
                return (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.id}</div>
                        <div className="text-sm text-gray-500">Cargo: {item.cargoId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <ModeIcon className="w-5 h-5 text-purple-600 mr-2" />
                        <div>
                          <div className="text-sm font-medium text-gray-900 capitalize">{item.mode}</div>
                          <div className="text-sm text-gray-500">{item.vehicleId}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.route}</div>
                      {item.driver && (
                        <div className="text-sm text-gray-500">Driver: {item.driver}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="space-y-1">
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 text-green-600 mr-1" />
                          <span>Dep: {new Date(item.departure).toLocaleString()}</span>
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 text-blue-600 mr-1" />
                          <span>ETA: {new Date(item.eta).toLocaleString()}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[item.status]}`}>
                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <button className="text-purple-600 hover:text-purple-700">Track</button>
                      <button className="text-blue-600 hover:text-blue-700">Edit</button>
                      <button className="text-green-600 hover:text-green-700">Contact</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}