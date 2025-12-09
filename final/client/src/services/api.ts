import { Destination } from '../types';

// Use real API (Express + JSON), not LocalStorage
const USE_LOCAL_STORAGE = false;

// 如果在本地开发（地址是 localhost），就用 localhost:3000
// 如果是部署在 Render（不是 localhost），就用相对路径 /api/destinations
const API_URL =
  window.location.hostname === 'localhost'
    ? 'http://localhost:3000/api/destinations'
    : '/api/destinations';

const MOCK_DATA: Destination[] = [
  {
    id: 1,
    name: "Kyoto",
    country: "Japan",
    type: "City" as any,
    imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
    reason: "To experience the traditional tea ceremonies and cherry blossoms.",
    season: "Spring"
  },
  {
    id: 2,
    name: "Santorini",
    country: "Greece",
    type: "Beach" as any,
    imageUrl: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=800&q=80",
    reason: "The blue domes and sunset views are legendary.",
    season: "Summer"
  }
];

export const getDestinations = async (): Promise<Destination[]> => {
  if (USE_LOCAL_STORAGE) {
    const stored = localStorage.getItem('destinations');
    if (!stored) {
      localStorage.setItem('destinations', JSON.stringify(MOCK_DATA));
      return MOCK_DATA;
    }
    return JSON.parse(stored);
  } else {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error('Failed to fetch');
      return await response.json();
    } catch (error) {
      console.error("API Error:", error);
      return [];
    }
  }
};

export const addDestination = async (destination: Omit<Destination, 'id'>): Promise<Destination> => {
  if (USE_LOCAL_STORAGE) {
    // Simulate server delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const stored = localStorage.getItem('destinations');
    const currentList: Destination[] = stored ? JSON.parse(stored) : [];
    
    const newDestination: Destination = {
      ...destination,
      id: Date.now()
    };
    
    const updatedList = [...currentList, newDestination];
    localStorage.setItem('destinations', JSON.stringify(updatedList));
    return newDestination;
  } else {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(destination),
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Failed to add destination');
    }
    return await response.json();
  }
};

export const deleteDestination = async (id: number): Promise<void> => {
  if (USE_LOCAL_STORAGE) {
    // Simulate server delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const stored = localStorage.getItem('destinations');
    if (stored) {
      const currentList: Destination[] = JSON.parse(stored);
      const updatedList = currentList.filter(d => d.id !== id);
      localStorage.setItem('destinations', JSON.stringify(updatedList));
    }
  } else {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete destination');
    }
  }
};