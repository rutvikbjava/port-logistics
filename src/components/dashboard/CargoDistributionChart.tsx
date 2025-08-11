import { PieChart } from 'lucide-react';

export default function CargoDistributionChart() {
  const data = [
    { type: 'Containers', value: 45, color: 'bg-blue-500' },
    { type: 'Bulk Cargo', value: 30, color: 'bg-green-500' },
    { type: 'Liquid Cargo', value: 15, color: 'bg-orange-500' },
    { type: 'General Cargo', value: 10, color: 'bg-purple-500' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Cargo Distribution</h3>
        <PieChart className="w-5 h-5 text-gray-400" />
      </div>
      
      <div className="space-y-4">
        {data.map((item) => (
          <div key={item.type} className="flex items-center justify-between">
            <div className="flex items-center">
              <div className={`w-4 h-4 rounded-full ${item.color} mr-3`}></div>
              <span className="text-sm font-medium text-gray-700">{item.type}</span>
            </div>
            <div className="flex items-center">
              <span className="text-sm font-bold text-gray-900 mr-2">{item.value}%</span>
              <div className="w-16 bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${item.color}`}
                  style={{ width: `${item.value}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}