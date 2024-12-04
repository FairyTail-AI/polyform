import { useMutation } from '@tanstack/react-query';
import {
  Body_verify_request_token_api_auth_request_verify_token_post,
  UserRead
} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useVerifyEmailMutation = () => {
  return useMutation<UserRead, AxiosError, Body_verify_request_token_api_auth_request_verify_token_post>({
    mutationFn: (data) => axiosInstance.post('/auth/verify', data),
  });
};