import {useQuery} from "@tanstack/react-query";
import {ErrorModel, QuestionRead} from "@/types/generated";
import {AxiosError} from "axios";
import {axiosInstance} from "@/lib/axios-instance";

export const useFormQuestions = (formId: string) => {
  return useQuery<QuestionRead[], AxiosError<ErrorModel>>({
    queryKey: ['formQuestions', formId],
    queryFn: () => axiosInstance.get(`/forms/${formId}/questions`),
    enabled: !!formId,
  });
};