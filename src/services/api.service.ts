export const API_URL = `/api`;

export interface Person {
  id: number;
  name: string;
  gender: string;
  height: number;
  mass: number;
  hair_color: string;
  homeworld: string;
  url: string;
  homeworldName?: string;
}

export interface Planet {
  id: number;
  name: string;
  population: number;
  diameter: number;
  rotation_period: number;
  orbital_period: number;
}

class ApiService {
  async getPeople(): Promise<Person[]> {
    try {
      const response = await fetch(`${API_URL}/people`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('Error fetching people:', error);
      throw error;
    }
  }

  async getPlanets(): Promise<Planet[]> {
    try {
      const response = await fetch(`${API_URL}/planets`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data.results || [];
    } catch (error) {
      console.error('Error fetching planets:', error);
      throw error;
    }
  }

  async getPlanet(id: number): Promise<Planet> {
    try {
      const response = await fetch(`${API_URL}/planets/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching planet:', error);
      throw error;
    }
  }
}

const apiService = new ApiService();
export default apiService;
