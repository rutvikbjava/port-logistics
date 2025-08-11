const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

interface User {
  id: string;
  username: string;
  email: string;
  role: 'ADMIN' | 'OPERATOR' | 'CUSTOMS' | 'SUPERVISOR';
  name: string;
}

interface Vessel {
  id: string;
  name: string;
  imoNumber: string;
  size: string;
  capacity: number;
  status: string;
  arrival: string;
  departure: string;
  berth?: string;
}

interface Cargo {
  id: string;
  type: string;
  weight: number;
  destination: string;
  status: string;
  location?: string;
}

interface DashboardData {
  totalVessels: number;
  totalCargo: number;
  yardUtilization: number;
  activeFreight: number;
}

interface VesselTrafficData {
  date: string;
  arrivals: number;
  departures: number;
}

interface CargoDistributionData {
  type: string;
  count: number;
  percentage: number;
}

interface RegisterData {
  username: string;
  email: string;
  password: string;
  role: string;
  name: string;
}

interface CreateVesselData {
  name: string;
  imoNumber: string;
  size: string;
  capacity: number;
  arrival: string;
  departure: string;
  berth?: string;
}

interface CreateCargoData {
  type: string;
  weight: number;
  destination: string;
  location?: string;
  vesselId: string;
}

type VesselStatus = 'SCHEDULED' | 'ARRIVING' | 'DOCKED' | 'DEPARTING' | 'DEPARTED';

class ApiService {
  private token: string | null = null;

  setToken(token: string) {
    this.token = token;
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    if (!this.token) {
      this.token = localStorage.getItem('token');
    }
    return this.token;
  }

  async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const token = this.getToken();
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'API request failed');
    }

    return response.json();
  }

  // Authentication
  async login(credentials: { username: string; password: string }) {
    return this.request<{ user: User; token: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  async register(userData: RegisterData) {
    return this.request<{ user: User; token: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  async validateToken() {
    return this.request<{ user: User }>('/auth/validate');
  }

  // Vessels
  async getVessels(params?: { status?: string; search?: string }) {
    const searchParams = new URLSearchParams(params);
    return this.request<Vessel[]>(`/vessels?${searchParams}`);
  }

  async createVessel(vesselData: CreateVesselData) {
    return this.request<Vessel>('/vessels', {
      method: 'POST',
      body: JSON.stringify(vesselData),
    });
  }

  async updateVesselStatus(id: string, status: VesselStatus) {
    return this.request<Vessel>(`/vessels/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  }

  // Cargo
  async getCargo(params?: { type?: string; status?: string; search?: string }) {
    const searchParams = new URLSearchParams(params);
    return this.request<Cargo[]>(`/cargo?${searchParams}`);
  }

  async createCargo(cargoData: CreateCargoData) {
    return this.request<Cargo>('/cargo', {
      method: 'POST',
      body: JSON.stringify(cargoData),
    });
  }

  // Analytics
  async getDashboardData() {
    return this.request<DashboardData>('/analytics/dashboard');
  }

  async getVesselTraffic() {
    return this.request<VesselTrafficData[]>('/analytics/vessel-traffic');
  }

  async getCargoDistribution() {
    return this.request<CargoDistributionData[]>('/analytics/cargo-distribution');
  }
}

export const apiService = new ApiService(); 