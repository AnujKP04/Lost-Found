import axiosInstance from './axiosInstance';

export const checkUserEmail = (email) => axiosInstance.get('/users/check', { params: { email } });

export const initiateReturn = (data) => axiosInstance.post('/returns/initiate', data);

export const confirmReturn = (id) => axiosInstance.post(`/returns/${id}/confirm`);

export const rejectReturn = (id) => axiosInstance.post(`/returns/${id}/reject`);

export const returnWithoutAccount = (ticketId, receiverName, proofImage) => {
  const formData = new FormData();
  formData.append('ticketId', ticketId);
  formData.append('receiverName', receiverName);
  formData.append('proofImage', proofImage);
  return axiosInstance.post('/returns/without-account', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
