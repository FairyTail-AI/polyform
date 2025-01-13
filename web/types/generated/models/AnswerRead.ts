/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OptionRead } from './OptionRead';
/**
 * Schema for reading form data
 */
export type AnswerRead = {
  answer_id: string;
  text_value?: (string | null);
  response_id: string;
  question_id: string;
  selected_options?: Array<OptionRead>;
};

