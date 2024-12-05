import { Button } from "@/components/ui/button";
import Link from "next/link";
import {Plus} from "lucide-react";
import CreateFormDialogButton from "@/components/pages/forms/create-form-dialog-button";

export default function AccountsPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">
          Forms
        </h2>

        <div className="flex items-center space-x-2">
          <CreateFormDialogButton />
        </div>
      </div>
    </div>
  )
}