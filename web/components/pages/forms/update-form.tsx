'use client'

import {Button} from "@/components/ui/button";
import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
import {useForm} from "@mantine/form";
import {toast} from "sonner";
import {useUpdateForm} from "@/hooks/form/use-update-form";
import {FormDetailRead} from "@/types/generated";
import React from "react";

interface FormValues {
  title: string;
  description: string | null;
  slug: string | null;
}

interface UpdateFormDialogProps {
  formData: FormDetailRead;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function UpdateForm({
  formData,
  setIsOpen,
}: UpdateFormDialogProps) {
  const updateMutation = useUpdateForm(formData.form_id)

  const form = useForm<FormValues>({
    mode: 'uncontrolled',
    initialValues: {
      title: formData.title,
      description: formData.description || null,
      slug: formData.slug || null,
    },
  });

  const isFormLoading = updateMutation.isPending;

  const handleSubmit = (formValues: FormValues) => {
    updateMutation.mutate(formValues, {
      onError: (error) => {
        toast.error("Form Update Error", {
          description: error.response?.data.detail as string,
        })
      },
      onSuccess: () => {
        setIsOpen(false)
      },
    })
  };
  
  return (
    <form
      onSubmit={form.onSubmit(handleSubmit)}
    >
      <div className="grid gap-4 py-4">
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="title">Name</Label>
          <Input
            id="title"
            placeholder="Enter your awesome form name"
            {...form.getInputProps("title")}
          />
        </div>
      </div>

      <div className="pt-4 flex gap-2 justify-end">
        <Button
          className="w-full md:w-auto"
          type="submit"
          loading={isFormLoading}
        >
          Update
        </Button>
      </div>
    </form>
  )
}