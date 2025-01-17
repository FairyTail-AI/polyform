import {useQuery} from "@tanstack/react-query";
import {ErrorModel, FormQuestionRead} from "@/types/generated";
import {AxiosError} from "axios";
import {axiosInstance} from "@/lib/axios-instance";

export const useQuestion = (questionId?: string | null) => {
  return useQuery<FormQuestionRead, AxiosError<ErrorModel>>({
    queryKey: ['questions', questionId],
    queryFn: () => axiosInstance.get(`/questions/${questionId}`),
    enabled: !!questionId,
  });
};