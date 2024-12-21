import {useQuery} from "@tanstack/react-query";
import {ErrorModel, FormQuestionRead} from "@/types/generated";
import {AxiosError} from "axios";
import {axiosInstance} from "@/lib/axios-instance";

export const useFormQuestion = (formId: string, questionId: string | null) => {
  return useQuery<FormQuestionRead, AxiosError<ErrorModel>>({
    queryKey: ['formQuestions', formId, questionId],
    queryFn: () => axiosInstance.get(`/forms/${formId}/questions/${questionId}`),
    enabled: !!formId && !!questionId,
  });
};