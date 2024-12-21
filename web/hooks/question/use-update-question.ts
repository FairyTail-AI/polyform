import {useMutation, useQueryClient} from '@tanstack/react-query';
import {ErrorModel, QuestionRead, QuestionUpdate} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useUpdateQuestion = (questionId: string) => {
  const queryClient = useQueryClient();

  return useMutation<
    QuestionRead,
    AxiosError<ErrorModel>,
    QuestionUpdate
  >({
    mutationFn: (data) => axiosInstance.put(`/questions/${questionId}`, data ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['formQuestions', questionId] });
    },
  });
};