import {useMutation, useQueryClient} from '@tanstack/react-query';
import {ErrorModel, FormCreate, FormRead} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useCreateForm = () => {
  const queryClient = useQueryClient();

  return useMutation<FormRead, AxiosError<ErrorModel>, FormCreate>({
    mutationFn: (data) => axiosInstance.post('/forms', data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forms'] });
    },
  });
};