import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Ship,
  Package,
  Warehouse,
  Truck,
  BarChart3,
  Settings,
  Anchor
} from 'lucide-react';
import { useAuth } from '../../contexts/useAuth';

interface SidebarProps {
  isOpen: boolean;
}

export default function Sidebar({ isOpen }: SidebarProps) {
  const { user } = useAuth();

  const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/vessels', icon: Ship, label: 'Vessels' },
    { to: '/cargo', icon: Package, label: 'Cargo' },
    { to: '/yard', icon: Warehouse, label: 'Yard' },
    { to: '/logistics', icon: Truck, label: 'Logistics' },
    { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  ];

  if (user?.role === 'admin') {
    navItems.push({ to: '/admin', icon: Settings, label: 'Admin' });
  }

  return (
    <div className={`bg-gray-900 text-white transition-all duration-300 ${isOpen ? 'w-64' : 'w-20'}`}>
      <div className="p-4">
        <div className="flex items-center space-x-3">
          <Anchor className="w-8 h-8 text-blue-400" />
          {isOpen && (
            <div>
              <h1 className="text-xl font-bold">PortOS</h1>
              <p className="text-xs text-gray-400">Management System</p>
            </div>
          )}
        </div>
      </div>

      <nav className="mt-8">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white transition-colors ${
                isActive ? 'bg-blue-600 text-white border-r-4 border-blue-400' : ''
              }`
            }
          >
            <item.icon className="w-5 h-5" />
            {isOpen && <span className="ml-3">{item.label}</span>}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}