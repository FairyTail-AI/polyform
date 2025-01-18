import {useMutation, useQueryClient} from '@tanstack/react-query';
import {ErrorModel, FormQuestionCreate, FormQuestionRead} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useCreateFormQuestion = (formId: string) => {
  const queryClient = useQueryClient();

  return useMutation<FormQuestionRead, AxiosError<ErrorModel>, FormQuestionCreate>({
    mutationFn: (data) => axiosInstance.post(`/forms/${formId}/questions`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['formQuestions', formId] });
    },
  });
};