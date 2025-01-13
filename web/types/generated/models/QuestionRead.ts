/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OptionRead } from './OptionRead';
import type { QuestionType } from './QuestionType';
/**
 * Schema for reading Question data
 */
export type QuestionRead = {
  type: QuestionType;
  title: string;
  placeholder?: (string | null);
  help_text?: (string | null);
  question_id: string;
  is_required: boolean;
  settings?: Record<string, string>;
  options?: (Array<OptionRead> | null);
  order: number;
  next_question_id?: (string | null);
  form_id: string;
};

