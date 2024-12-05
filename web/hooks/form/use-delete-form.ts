import {useMutation, useQueryClient} from '@tanstack/react-query';
import {ErrorModel} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useDeleteForm = () => {
  const queryClient = useQueryClient();

  return useMutation<void, AxiosError<ErrorModel>, string>({
    mutationFn: (formId) => axiosInstance.delete(`/api/forms/${formId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forms'] });
    },
  });
};