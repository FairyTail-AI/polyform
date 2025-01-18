import {useMutation, useQueryClient} from '@tanstack/react-query';
import {ErrorModel, FormQuestionRead, FormQuestionUpdate} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";

export const useUpdateQuestion = (questionId?: string) => {
  const queryClient = useQueryClient();

  return useMutation<
    FormQuestionRead,
    AxiosError<ErrorModel>,
    FormQuestionUpdate
  >({
    mutationFn: (data) => axiosInstance.put(`/questions/${questionId}`, data ),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: ['questions', response.form_question_id] });
      queryClient.invalidateQueries({ queryKey: ['formQuestions', response.form_id] });

      // Force refetch the iframe content
      const iframe = document.querySelector(`iframe[src*="${questionId}"]`) as HTMLIFrameElement;
      if (iframe) {
        iframe.src = iframe.src;
      }
    },
  });
};