import {useMutation, useQueryClient} from '@tanstack/react-query';
import {ErrorModel, FormRead, FormUpdate} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useUpdateForm = (formId: string) => {
  const queryClient = useQueryClient();

  return useMutation<
    FormRead,
    AxiosError<ErrorModel>,
    FormUpdate
  >({
    mutationFn: (data) => axiosInstance.put(`/api/forms/${formId}`, data ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['forms'] });
      queryClient.invalidateQueries({ queryKey: ['form', formId] });
    },
  });
};