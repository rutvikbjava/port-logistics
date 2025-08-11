import { useState } from 'react';
import { Search, Plus, Ship, MapPin, Clock, Edit, Trash2, Eye } from 'lucide-react';
import { useData, type Vessel } from '../../contexts/DataContext';
import Modal from '../common/Modal';
import VesselForm from './VesselForm';

export default function VesselManagement() {
  const { vessels, deleteVessel } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingVessel, setEditingVessel] = useState<Vessel | null>(null);
  const [viewingVessel, setViewingVessel] = useState<Vessel | null>(null);

  const statusColors = {
    docked: 'bg-green-100 text-green-800',
    arriving: 'bg-blue-100 text-blue-800',
    departing: 'bg-orange-100 text-orange-800',
    scheduled: 'bg-gray-100 text-gray-800'
  };

  const filteredVessels = vessels.filter(vessel => {
    const matchesSearch = vessel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vessel.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         vessel.berth.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || vessel.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this vessel?')) {
      deleteVessel(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Vessel Management</h1>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Vessel</span>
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
                placeholder="Search vessels..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="scheduled">Scheduled</option>
              <option value="arriving">Arriving</option>
              <option value="docked">Docked</option>
              <option value="departing">Departing</option>
            </select>
          </div>
        </div>
      </div>

      {/* Vessels List */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vessel
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Berth
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Schedule
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cargo
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredVessels.map((vessel) => (
                <tr key={vessel.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Ship className="w-5 h-5 text-blue-600 mr-3" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{vessel.name}</div>
                        <div className="text-sm text-gray-500">{vessel.size}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[vessel.status]}`}>
                      {vessel.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 text-gray-400 mr-1" />
                      <span className="text-sm text-gray-900">{vessel.berth}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div>Arrival: {new Date(vessel.arrival).toLocaleString()}</div>
                      <div>Departure: {new Date(vessel.departure).toLocaleString()}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {vessel.cargo}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => setViewingVessel(vessel)}
                        className="text-blue-600 hover:text-blue-900 p-1"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setEditingVessel(vessel)}
                        className="text-green-600 hover:text-green-900 p-1"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(vessel.id)}
                        className="text-red-600 hover:text-red-900 p-1"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <Modal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Add New Vessel"
        size="lg"
      >
        <VesselForm onClose={() => setShowAddModal(false)} />
      </Modal>

      <Modal
        isOpen={!!editingVessel}
        onClose={() => setEditingVessel(null)}
        title="Edit Vessel"
        size="lg"
      >
        {editingVessel && (
          <VesselForm 
            vessel={editingVessel} 
            onClose={() => setEditingVessel(null)} 
          />
        )}
      </Modal>

      <Modal
        isOpen={!!viewingVessel}
        onClose={() => setViewingVessel(null)}
        title="Vessel Details"
        size="md"
      >
        {viewingVessel && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Vessel Name</label>
                <p className="text-sm text-gray-900">{viewingVessel.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Size</label>
                <p className="text-sm text-gray-900">{viewingVessel.size}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[viewingVessel.status]}`}>
                  {viewingVessel.status}
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Berth</label>
                <p className="text-sm text-gray-900">{viewingVessel.berth}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Captain</label>
                <p className="text-sm text-gray-900">{viewingVessel.captain || 'Not specified'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Capacity</label>
                <p className="text-sm text-gray-900">{viewingVessel.capacity || 'Not specified'}</p>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700">Cargo Type</label>
                <p className="text-sm text-gray-900">{viewingVessel.cargo}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Arrival</label>
                <p className="text-sm text-gray-900">{new Date(viewingVessel.arrival).toLocaleString()}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Departure</label>
                <p className="text-sm text-gray-900">{new Date(viewingVessel.departure).toLocaleString()}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}