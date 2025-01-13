/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { AnswerRead } from './AnswerRead';
/**
 * Schema for form response list items
 */
export type FormResponseListRead = {
  form_response_id: string;
  started_at: string;
  created_at: (string | null);
  answers?: Array<AnswerRead>;
};

