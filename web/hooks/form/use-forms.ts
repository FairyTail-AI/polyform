import { useQuery } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { axiosInstance } from '@/lib/axios-instance';
import {ErrorModel, Page_FormListRead_} from "@/types/generated";

interface FormsQueryParams {
  orderBy?: string;
  search?: string;
  page?: number;
  size?: number;
}

export const useForms = (params: FormsQueryParams = {}) => {
  return useQuery<Page_FormListRead_, AxiosError<ErrorModel>>({
    queryKey: ['forms', params],
    queryFn: () => axiosInstance.get('/api/forms', { params }),
  });
};