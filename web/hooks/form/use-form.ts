import {useQuery} from "@tanstack/react-query";
import {ErrorModel, FormDetailRead} from "@/types/generated";
import {AxiosError} from "axios";
import {axiosInstance} from "@/lib/axios-instance";

export const useForm = (formId: string) => {
  return useQuery<FormDetailRead, AxiosError<ErrorModel>>({
    queryKey: ['form', formId],
    queryFn: () => axiosInstance.get(`/api/forms/${formId}`),
    enabled: !!formId,
  });
};