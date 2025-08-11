import { BarChart3 } from 'lucide-react';

export default function VesselTrafficChart() {
  const data = [
    { day: 'Mon', vessels: 12 },
    { day: 'Tue', vessels: 19 },
    { day: 'Wed', vessels: 15 },
    { day: 'Thu', vessels: 22 },
    { day: 'Fri', vessels: 18 },
    { day: 'Sat', vessels: 8 },
    { day: 'Sun', vessels: 6 }
  ];

  const maxVessels = Math.max(...data.map(d => d.vessels));

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Weekly Vessel Traffic</h3>
        <BarChart3 className="w-5 h-5 text-gray-400" />
      </div>
      
      <div className="space-y-4">
        {data.map((item) => (
          <div key={item.day} className="flex items-center">
            <div className="w-8 text-sm font-medium text-gray-600">{item.day}</div>
            <div className="flex-1 mx-4">
              <div className="bg-gray-200 rounded-full h-6 relative">
                <div
                  className="bg-blue-600 h-6 rounded-full flex items-center justify-end pr-2"
                  style={{ width: `${(item.vessels / maxVessels) * 100}%` }}
                >
                  <span className="text-white text-xs font-medium">{item.vessels}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}