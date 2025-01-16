/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { FormOptionUpdate } from './FormOptionUpdate';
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
  options?: (Array<FormOptionUpdate> | null);
};

