import axiosInstance from './axiosInstance';

export const getUserProfile = () => axiosInstance.get('/users/profile');
export const updateUserProfile = (data) => axiosInstance.put('/users/profile', data);
export const uploadProfileImage = (file) => {
  const formData = new FormData();
  formData.append('file', file);
  return axiosInstance.post('/users/profile/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};
