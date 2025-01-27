'use client'

import {Button} from "@/components/ui/button";
import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
import {useForm} from "@mantine/form";
import { useCreateForm } from "@/hooks/form/use-create-form";
import {useRouter} from "next/navigation";
import {toast} from "sonner";
import {env} from "@/env.mjs";
import * as React from "react";

interface FormValues {
  title: string;
  description: string | null;
  slug: string | null;
}

const MEMORABLE_URL_EXAMPLE = `${env.NEXT_PUBLIC_BASE_CLIENT_URL}/r/my-awesome-form`;

interface CreateFormProps {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
}

export default function CreateForm({setIsOpen}: CreateFormProps) {
  const router = useRouter()

  const createMutation = useCreateForm()

  const form = useForm<FormValues>({
    mode: 'uncontrolled',
    initialValues: {
      title: '',
      description: null,
      slug: null,
    },
  });

  const isFormLoading = createMutation.isPending;

  const handleSubmit = (formValues: FormValues) => {
    createMutation.mutate(formValues, {
      onError: (error) => {
        toast.error("Form Create Error", {
          description: error.response?.data.detail as string,
        })
      },
      onSuccess: (res) => {
        router.push(`/forms/${res.form_id}`)
        setIsOpen(false)
      },
    })
  };
  
  return (
    <form
      onSubmit={form.onSubmit(handleSubmit)}
    >
      <div className="grid gap-4">
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="title">Name</Label>
          <Input
            id="title"
            placeholder="Enter your awesome form name"
            {...form.getInputProps('title')}
          />
        </div>

        <div
          className="grid w-full items-center gap-1.5"
        >
          <Label htmlFor="slug">Slug (Friendly URL)</Label>
          <Input
            id="slug"
            placeholder="my-awesome-form"
            {...form.getInputProps('slug')}
          />
          <p className="text-sm text-muted-foreground">
            Give your form a memorable URL:
            <br/>
            <span className="font-semibold italic">
                  {MEMORABLE_URL_EXAMPLE}
                </span>
          </p>
        </div>
      </div>

      <div className="pt-4 flex gap-2 justify-end">
        <Button
          className="w-full md:w-auto"
          type="submit"
          loading={isFormLoading}
        >
          Create
        </Button>
      </div>
    </form>
  )
}