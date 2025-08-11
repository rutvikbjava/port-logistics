const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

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

  private async request<T>(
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
