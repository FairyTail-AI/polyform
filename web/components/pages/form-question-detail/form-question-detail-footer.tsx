import { cn } from "@/lib/utils";
import * as React from "react";
import { FormQuestionRead, PublicFormQuestionRead } from "@/types/generated";
import { Loader2 } from "lucide-react";
import { useCreateFormSubmission } from "@/hooks/form-submission/use-create-form-submission";
import { FormDataType, getFormDataKey } from "@/lib/form-data-helper";
import { useLocalStorage } from "@mantine/hooks";
import { toast } from "sonner";

interface FormQuestionDetailFooterProps {
  question: FormQuestionRead | PublicFormQuestionRead;
  formSlug?: string;
  readonly?: boolean;
  onNext?: () => void;
  onSubmitSuccess?: () => void;
}

export default function FormQuestionDetailFooter({
  question,
  formSlug,
  readonly = false,
  onNext,
  onSubmitSuccess,
}: FormQuestionDetailFooterProps) {
  const formSubmitMutation = useCreateFormSubmission(formSlug);

  const formDataKey = getFormDataKey(question.form_id);

  const [formData, , removeFormData] = useLocalStorage<FormDataType>({
    key: formDataKey
  })

  const buttonTitle = question.next_question_id ? "Continue" : "Submit";
  const isSubmitting = formSubmitMutation.isPending;

  const handleSubmit = () => {
    if (question.next_question_id) {
      onNext?.();
    } else {
      formSubmitMutation.mutate(formData, {
        onError: (e) => {
          toast.error("Submit form error", {
            description: e.response?.data.detail as string,
          });
        },
        onSuccess: () => {
          removeFormData();
          onSubmitSuccess?.();
          // Optionally navigate or show success message
        }
      });
    }
  };

  return (
    <footer
      className={cn(
        "z-20 fixed bottom-0 w-full",
        "flex flex-col p-5 shrink-0 items-center gap-2 bg-background",
        "border-t border-sidebar-border"
      )}
    >
      <div className="container mx-auto px-4 flex justify-center gap-4">
        <button
          className={cn(
            "shadow-[inset_0_0_0_2px_#616467]",
            "text-black px-12 py-4 rounded-full tracking-widest uppercase font-bold bg-transparent",
            "hover:bg-[#616467] hover:text-white",
            "dark:text-neutral-200 transition duration-200",
            "disabled:pointer-events-none disabled:opacity-50",
            "flex gap-2"
          )}
          onClick={handleSubmit}
          disabled={readonly || isSubmitting}
        >
          {isSubmitting && (
            <Loader2 className="animate-spin"/>
          )}
          {buttonTitle}
        </button>
      </div>
    </footer>
  );
}