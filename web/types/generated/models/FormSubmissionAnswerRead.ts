/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PublicFormQuestionOptionRead } from './PublicFormQuestionOptionRead';
/**
 * Schema for reading form answer data
 */
export type FormSubmissionAnswerRead = {
  form_submission_answer_id: string;
  text_value?: (string | null);
  form_submission_id: string;
  question_id: string;
  selected_options?: Array<PublicFormQuestionOptionRead>;
};

