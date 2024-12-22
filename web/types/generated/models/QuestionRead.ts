/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OptionUpdate } from './OptionUpdate';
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
  options?: (Array<OptionUpdate> | null);
  order: number;
  form_id: string;
};

