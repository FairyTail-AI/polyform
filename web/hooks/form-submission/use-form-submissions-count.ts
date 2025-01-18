import {useQuery} from "@tanstack/react-query";
import {ErrorModel, FormSubmissionsCount} from "@/types/generated";
import {AxiosError} from "axios";
import {axiosInstance} from "@/lib/axios-instance";

interface UseFormSubmissionsCountParams {
  formId: string | null;
  month?: string;
  year?: string;
}

export const useFormSubmissionsCount = ({
  formId,
}: UseFormSubmissionsCountParams) => {
  const queryFn = (): Promise<FormSubmissionsCount> => {
    return axiosInstance.get(`/forms/${formId}/submissions/count`)
  }

  return useQuery<FormSubmissionsCount, AxiosError<ErrorModel>>({
    queryKey: ['formSubmissionsCount', formId],
    queryFn,
    enabled: !!formId,
  });
};