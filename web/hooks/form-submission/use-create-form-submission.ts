import {useMutation} from '@tanstack/react-query';
import {ErrorModel, FormQuestionRead} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";
import {FormDataType} from "@/lib/form-data-helper";

export const useCreateFormSubmission = (formSlug: string) => {

  return useMutation<FormQuestionRead, AxiosError<ErrorModel>, FormDataType>({
    mutationFn: (data) => axiosInstance.post(`/forms/submissions/${formSlug}`, data),
    onSuccess: () => {},
  });
};