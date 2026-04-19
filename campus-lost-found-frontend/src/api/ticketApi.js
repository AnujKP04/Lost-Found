import axiosInstance from './axiosInstance';

export const getTickets = (params) => axiosInstance.get('/tickets', { params });
export const getTicketById = (id) => axiosInstance.get(`/tickets/${id}`);
export const createTicket = (data) => axiosInstance.post('/tickets', data);
export const updateTicket = (id, data) => axiosInstance.put(`/tickets/${id}`, data);
export const deleteTicket = (id) => axiosInstance.delete(`/tickets/${id}`);
export const getMyTickets = (params) => axiosInstance.get('/tickets/my', { params });
export const uploadTicketImage = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return axiosInstance.post('/tickets/upload-image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
