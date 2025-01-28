import {cn} from "@/lib/utils";
import {Input} from "@/components/ui/input";
import * as React from "react";
import {FormQuestionRead, PublicFormQuestionRead} from "@/types/generated";
import {Card, CardContent} from "@/components/ui/card";
import {FormDataType, getFormDataKey} from "@/lib/form-data-helper";
import {useLocalStorage} from "@mantine/hooks";
import {useCallback, useMemo} from "react";

interface FormQuestionNumberInputProps {
  question: FormQuestionRead | PublicFormQuestionRead;
  useStoreValue?: boolean;
}

export default function FormQuestionNumberInput({
  question,
  useStoreValue = false,
}: FormQuestionNumberInputProps) {
  const formDataKey = getFormDataKey(question.form_id);

  const [formData, setFormData] = useLocalStorage<FormDataType>({
    key: formDataKey,
    defaultValue: {}
  })

  const value = formData[question.question_id] || "";

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (useStoreValue) {
      setFormData({
       ...formData,
       [question.question_id]: e.target.value
      });
    }
  }, [formData, question.question_id, setFormData, useStoreValue])

  const inputProps = useMemo(() => {
    if (useStoreValue) {
      return {
        value: value,
        onChange: handleChange
      }
    }

    return {}
  }, [useStoreValue, value, handleChange])

  return (
    <Card
      className={cn(
        "shadow-none border-none"
      )}
    >
      <CardContent
        className={cn(
          "mt-10",
        )}
      >
        <div
          className="p-2 border-b-2 border-foreground"
        >
          <Input
            type="number"
            placeholder={question.placeholder || undefined}
            className={cn(
              "h-auto",
              "border-none",
              // "border-t-0 border-x-0 border-b-2 border-foreground",
              "rounded-none shadow-none",
              "text-3xl md:text-5xl text-center"
            )}
            {...inputProps}
          />
        </div>
        {question.help_text && (
          <p className="text-sidebar-foreground/70 text-center mt-2 font-normal">
            {question.help_text}
          </p>
        )}
      </CardContent>
    </Card>
  )
}