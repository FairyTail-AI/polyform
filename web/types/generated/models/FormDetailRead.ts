/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { UserRead } from './UserRead';
/**
 * Schema for detailed form reading including relationships
 */
export type FormDetailRead = {
  title: string;
  slug?: (string | null);
  form_id: string;
  created_by_id: string;
  created_by: UserRead;
  public_form_id: (string | null);
  published_slug: (string | null);
  is_published_sharable: boolean;
  created_at: string;
  updated_at: (string | null);
};

