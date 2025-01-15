import {DropdownMenuItem} from "@/components/ui/dropdown-menu";
import * as React from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger
} from "@/components/ui/alert-dialog";
import {useDeleteForm} from "@/hooks/form/use-delete-form";
import {FormListRead} from "@/types/generated";
import {toast} from "sonner";

interface FormDeleteAlertProps {
  form: FormListRead;
}

export default function FormDeleteAlert({
  form,
}: FormDeleteAlertProps) {
  const deleteForm = useDeleteForm()

  const handleDelete = () => {
    deleteForm.mutate(form.form_id, {
      onError: () => {
        toast.error("Failed to delete form")
      },
      onSuccess: () => {
        toast.success("Form deleted successfully")
      }
    })
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <DropdownMenuItem
          onSelect={(e) => e.preventDefault()}
          className="text-red-600"
        >
          Delete
        </DropdownMenuItem>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            {`This action cannot be undone. This will permanently delete the form "${form.title}" and all of its data.`}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            className="bg-red-600 hover:bg-red-700"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}