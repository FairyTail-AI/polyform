import {useMutation, useQueryClient} from '@tanstack/react-query';
import {ErrorModel, QuestionRead, QuestionUpdate} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useUpdateQuestion = (questionId?: string) => {
  const queryClient = useQueryClient();

  return useMutation<
    QuestionRead,
    AxiosError<ErrorModel>,
    QuestionUpdate
  >({
    mutationFn: (data) => axiosInstance.put(`/questions/${questionId}`, data ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['questions', questionId] });

      // Force refetch the iframe content
      const iframe = document.querySelector(`iframe[src*="${questionId}"]`) as HTMLIFrameElement;
      if (iframe) {
        iframe.src = iframe.src;
      }
    },
  });
};