import { useMutation } from '@tanstack/react-query';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";
import {Body_auth_jwt_login_api_auth_jwt_login_post} from "@/types/generated";

export const useLoginMutation = () => {
  return useMutation<void, AxiosError, Body_auth_jwt_login_api_auth_jwt_login_post>({
    mutationFn: (credentials) =>
      axiosInstance.post('/auth/jwt/login', credentials, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      }),
  });
};
