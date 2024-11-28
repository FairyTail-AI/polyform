import { useMutation } from '@tanstack/react-query';
import {Body_reset_forgot_password_auth_forgot_password_post} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useForgotPasswordMutation = () => {
  return useMutation<void, AxiosError, Body_reset_forgot_password_auth_forgot_password_post>({
    mutationFn: (data) => axiosInstance.post('/auth/forgot-password', data),
  });
};
