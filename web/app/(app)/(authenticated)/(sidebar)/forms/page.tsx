"use client";

import CreateForm from "@/components/pages/forms/create-form";
import {FormsDataTable} from "@/components/pages/forms/forms-data-table";
import {Button} from "@/components/ui/button";
import {Plus} from "lucide-react";
import {ResponsiveDialog} from "@/components/responsive-dialog";
import {useState} from "react";

export default function FormsPage() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ResponsiveDialog
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        title="New Form"
      >
        <CreateForm setIsOpen={setIsOpen} />
      </ResponsiveDialog>

      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight">
            Forms
          </h2>

          <div className="flex items-center space-x-2">
            <Button onClick={() => setIsOpen(true)}>
              <Plus/>
              Add Form
            </Button>
          </div>
        </div>

        <FormsDataTable/>
      </div>
    </>
  )
}