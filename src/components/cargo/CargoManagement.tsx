import { useState } from 'react';
import { Search, Plus, Package, MapPin, Truck, Edit, Trash2, Eye } from 'lucide-react';
import { useData, type Cargo } from '../../contexts/DataContext';
import Modal from '../common/Modal';
import CargoForm from './CargoForm';

export default function CargoManagement() {
  const { cargo, deleteCargo } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingCargo, setEditingCargo] = useState<Cargo | null>(null);
  const [viewingCargo, setViewingCargo] = useState<Cargo | null>(null);

  const statusColors = {
    loading: 'bg-yellow-100 text-yellow-800',
    loaded: 'bg-green-100 text-green-800',
    unloading: 'bg-blue-100 text-blue-800',
    storage: 'bg-purple-100 text-purple-800',
    dispatched: 'bg-gray-100 text-gray-800'
  };

  const typeColors = {
    container: 'bg-blue-500',
    bulk: 'bg-green-500',
    liquid: 'bg-orange-500',
    general: 'bg-purple-500'
  };

  const priorityColors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-yellow-100 text-yellow-800',
    high: 'bg-red-100 text-red-800'
  };

  const filteredCargo = cargo.filter(item => {
    const matchesSearch = item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.vessel.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.destination.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || item.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this cargo?')) {
      deleteCargo(id);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Cargo Management</h1>
        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-green-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-green-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Cargo</span>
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
                placeholder="Search cargo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
          <div>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="container">Container</option>
              <option value="bulk">Bulk Cargo</option>
              <option value="liquid">Liquid Cargo</option>
              <option value="general">General Cargo</option>
            </select>
          </div>
        </div>
      </div>

      {/* Cargo List */}
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Cargo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Vessel
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Destination
                </th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCargo.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Package className="w-5 h-5 text-green-600 mr-3" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{item.id}</div>
                        <div className="text-sm text-gray-500">{item.weight}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full ${typeColors[item.type]} mr-2`}></div>
                      <span className="text-sm text-gray-900 capitalize">{item.type}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[item.status]}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.vessel}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 text-gray-400 mr-1" />
                      <span className="text-sm text-gray-900">{item.location}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Truck className="w-4 h-4 text-gray-400 mr-1" />
                      <span className="text-sm text-gray-900">{item.destination}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex items-center justify-end space-x-2">
                      <button
                        onClick={() => setViewingCargo(item)}
                        className="text-blue-600 hover:text-blue-900 p-1"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setEditingCargo(item)}
                        className="text-green-600 hover:text-green-900 p-1"
                        title="Edit"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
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
        title="Add New Cargo"
        size="lg"
      >
        <CargoForm onClose={() => setShowAddModal(false)} />
      </Modal>

      <Modal
        isOpen={!!editingCargo}
        onClose={() => setEditingCargo(null)}
        title="Edit Cargo"
        size="lg"
      >
        {editingCargo && (
          <CargoForm 
            cargo={editingCargo} 
            onClose={() => setEditingCargo(null)} 
          />
        )}
      </Modal>

      <Modal
        isOpen={!!viewingCargo}
        onClose={() => setViewingCargo(null)}
        title="Cargo Details"
        size="md"
      >
        {viewingCargo && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Cargo ID</label>
                <p className="text-sm text-gray-900">{viewingCargo.id}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Type</label>
                <div className="flex items-center">
                  <div className={`w-3 h-3 rounded-full ${typeColors[viewingCargo.type]} mr-2`}></div>
                  <span className="text-sm text-gray-900 capitalize">{viewingCargo.type}</span>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[viewingCargo.status]}`}>
                  {viewingCargo.status}
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Priority</label>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${priorityColors[viewingCargo.priority || 'medium']}`}>
                  {viewingCargo.priority || 'medium'}
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Vessel</label>
                <p className="text-sm text-gray-900">{viewingCargo.vessel}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Weight</label>
                <p className="text-sm text-gray-900">{viewingCargo.weight}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Location</label>
                <p className="text-sm text-gray-900">{viewingCargo.location}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Destination</label>
                <p className="text-sm text-gray-900">{viewingCargo.destination}</p>
              </div>
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <p className="text-sm text-gray-900">{viewingCargo.description || 'No description provided'}</p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}