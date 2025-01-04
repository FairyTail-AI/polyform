import {useMutation, useQueryClient} from '@tanstack/react-query';
import {ErrorModel, FormRead} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const usePublishForm = (formId: string) => {
  const queryClient = useQueryClient();

  return useMutation<FormRead, AxiosError<ErrorModel>, null>({
    mutationFn: () => axiosInstance.post(`/forms/${formId}/publish`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forms'] });
    },
  });
};