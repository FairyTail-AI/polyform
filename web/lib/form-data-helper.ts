const FORM_DATA_PREFIX = "FORM_DATA";

export const getFormDataKey = (formId: string) => `${FORM_DATA_PREFIX}_${formId}`;

type FormDataValue = string | number | string[] | undefined;

export type FormDataType = Record<string, FormDataValue>;