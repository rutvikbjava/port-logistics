import { useState } from 'react';
import { useData, type Vessel } from '../../contexts/DataContext';

interface VesselFormProps {
  vessel?: Vessel;
  onClose: () => void;
}

export default function VesselForm({ vessel, onClose }: VesselFormProps) {
  const { addVessel, updateVessel } = useData();
  const [formData, setFormData] = useState({
    name: vessel?.name || '',
    size: vessel?.size || '',
    arrival: vessel?.arrival || '',
    departure: vessel?.departure || '',
    status: vessel?.status || 'scheduled',
    berth: vessel?.berth || '',
    cargo: vessel?.cargo || '',
    captain: vessel?.captain || '',
    capacity: vessel?.capacity || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (vessel) {
      updateVessel(vessel.id, formData);
    } else {
      addVessel(formData);
    }
    
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Vessel Name *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter vessel name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Size *
          </label>
          <input
            type="text"
            required
            value={formData.size}
            onChange={(e) => setFormData({ ...formData, size: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Large (180m)"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Arrival Date & Time *
          </label>
          <input
            type="datetime-local"
            required
            value={formData.arrival}
            onChange={(e) => setFormData({ ...formData, arrival: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Departure Date & Time *
          </label>
          <input
            type="datetime-local"
            required
            value={formData.departure}
            onChange={(e) => setFormData({ ...formData, departure: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status *
          </label>
          <select
            required
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as Vessel['status'] })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="scheduled">Scheduled</option>
            <option value="arriving">Arriving</option>
            <option value="docked">Docked</option>
            <option value="departing">Departing</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Berth *
          </label>
          <input
            type="text"
            required
            value={formData.berth}
            onChange={(e) => setFormData({ ...formData, berth: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Berth 5"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Cargo Type *
          </label>
          <input
            type="text"
            required
            value={formData.cargo}
            onChange={(e) => setFormData({ ...formData, cargo: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Containers, Bulk Cargo"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Captain
          </label>
          <input
            type="text"
            value={formData.captain}
            onChange={(e) => setFormData({ ...formData, captain: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Captain name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Capacity
          </label>
          <input
            type="text"
            value={formData.capacity}
            onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., 5000 TEU"
          />
        </div>
      </div>

      <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {vessel ? 'Update Vessel' : 'Add Vessel'}
        </button>
      </div>
    </form>
  );
} 