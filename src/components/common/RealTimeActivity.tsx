import React, { useState, useEffect } from 'react';
import { socketService } from '../../services/socket';

interface Activity {
  id: string;
  type: string;
  description: string;
  createdAt: string;
  user?: {
    name: string;
  };
}

const RealTimeActivity: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    // Listen for real-time activity updates
    socketService.onActivityUpdate((activity: Activity) => {
      setActivities(prev => [activity, ...prev.slice(0, 9)]); // Keep last 10 activities
    });

    return () => {
      // Cleanup socket listeners
      socketService.disconnect();
    };
  }, []);

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'VESSEL_ARRIVED':
        return '🚢';
      case 'VESSEL_DEPARTED':
        return '⛵';
      case 'CARGO_LOADED':
        return '📦';
      case 'CARGO_UNLOADED':
        return '📋';
      case 'YARD_UPDATE':
        return '🏗️';
      case 'USER_LOGIN':
        return '👤';
      default:
        return '📝';
    }
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString();
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center">
        <span className="mr-2">🔴</span>
        Real-Time Activity
      </h3>
      
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {activities.length === 0 ? (
          <div className="text-gray-500 text-center py-8">
            <div className="text-4xl mb-2">📡</div>
            <p>Waiting for real-time updates...</p>
          </div>
        ) : (
          activities.map((activity) => (
            <div
              key={activity.id}
              className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <div className="text-2xl">{getActivityIcon(activity.type)}</div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {activity.description}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-xs text-gray-500">
                    {activity.user?.name || 'System'}
                  </span>
                  <span className="text-xs text-gray-400">
                    {formatTime(activity.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RealTimeActivity; 