const API_URL = import.meta.env.VITE_API_URL;

export const itemService = {
  listAll: async () => {
    const response = await fetch(`${API_URL}/items/`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    });
    return response.json();
  },
  listByCategory: async (weapon_category: string) => {
    const response = await fetch(
      `${API_URL}/items/sort?category=${weapon_category}`,
      {
        method: "GET",
        headers: { "Content-Type": "application/json" },
      },
    );
    return response.json();
  },
};
