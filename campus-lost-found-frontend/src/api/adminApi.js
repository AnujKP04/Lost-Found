import axiosInstance from './axiosInstance';

export const getAdminDashboard = () => axiosInstance.get('/admin/dashboard');
export const getAdminTickets = (params) => axiosInstance.get('/admin/tickets', { params });
export const deleteAdminTicket = (id) => axiosInstance.delete(`/admin/tickets/${id}`);
export const getAdminUsers = () => axiosInstance.get('/admin/users');
export const banUser = (id) => axiosInstance.put(`/admin/users/${id}/ban`);
export const unbanUser = (id) => axiosInstance.put(`/admin/users/${id}/unban`);
export const getAdminReturns = () => axiosInstance.get('/admin/returns');
