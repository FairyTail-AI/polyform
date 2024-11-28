import { useMutation } from '@tanstack/react-query';
import {Body_auth_jwt_login_auth_jwt_login_post} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useLoginMutation = () => {
  return useMutation<void, AxiosError, Body_auth_jwt_login_auth_jwt_login_post>({
    mutationFn: (credentials) =>
      axiosInstance.post('/auth/jwt/login', credentials, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      }),
  });
};
