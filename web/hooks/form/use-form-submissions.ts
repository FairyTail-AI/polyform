import {useQuery} from "@tanstack/react-query";
import {ErrorModel, Page_FormResponseListRead_} from "@/types/generated";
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
  const queryFn = (): Promise<Page_FormResponseListRead_> => {
    return axiosInstance.get(`/forms/${formId}/submissions`)
  }

  return useQuery<Page_FormResponseListRead_, AxiosError<ErrorModel>>({
    queryKey: ['formSubmissions', formId, page, size, orderBy],
    queryFn,
    enabled: !!formId,
  });
};