import { useMutation } from '@tanstack/react-query';
import { Body_reset_reset_password_auth_reset_password_post } from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useResetPasswordMutation = () => {
  return useMutation<void, AxiosError, Body_reset_reset_password_auth_reset_password_post>({
    mutationFn: (data) => axiosInstance.post('/auth/reset-password', data),
  });
};
