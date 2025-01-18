import {useQuery} from "@tanstack/react-query";
import {ErrorModel, Page_FormSubmissionListRead_} from "@/types/generated";
import {AxiosError} from "axios";
import {axiosInstance} from "@/lib/axios-instance";

interface UseFormSubmissionsParams {
  publicFormId: string | null;
  page?: number;
  size?: number;
  orderBy?: string;
}

export const useFormSubmissions = ({
  publicFormId,
  page = 1,
  size = 10,
  orderBy,
}: UseFormSubmissionsParams) => {
  const queryFn = (): Promise<Page_FormSubmissionListRead_> => {
    return axiosInstance.get(`/form-submissions/${publicFormId}`)
  }

  return useQuery<Page_FormSubmissionListRead_, AxiosError<ErrorModel>>({
    queryKey: ['formSubmissions', publicFormId, page, size, orderBy],
    queryFn,
    enabled: !!publicFormId,
  });
};