import {useMutation, useQueryClient} from '@tanstack/react-query';
import {ErrorModel} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useDeleteQuestion = () => {
  const queryClient = useQueryClient();

  return useMutation<void, AxiosError<ErrorModel>, string>({
    mutationFn: (questionId) => axiosInstance.delete(`/questions/${questionId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['formQuestions'] });
    },
  });
};