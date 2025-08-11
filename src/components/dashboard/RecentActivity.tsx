import { Clock, Ship, Package, Truck, User, Settings } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

export default function RecentActivity() {
  const { systemLogs } = useData();

  const getActivityIcon = (action: string) => {
    if (action.toLowerCase().includes('vessel')) return Ship;
    if (action.toLowerCase().includes('cargo')) return Package;
    if (action.toLowerCase().includes('freight') || action.toLowerCase().includes('transport')) return Truck;
    if (action.toLowerCase().includes('user')) return User;
    if (action.toLowerCase().includes('system') || action.toLowerCase().includes('admin')) return Settings;
    return Clock;
  };

  const getStatusColor = (severity?: string) => {
    switch (severity) {
      case 'error':
        return 'text-red-600 bg-red-100';
      case 'warning':
        return 'text-orange-600 bg-orange-100';
      case 'info':
      default:
        return 'text-blue-600 bg-blue-100';
    }
  };

  const formatTime = (timestamp: string) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - activityTime.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
    return `${Math.floor(diffInMinutes / 1440)} days ago`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        <Clock className="w-5 h-5 text-gray-400" />
      </div>
      
      <div className="space-y-4">
        {systemLogs.slice(0, 8).map((activity) => {
          const Icon = getActivityIcon(activity.action);
          return (
            <div key={activity.id} className="flex items-start space-x-3">
              <div className={`p-2 rounded-full ${getStatusColor(activity.severity)}`}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                <p className="text-xs text-gray-500">{activity.details}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {formatTime(activity.timestamp)} • {activity.user}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      
      <button className="w-full mt-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
        View all activities
      </button>
    </div>
  );
}