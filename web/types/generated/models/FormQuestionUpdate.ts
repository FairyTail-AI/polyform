/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FormQuestionOptionUpdate } from './FormQuestionOptionUpdate';
import type { QuestionType } from './QuestionType';
/**
 * Schema for updating an existing question
 */
export type FormQuestionUpdate = {
  type: QuestionType;
  title?: (string | null);
  placeholder?: (string | null);
  help_text?: (string | null);
  is_required?: (boolean | null);
  settings?: Record<string, string>;
  order: number;
  form_question_id: string;
  options?: (Array<FormQuestionOptionUpdate> | null);
};

