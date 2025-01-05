import {useMutation} from '@tanstack/react-query';
import {ErrorModel, QuestionRead} from '@/types/generated';
import { axiosInstance } from '@/lib/axios-instance';
import {AxiosError} from "axios";
import {FormDataType} from "@/lib/form-data-helper";

export const useFormSubmit = (formSlug: string) => {

  return useMutation<QuestionRead, AxiosError<ErrorModel>, FormDataType>({
    mutationFn: (data) => axiosInstance.post(`/forms/${formSlug}/submit`, data),
    onSuccess: () => {

    },
  });
};