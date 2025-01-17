import {useQuery} from "@tanstack/react-query";
import {ErrorModel, FormQuestionRead} from "@/types/generated";
import {AxiosError} from "axios";
import {axiosInstance} from "@/lib/axios-instance";

export const useFormQuestionsBySlug = (formSlug: string) => {
  return useQuery<FormQuestionRead[], AxiosError<ErrorModel>>({
    queryKey: ['formQuestionsBySlug', formSlug],
    queryFn: () => axiosInstance.get(`/forms/${formSlug}/public`),
    enabled: !!formSlug,
  });
};