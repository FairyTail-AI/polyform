import { useMutation } from '@tanstack/react-query';
import { OAuth2AuthorizeResponse } from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useGoogleLoginMutation = () => {
  return useMutation<OAuth2AuthorizeResponse, AxiosError>({
    mutationFn: () => axiosInstance.get("/auth/google/authorize"),
  });
};
