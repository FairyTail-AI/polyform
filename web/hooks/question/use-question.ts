import {useQuery} from "@tanstack/react-query";
import {ErrorModel, QuestionRead} from "@/types/generated";
import {AxiosError} from "axios";
import {axiosInstance} from "@/lib/axios-instance";

export const useQuestion = (questionId?: string | null) => {
  return useQuery<QuestionRead, AxiosError<ErrorModel>>({
    queryKey: ['questions', questionId],
    queryFn: () => axiosInstance.get(`/questions/${questionId}`),
    enabled: !!questionId,
  });
};