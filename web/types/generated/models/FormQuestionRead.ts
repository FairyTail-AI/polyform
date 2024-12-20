/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { QuestionType } from './QuestionType';
/**
 * Schema for reading Question data
 */
export type FormQuestionRead = {
  type: QuestionType;
  title: string;
  placeholder?: (string | null);
  help_text?: (string | null);
  question_id: string;
  is_required: boolean;
  settings?: Record<string, string>;
  options?: Array<string>;
  order: number;
};

