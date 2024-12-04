import { useMutation } from '@tanstack/react-query';
import {FormCreate, FormRead} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useCreateFormMutation = () => {
  return useMutation<FormRead, AxiosError, FormCreate>({
    mutationFn: (data) => axiosInstance.post('/forms', data),
  });
};