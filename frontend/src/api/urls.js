import axios from 'axios';

const api = axios.create({ baseURL: '/api/v1' });

export const shortenUrl = (url) =>
  api.post('/shortened', { url }).then((r) => r.data);

export const getAllUrls = () =>
  api.get('/shortened').then((r) => r.data);

export const deleteUrl = (id) =>
  api.delete(`/shortened/${id}`).then((r) => r.data);
