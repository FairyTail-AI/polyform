import {useQuery} from "@tanstack/react-query";
import {ErrorModel, PublicFormQuestionRead} from "@/types/generated";
import {AxiosError} from "axios";
import {axiosInstance} from "@/lib/axios-instance";

export const usePublicFormQuestions = (publicFormId: string | null) => {
  return useQuery<PublicFormQuestionRead[], AxiosError<ErrorModel>>({
    queryKey: ['publicForms', publicFormId],
    queryFn: () => axiosInstance.get(`/public-forms/${publicFormId}/questions`),
    enabled: !!publicFormId,
  });
};