import { createContext, useContext, useState, type ReactNode } from 'react';

// Types
export interface Vessel {
  id: string;
  name: string;
  size: string;
  arrival: string;
  departure: string;
  status: 'docked' | 'arriving' | 'departing' | 'scheduled';
  berth: string;
  cargo: string;
  captain?: string;
  capacity?: string;
}

export interface Cargo {
  id: string;
  type: 'container' | 'bulk' | 'liquid' | 'general';
  vessel: string;
  location: string;
  status: 'loading' | 'loaded' | 'unloading' | 'storage' | 'dispatched';
  weight: string;
  destination: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high';
}

export interface YardSlot {
  id: string;
  location: string;
  status: 'empty' | 'occupied' | 'reserved' | 'maintenance';
  cargo?: string;
  capacity: string;
  utilization: number;
  lastUpdated?: string;
}

export interface Freight {
  id: string;
  cargoId: string;
  mode: 'road' | 'rail' | 'sea';
  vehicleId: string;
  route: string;
  status: 'scheduled' | 'in-transit' | 'delivered' | 'delayed';
  departure: string;
  eta: string;
  driver?: string;
  notes?: string;
}

export interface User {
  id: string;
  username: string;
  name: string;
  role: string;
  status: 'active' | 'inactive';
  lastLogin: string;
  email?: string;
}

export interface SystemLog {
  id: number;
  timestamp: string;
  action: string;
  user: string;
  details: string;
  severity?: 'info' | 'warning' | 'error';
}

interface DataContextType {
  // Vessels
  vessels: Vessel[];
  addVessel: (vessel: Omit<Vessel, 'id'>) => void;
  updateVessel: (id: string, updates: Partial<Vessel>) => void;
  deleteVessel: (id: string) => void;
  
  // Cargo
  cargo: Cargo[];
  addCargo: (cargo: Omit<Cargo, 'id'>) => void;
  updateCargo: (id: string, updates: Partial<Cargo>) => void;
  deleteCargo: (id: string) => void;
  
  // Yard
  yardSlots: YardSlot[];
  updateYardSlot: (id: string, updates: Partial<YardSlot>) => void;
  
  // Logistics
  freight: Freight[];
  addFreight: (freight: Omit<Freight, 'id'>) => void;
  updateFreight: (id: string, updates: Partial<Freight>) => void;
  deleteFreight: (id: string) => void;
  
  // Users
  users: User[];
  addUser: (user: Omit<User, 'id' | 'lastLogin'>) => void;
  updateUser: (id: string, updates: Partial<User>) => void;
  deleteUser: (id: string) => void;
  
  // System Logs
  systemLogs: SystemLog[];
  addSystemLog: (log: Omit<SystemLog, 'id'>) => void;
  
  // Analytics
  getAnalytics: () => {
    totalVessels: number;
    totalCargo: number;
    yardUtilization: number;
    activeFreight: number;
    revenue: string;
  };
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  // Initialize with sample data
  const [vessels, setVessels] = useState<Vessel[]>([
    {
      id: 'V001',
      name: 'MV Ocean Star',
      size: 'Large (180m)',
      arrival: '2024-01-15 08:00',
      departure: '2024-01-16 14:00',
      status: 'docked',
      berth: 'Berth 5',
      cargo: 'Containers',
      captain: 'Captain Smith',
      capacity: '5000 TEU'
    },
    {
      id: 'V002',
      name: 'Baltic Express',
      size: 'Medium (120m)',
      arrival: '2024-01-15 14:30',
      departure: '2024-01-15 22:00',
      status: 'departing',
      berth: 'Berth 2',
      cargo: 'Bulk Cargo',
      captain: 'Captain Johnson',
      capacity: '3000 tons'
    },
    {
      id: 'V003',
      name: 'Nordic Carrier',
      size: 'Large (200m)',
      arrival: '2024-01-16 06:00',
      departure: '2024-01-17 16:00',
      status: 'scheduled',
      berth: 'Berth 7',
      cargo: 'Mixed',
      captain: 'Captain Wilson',
      capacity: '8000 TEU'
    },
    {
      id: 'V004',
      name: 'Pacific Guardian',
      size: 'Small (80m)',
      arrival: '2024-01-15 16:45',
      departure: '2024-01-16 09:30',
      status: 'arriving',
      berth: 'Berth 1',
      cargo: 'Liquid Cargo',
      captain: 'Captain Brown',
      capacity: '1500 tons'
    }
  ]);

  const [cargo, setCargo] = useState<Cargo[]>([
    {
      id: 'C001',
      type: 'container',
      vessel: 'MV Ocean Star',
      location: 'Yard A-12',
      status: 'loaded',
      weight: '25.5 tons',
      destination: 'Hamburg',
      description: 'Electronics and machinery',
      priority: 'high'
    },
    {
      id: 'C002',
      type: 'bulk',
      vessel: 'Baltic Express',
      location: 'Warehouse 3',
      status: 'loading',
      weight: '500 tons',
      destination: 'Rotterdam',
      description: 'Grain and agricultural products',
      priority: 'medium'
    },
    {
      id: 'C003',
      type: 'liquid',
      vessel: 'Pacific Guardian',
      location: 'Tank 7',
      status: 'storage',
      weight: '150 tons',
      destination: 'Antwerp',
      description: 'Chemical products',
      priority: 'high'
    },
    {
      id: 'C004',
      type: 'container',
      vessel: 'Nordic Carrier',
      location: 'Yard B-05',
      status: 'dispatched',
      weight: '22.8 tons',
      destination: 'London',
      description: 'Automotive parts',
      priority: 'low'
    }
  ]);

  const [yardSlots, setYardSlots] = useState<YardSlot[]>(() => 
    Array.from({ length: 24 }, (_, i) => {
      const statuses: YardSlot['status'][] = ['empty', 'occupied', 'reserved', 'maintenance'];
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      
      return {
        id: `YS${String(i + 1).padStart(3, '0')}`,
        location: `${String.fromCharCode(65 + Math.floor(i / 6))}-${String(i % 6 + 1).padStart(2, '0')}`,
        status,
        cargo: status === 'occupied' ? `C${String(Math.floor(Math.random() * 999) + 1).padStart(3, '0')}` : undefined,
        capacity: '50 tons',
        utilization: status === 'occupied' ? Math.floor(Math.random() * 100) : 0,
        lastUpdated: new Date().toISOString()
      };
    })
  );

  const [freight, setFreight] = useState<Freight[]>([
    {
      id: 'F001',
      cargoId: 'C001',
      mode: 'road',
      vehicleId: 'TR-001',
      route: 'Port → Hamburg',
      status: 'in-transit',
      departure: '2024-01-15 10:00',
      eta: '2024-01-15 18:00',
      driver: 'John Smith',
      notes: 'Priority delivery'
    },
    {
      id: 'F002',
      cargoId: 'C002',
      mode: 'rail',
      vehicleId: 'RW-005',
      route: 'Port → Rotterdam',
      status: 'scheduled',
      departure: '2024-01-16 06:00',
      eta: '2024-01-16 14:00',
      notes: 'Bulk transport'
    },
    {
      id: 'F003',
      cargoId: 'C003',
      mode: 'road',
      vehicleId: 'TR-003',
      route: 'Port → Antwerp',
      status: 'delivered',
      departure: '2024-01-14 08:00',
      eta: '2024-01-14 16:00',
      driver: 'Mike Johnson',
      notes: 'Completed successfully'
    },
    {
      id: 'F004',
      cargoId: 'C004',
      mode: 'road',
      vehicleId: 'TR-007',
      route: 'Port → London',
      status: 'delayed',
      departure: '2024-01-15 12:00',
      eta: '2024-01-15 22:00',
      driver: 'Sarah Wilson',
      notes: 'Traffic congestion'
    }
  ]);

  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      username: 'admin',
      name: 'System Administrator',
      role: 'admin',
      status: 'active',
      lastLogin: '2024-01-15 10:30',
      email: 'admin@portos.com'
    },
    {
      id: '2',
      username: 'operator1',
      name: 'John Operator',
      role: 'operator',
      status: 'active',
      lastLogin: '2024-01-15 09:15',
      email: 'john.operator@portos.com'
    },
    {
      id: '3',
      username: 'customs1',
      name: 'Jane Customs',
      role: 'customs',
      status: 'active',
      lastLogin: '2024-01-14 16:45',
      email: 'jane.customs@portos.com'
    },
    {
      id: '4',
      username: 'supervisor1',
      name: 'Mike Supervisor',
      role: 'supervisor',
      status: 'inactive',
      lastLogin: '2024-01-10 14:22',
      email: 'mike.supervisor@portos.com'
    }
  ]);

  const [systemLogs, setSystemLogs] = useState<SystemLog[]>([
    { id: 1, timestamp: '2024-01-15 10:35', action: 'User login', user: 'admin', details: 'Successful login', severity: 'info' },
    { id: 2, timestamp: '2024-01-15 10:30', action: 'Vessel added', user: 'operator1', details: 'MV Ocean Star added to system', severity: 'info' },
    { id: 3, timestamp: '2024-01-15 09:45', action: 'Cargo updated', user: 'operator1', details: 'Status changed to loaded', severity: 'info' },
    { id: 4, timestamp: '2024-01-15 09:15', action: 'User login', user: 'operator1', details: 'Successful login', severity: 'info' }
  ]);

  // Vessel functions
  const addVessel = (vesselData: Omit<Vessel, 'id'>) => {
    const newVessel: Vessel = {
      ...vesselData,
      id: `V${String(vessels.length + 1).padStart(3, '0')}`
    };
    setVessels(prev => [...prev, newVessel]);
    addSystemLog({
      timestamp: new Date().toISOString(),
      action: 'Vessel added',
      user: 'current_user',
      details: `${newVessel.name} added to system`,
      severity: 'info'
    });
  };

  const updateVessel = (id: string, updates: Partial<Vessel>) => {
    setVessels(prev => prev.map(vessel => 
      vessel.id === id ? { ...vessel, ...updates } : vessel
    ));
    addSystemLog({
      timestamp: new Date().toISOString(),
      action: 'Vessel updated',
      user: 'current_user',
      details: `Vessel ${id} updated`,
      severity: 'info'
    });
  };

  const deleteVessel = (id: string) => {
    setVessels(prev => prev.filter(vessel => vessel.id !== id));
    addSystemLog({
      timestamp: new Date().toISOString(),
      action: 'Vessel deleted',
      user: 'current_user',
      details: `Vessel ${id} deleted`,
      severity: 'warning'
    });
  };

  // Cargo functions
  const addCargo = (cargoData: Omit<Cargo, 'id'>) => {
    const newCargo: Cargo = {
      ...cargoData,
      id: `C${String(cargo.length + 1).padStart(3, '0')}`
    };
    setCargo(prev => [...prev, newCargo]);
    addSystemLog({
      timestamp: new Date().toISOString(),
      action: 'Cargo added',
      user: 'current_user',
      details: `Cargo ${newCargo.id} added`,
      severity: 'info'
    });
  };

  const updateCargo = (id: string, updates: Partial<Cargo>) => {
    setCargo(prev => prev.map(c => 
      c.id === id ? { ...c, ...updates } : c
    ));
    addSystemLog({
      timestamp: new Date().toISOString(),
      action: 'Cargo updated',
      user: 'current_user',
      details: `Cargo ${id} updated`,
      severity: 'info'
    });
  };

  const deleteCargo = (id: string) => {
    setCargo(prev => prev.filter(c => c.id !== id));
    addSystemLog({
      timestamp: new Date().toISOString(),
      action: 'Cargo deleted',
      user: 'current_user',
      details: `Cargo ${id} deleted`,
      severity: 'warning'
    });
  };

  // Yard functions
  const updateYardSlot = (id: string, updates: Partial<YardSlot>) => {
    setYardSlots(prev => prev.map(slot => 
      slot.id === id ? { ...slot, ...updates, lastUpdated: new Date().toISOString() } : slot
    ));
  };

  // Freight functions
  const addFreight = (freightData: Omit<Freight, 'id'>) => {
    const newFreight: Freight = {
      ...freightData,
      id: `F${String(freight.length + 1).padStart(3, '0')}`
    };
    setFreight(prev => [...prev, newFreight]);
    addSystemLog({
      timestamp: new Date().toISOString(),
      action: 'Freight scheduled',
      user: 'current_user',
      details: `Freight ${newFreight.id} scheduled`,
      severity: 'info'
    });
  };

  const updateFreight = (id: string, updates: Partial<Freight>) => {
    setFreight(prev => prev.map(f => 
      f.id === id ? { ...f, ...updates } : f
    ));
    addSystemLog({
      timestamp: new Date().toISOString(),
      action: 'Freight updated',
      user: 'current_user',
      details: `Freight ${id} updated`,
      severity: 'info'
    });
  };

  const deleteFreight = (id: string) => {
    setFreight(prev => prev.filter(f => f.id !== id));
    addSystemLog({
      timestamp: new Date().toISOString(),
      action: 'Freight cancelled',
      user: 'current_user',
      details: `Freight ${id} cancelled`,
      severity: 'warning'
    });
  };

  // User functions
  const addUser = (userData: Omit<User, 'id' | 'lastLogin'>) => {
    const newUser: User = {
      ...userData,
      id: String(users.length + 1),
      lastLogin: new Date().toISOString()
    };
    setUsers(prev => [...prev, newUser]);
    addSystemLog({
      timestamp: new Date().toISOString(),
      action: 'User created',
      user: 'admin',
      details: `User ${newUser.username} created`,
      severity: 'info'
    });
  };

  const updateUser = (id: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(user => 
      user.id === id ? { ...user, ...updates } : user
    ));
    addSystemLog({
      timestamp: new Date().toISOString(),
      action: 'User updated',
      user: 'admin',
      details: `User ${id} updated`,
      severity: 'info'
    });
  };

  const deleteUser = (id: string) => {
    setUsers(prev => prev.filter(user => user.id !== id));
    addSystemLog({
      timestamp: new Date().toISOString(),
      action: 'User deleted',
      user: 'admin',
      details: `User ${id} deleted`,
      severity: 'warning'
    });
  };

  // System log functions
  const addSystemLog = (logData: Omit<SystemLog, 'id'>) => {
    const newLog: SystemLog = {
      ...logData,
      id: systemLogs.length + 1
    };
    setSystemLogs(prev => [newLog, ...prev.slice(0, 99)]); // Keep only last 100 logs
  };

  // Analytics
  const getAnalytics = () => {
    const totalVessels = vessels.length;
    const totalCargo = cargo.length;
    const yardUtilization = Math.round((yardSlots.filter(slot => slot.status === 'occupied').length / yardSlots.length) * 100);
    const activeFreight = freight.filter(f => f.status === 'in-transit' || f.status === 'scheduled').length;
    const revenue = `$${(totalVessels * 50000 + totalCargo * 2000 + activeFreight * 5000).toLocaleString()}`;

    return {
      totalVessels,
      totalCargo,
      yardUtilization,
      activeFreight,
      revenue
    };
  };

  const value: DataContextType = {
    vessels,
    addVessel,
    updateVessel,
    deleteVessel,
    cargo,
    addCargo,
    updateCargo,
    deleteCargo,
    yardSlots,
    updateYardSlot,
    freight,
    addFreight,
    updateFreight,
    deleteFreight,
    users,
    addUser,
    updateUser,
    deleteUser,
    systemLogs,
    addSystemLog,
    getAnalytics
  };

  return (
    <DataContext.Provider value={value}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
} 