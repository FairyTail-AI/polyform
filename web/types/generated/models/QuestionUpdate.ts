/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { OptionUpdate } from './OptionUpdate';
import type { QuestionType } from './QuestionType';
/**
 * Schema for updating an existing form
 */
export type QuestionUpdate = {
  type: QuestionType;
  title: string;
  placeholder?: (string | null);
  help_text?: (string | null);
  order: number;
  is_required?: (boolean | null);
  settings?: Record<string, string>;
  options?: (Array<OptionUpdate> | null);
};

