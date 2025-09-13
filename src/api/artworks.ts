import axios from "axios";

const API_URL = "https://api.artic.edu/api/v1/artworks";

// API call function
export async function fetchArtworks(page: number) {
  const response = await axios.get(`${API_URL}?page=${page}`);
  
  return response.data;
}
