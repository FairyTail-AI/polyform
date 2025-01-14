'use client'

import {
  Dialog, DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import {Loader2, Plus} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
import {useForm} from "@mantine/form";
import { useCreateForm } from "@/hooks/form/use-create-form";
import {useRouter} from "next/navigation";
import {toast} from "sonner";
import {useDisclosure} from "@mantine/hooks";
import {env} from "@/env.mjs";

interface FormValues {
  title: string;
  description: string | null;
  slug: string | null;
}

const MEMORABLE_URL_EXAMPLE = `${env.NEXT_PUBLIC_BASE_CLIENT_URL}/my-awesome-form`;

export default function CreateFormDialogButton() {
  const router = useRouter()

  const [isOpen, { toggle, close }] = useDisclosure(false);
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
        close()
      },
    })
  };
  
  return (
    <Dialog open={isOpen} onOpenChange={toggle}>
      <DialogTrigger asChild>
        <Button>
          <Plus/>
          Add Form
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>New Form</DialogTitle>
        </DialogHeader>

        <form
          id="create-form"
          onSubmit={form.onSubmit(handleSubmit)}
        >
          <div className="grid gap-4 py-4">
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
                <br />
                <span className="font-semibold italic">
                  {MEMORABLE_URL_EXAMPLE}
                </span>
              </p>
            </div>
          </div>
        </form>

        <DialogFooter className="justify-end">
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Close
            </Button>
          </DialogClose>

          <Button
            type="submit"
            form="create-form"
            loading={isFormLoading}
          >
            Add form
          </Button>
        </DialogFooter>

      </DialogContent>
    </Dialog>
  )
}