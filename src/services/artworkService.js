import api from './api';

export const getArtworks = async () => {
  const response = await api.get('/artworks');
  return response.data;
};

export const getArtworkById = async (id) => {
  const response = await api.get(`/artworks/${id}`);
  return response.data;
};

export const createArtwork = async (artworkData) => {
  const response = await api.post('/artworks', artworkData);
  return response.data;
};

export const updateArtwork = async (id, artworkData) => {
  const response = await api.put(`/artworks/${id}`, artworkData);
  return response.data;
};

export const deleteArtwork = async (id) => {
  const response = await api.delete(`/artworks/${id}`);
  return response.data;
};