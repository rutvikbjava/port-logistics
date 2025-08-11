import { useState } from 'react';
import { Search, Grid3X3, List, Package, AlertCircle } from 'lucide-react';

interface YardSlot {
  id: string;
  location: string;
  status: 'empty' | 'occupied' | 'reserved' | 'maintenance';
  cargo?: string;
  capacity: string;
  utilization: number;
}

export default function YardManagement() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchTerm, setSearchTerm] = useState('');

  const yardSlots: YardSlot[] = Array.from({ length: 24 }, (_, i) => {
    const statuses: YardSlot['status'][] = ['empty', 'occupied', 'reserved', 'maintenance'];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    
    return {
      id: `YS${String(i + 1).padStart(3, '0')}`,
      location: `${String.fromCharCode(65 + Math.floor(i / 6))}-${String(i % 6 + 1).padStart(2, '0')}`,
      status,
      cargo: status === 'occupied' ? `C${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}` : undefined,
      capacity: '50 tons',
      utilization: status === 'occupied' ? Math.floor(Math.random() * 100) : 0
    };
  });

  const statusColors = {
    empty: 'bg-gray-100 border-gray-300 text-gray-600',
    occupied: 'bg-green-100 border-green-300 text-green-800',
    reserved: 'bg-yellow-100 border-yellow-300 text-yellow-800',
    maintenance: 'bg-red-100 border-red-300 text-red-800'
  };

  const filteredSlots = yardSlots.filter(slot =>
    slot.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
    slot.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (slot.cargo && slot.cargo.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const stats = {
    total: yardSlots.length,
    occupied: yardSlots.filter(s => s.status === 'occupied').length,
    empty: yardSlots.filter(s => s.status === 'empty').length,
    reserved: yardSlots.filter(s => s.status === 'reserved').length,
    maintenance: yardSlots.filter(s => s.status === 'maintenance').length
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Yard Management</h1>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-600'}`}
          >
            <Grid3X3 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-orange-600 text-white' : 'bg-gray-200 text-gray-600'}`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
          <div className="text-sm text-gray-600">Total Slots</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-2xl font-bold text-green-600">{stats.occupied}</div>
          <div className="text-sm text-gray-600">Occupied</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-2xl font-bold text-gray-600">{stats.empty}</div>
          <div className="text-sm text-gray-600">Empty</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-2xl font-bold text-yellow-600">{stats.reserved}</div>
          <div className="text-sm text-gray-600">Reserved</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <div className="text-2xl font-bold text-red-600">{stats.maintenance}</div>
          <div className="text-sm text-gray-600">Maintenance</div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search yard slots..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Yard Layout */}
      {viewMode === 'grid' ? (
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Yard Layout</h3>
          <div className="grid grid-cols-6 gap-4">
            {filteredSlots.map((slot) => (
              <div
                key={slot.id}
                className={`p-4 rounded-lg border-2 cursor-pointer hover:shadow-md transition-shadow ${statusColors[slot.status]}`}
              >
                <div className="text-sm font-bold">{slot.location}</div>
                <div className="text-xs mt-1">{slot.id}</div>
                {slot.cargo && (
                  <div className="flex items-center mt-2">
                    <Package className="w-3 h-3 mr-1" />
                    <span className="text-xs">{slot.cargo}</span>
                  </div>
                )}
                {slot.status === 'maintenance' && (
                  <AlertCircle className="w-4 h-4 mt-2" />
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cargo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Capacity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilization
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredSlots.map((slot) => (
                <tr key={slot.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{slot.location}</div>
                      <div className="text-sm text-gray-500">{slot.id}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[slot.status].replace('border-', 'bg-').replace('bg-gray-100', 'bg-gray-200')}`}>
                      {slot.status.charAt(0).toUpperCase() + slot.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {slot.cargo || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {slot.capacity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {slot.utilization}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <button className="text-orange-600 hover:text-orange-700">Assign</button>
                    <button className="text-blue-600 hover:text-blue-700">Move</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}