/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { DailySubmissionCount } from './DailySubmissionCount';
/**
 * Response schema for submissions count
 */
export type FormSubmissionsCount = {
  items: Array<DailySubmissionCount>;
  total: number;
  selected_year: number;
  selected_month: number;
};

