import {useQuery} from "@tanstack/react-query";
import {ErrorModel, PublicFormQuestionRead} from "@/types/generated";
import {AxiosError} from "axios";
import {axiosInstance} from "@/lib/axios-instance";

export const usePublicFormQuestionsBySlug = (formSlug: string) => {
  return useQuery<PublicFormQuestionRead[], AxiosError<ErrorModel>>({
    queryKey: ['formQuestionsBySlug', formSlug],
    queryFn: () => axiosInstance.get(`/forms/${formSlug}/public`),
    enabled: !!formSlug,
  });
};