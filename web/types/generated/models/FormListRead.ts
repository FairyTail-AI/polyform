/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
/**
 * Schema for list view with minimal data
 */
export type FormListRead = {
  form_id: string;
  title: string;
  description?: (string | null);
  slug?: (string | null);
  published_slug?: (string | null);
  is_published_sharable: boolean;
  created_at: string;
  updated_at: (string | null);
};

