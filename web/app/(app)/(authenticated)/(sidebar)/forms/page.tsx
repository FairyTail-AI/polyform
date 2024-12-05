import CreateFormDialogButton from "@/components/pages/forms/create-form-dialog-button";
import {FormsDataTable} from "@/components/pages/forms/forms-data-table";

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

      <FormsDataTable />
    </div>
  )
}