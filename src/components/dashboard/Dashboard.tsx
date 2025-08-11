import { Ship, Package, Warehouse, Clock, TrendingUp, Activity } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import KPICard from './KPICard';
import VesselTrafficChart from './VesselTrafficChart';
import CargoDistributionChart from './CargoDistributionChart';
import RecentActivity from './RecentActivity';
import RealTimeActivity from '../common/RealTimeActivity';
import { useState } from 'react';
import Modal from '../common/Modal';
import VesselForm from '../vessels/VesselForm';
import CargoForm from '../cargo/CargoForm';

export default function Dashboard() {
  const { getAnalytics } = useData();
  const analytics = getAnalytics();
  const [showVesselModal, setShowVesselModal] = useState(false);
  const [showCargoModal, setShowCargoModal] = useState(false);

  const kpiData = [
    {
      title: 'Vessels In Port',
      value: analytics.totalVessels.toString(),
      change: '+2',
      changeType: 'increase' as const,
      icon: Ship,
      color: 'blue' as const
    },
    {
      title: 'Cargo Being Handled',
      value: analytics.totalCargo.toString(),
      change: '+156',
      changeType: 'increase' as const,
      icon: Package,
      color: 'green' as const
    },
    {
      title: 'Yard Utilization',
      value: `${analytics.yardUtilization}%`,
      change: '-3%',
      changeType: 'decrease' as const,
      icon: Warehouse,
      color: 'orange' as const
    },
    {
      title: 'Active Freight',
      value: analytics.activeFreight.toString(),
      change: '+5',
      changeType: 'increase' as const,
      icon: Clock,
      color: 'purple' as const
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Activity className="w-4 h-4" />
          <span>Last updated: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => (
          <KPICard key={index} {...kpi} />
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VesselTrafficChart />
        <CargoDistributionChart />
      </div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setShowVesselModal(true)}
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
            >
              <Ship className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Add Vessel</p>
            </button>
            <button 
              onClick={() => setShowCargoModal(true)}
              className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors"
            >
              <Package className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Add Cargo</p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors">
              <TrendingUp className="w-8 h-8 text-purple-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">View Reports</p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-orange-500 hover:bg-orange-50 transition-colors">
              <Warehouse className="w-8 h-8 text-orange-600 mx-auto mb-2" />
              <p className="text-sm font-medium text-gray-900">Yard Status</p>
            </button>
          </div>
        </div>

        <RecentActivity />
      </div>

      {/* Real-time Activity */}
      <div className="grid grid-cols-1 gap-6">
        <RealTimeActivity />
      </div>

      {/* Modals */}
      <Modal
        isOpen={showVesselModal}
        onClose={() => setShowVesselModal(false)}
        title="Add New Vessel"
        size="lg"
      >
        <VesselForm onClose={() => setShowVesselModal(false)} />
      </Modal>

      <Modal
        isOpen={showCargoModal}
        onClose={() => setShowCargoModal(false)}
        title="Add New Cargo"
        size="lg"
      >
        <CargoForm onClose={() => setShowCargoModal(false)} />
      </Modal>
    </div>
  );
}