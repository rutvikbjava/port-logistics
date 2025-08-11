import { useState } from 'react';
import { Users, UserPlus, Shield, Activity, Database, Settings } from 'lucide-react';

interface User {
  id: string;
  username: string;
  name: string;
  role: string;
  status: 'active' | 'inactive';
  lastLogin: string;
}

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState('users');

  const users: User[] = [
    {
      id: '1',
      username: 'admin',
      name: 'System Administrator',
      role: 'admin',
      status: 'active',
      lastLogin: '2024-01-15 10:30'
    },
    {
      id: '2',
      username: 'operator1',
      name: 'John Operator',
      role: 'operator',
      status: 'active',
      lastLogin: '2024-01-15 09:15'
    },
    {
      id: '3',
      username: 'customs1',
      name: 'Jane Customs',
      role: 'customs',
      status: 'active',
      lastLogin: '2024-01-14 16:45'
    },
    {
      id: '4',
      username: 'supervisor1',
      name: 'Mike Supervisor',
      role: 'supervisor',
      status: 'inactive',
      lastLogin: '2024-01-10 14:22'
    }
  ];

  const systemLogs = [
    { id: 1, timestamp: '2024-01-15 10:35', action: 'User login', user: 'admin', details: 'Successful login' },
    { id: 2, timestamp: '2024-01-15 10:30', action: 'Vessel added', user: 'operator1', details: 'MV Ocean Star added to system' },
    { id: 3, timestamp: '2024-01-15 09:45', action: 'Cargo updated', user: 'operator1', details: 'Status changed to loaded' },
    { id: 4, timestamp: '2024-01-15 09:15', action: 'User login', user: 'operator1', details: 'Successful login' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
        <div className="flex items-center space-x-2">
          <Settings className="w-5 h-5 text-gray-400" />
          <span className="text-sm text-gray-500">System Administration</span>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-sm">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('users')}
              className={`py-4 text-sm font-medium border-b-2 ${
                activeTab === 'users'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Users className="w-4 h-4 inline mr-2" />
              Users
            </button>
            <button
              onClick={() => setActiveTab('roles')}
              className={`py-4 text-sm font-medium border-b-2 ${
                activeTab === 'roles'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Shield className="w-4 h-4 inline mr-2" />
              Roles
            </button>
            <button
              onClick={() => setActiveTab('logs')}
              className={`py-4 text-sm font-medium border-b-2 ${
                activeTab === 'logs'
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Activity className="w-4 h-4 inline mr-2" />
              System Logs
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'users' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">User Management</h3>
                <button className="bg-red-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-red-700 transition-colors">
                  <UserPlus className="w-4 h-4" />
                  <span>Add User</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        User
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Role
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Last Login
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{user.name}</div>
                            <div className="text-sm text-gray-500">{user.username}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-800 capitalize">
                            {user.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            user.status === 'active' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {new Date(user.lastLogin).toLocaleString()}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <button className="text-blue-600 hover:text-blue-700">Edit</button>
                          <button className="text-red-600 hover:text-red-700">Disable</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'roles' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">Role Management</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {['admin', 'operator', 'customs', 'supervisor'].map((role) => (
                  <div key={role} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-gray-900 capitalize">{role}</h4>
                      <Shield className="w-5 h-5 text-gray-400" />
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {role === 'admin' && 'Full system access and management'}
                      {role === 'operator' && 'Port operations and vessel management'}
                      {role === 'customs' && 'Customs clearance and documentation'}
                      {role === 'supervisor' && 'Oversight and monitoring access'}
                    </p>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      Edit Permissions
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'logs' && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900">System Activity Logs</h3>
              <div className="space-y-3">
                {systemLogs.map((log) => (
                  <div key={log.id} className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <Database className="w-5 h-5 text-gray-400" />
                        <div>
                          <p className="text-sm font-medium text-gray-900">{log.action}</p>
                          <p className="text-xs text-gray-500">by {log.user} • {log.details}</p>
                        </div>
                      </div>
                      <span className="text-xs text-gray-500">
                        {new Date(log.timestamp).toLocaleString()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}