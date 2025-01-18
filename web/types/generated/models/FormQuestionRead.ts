/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FormQuestionOptionRead } from './FormQuestionOptionRead';
import type { QuestionType } from './QuestionType';
/**
 * Schema for reading draft question data
 */
export type FormQuestionRead = {
  type: QuestionType;
  title: string;
  placeholder?: (string | null);
  help_text?: (string | null);
  is_required?: boolean;
  settings?: Record<string, string>;
  order: number;
  form_question_id: string;
  question_id: string;
  form_id: string;
  options?: (Array<FormQuestionOptionRead> | null);
  next_question_id?: (string | null);
};

