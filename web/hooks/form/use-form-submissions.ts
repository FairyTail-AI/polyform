import {useQuery} from "@tanstack/react-query";
import {ErrorModel, Page_FormSubmissionListRead_} from "@/types/generated";
import {AxiosError} from "axios";
import {axiosInstance} from "@/lib/axios-instance";

interface UseFormSubmissionsParams {
  formId: string | null;
  page?: number;
  size?: number;
  orderBy?: string;
}

export const useFormSubmissions = ({
  formId,
  page = 1,
  size = 10,
  orderBy,
}: UseFormSubmissionsParams) => {
  const queryFn = (): Promise<Page_FormSubmissionListRead_> => {
    return axiosInstance.get(`/forms/${formId}/submissions`)
  }

  return useQuery<Page_FormSubmissionListRead_, AxiosError<ErrorModel>>({
    queryKey: ['formSubmissions', formId, page, size, orderBy],
    queryFn,
    enabled: !!formId,
  });
};