/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FormSubmissionAnswerRead } from './FormSubmissionAnswerRead';
export type FormSubmissionListRead = {
  form_submission_id: string;
  started_at: string;
  created_at: (string | null);
  answers?: Array<FormSubmissionAnswerRead>;
};

