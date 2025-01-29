"use client"

import {FormDetailRead} from "@/types/generated";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import Link from "next/link";
import FormDetailOverview from "@/components/pages/form-detail/form-detail-overview";
import {Button} from "@/components/ui/button";
import {EllipsisIcon, LinkIcon, PencilLineIcon} from "lucide-react";
import {FormDetailSubmissions} from "@/components/pages/form-detail/form-detail-submissions";
import {Tooltip, TooltipContent, TooltipTrigger} from "@/components/ui/tooltip";
import {useClipboard} from "@mantine/hooks";
import {env} from "@/env.mjs";
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "@/components/ui/dropdown-menu";
import UpdateForm from "@/components/pages/forms/update-form";
import React, {useState} from "react";
import {ResponsiveDialog} from "@/components/responsive-dialog";
import {toast} from "sonner";

interface FormDetailProps {
  formData: FormDetailRead;
  defaultTabValue: "overview" | "submissions" | "settings";
}

export default function FormDetail({ formData, defaultTabValue }: FormDetailProps) {
  const clipboard = useClipboard();

  const [isUpdateFormOpen, setIsUpdateFormOpen] = useState(false);
  const [isActionMenuOpen, setIsActionMenuOpen] = useState(false);

  const isCopyFormShareableLinkDisabled = !formData.is_published_sharable;

  const handleCopyFormShareableLink = () => {
    if (formData.published_slug) {
      clipboard.copy(`${env.NEXT_PUBLIC_BASE_CLIENT_URL}/r/${formData.published_slug}`);
      toast.success("Link copied to clipboard")
    }
  };

  // const handleOpenUpdateForm = () => {
  //   setIsUpdateFormOpen(true);
  // };

  return (
    <>
      <ResponsiveDialog
        isOpen={isUpdateFormOpen}
        setIsOpen={setIsUpdateFormOpen}
        title="Rename Form"
      >
        <UpdateForm
          formData={formData}
          setIsOpen={setIsUpdateFormOpen}
        />
      </ResponsiveDialog>

      <div className="flex-1 space-y-4 p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <div className="flex items-center gap-4">
            <h2 className="text-3xl font-semibold tracking-tight">
              {formData.title}
            </h2>

            <div className="z-10">
              <DropdownMenu open={isActionMenuOpen} onOpenChange={setIsActionMenuOpen}>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost">
                    <EllipsisIcon className="size-4 text-gray-500"/>
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="start">
                  {/*<DropdownMenuItem*/}
                  {/*  onSelect={(e) => e.preventDefault()}*/}
                  {/*  onClick={handleOpenUpdateForm}*/}
                  {/*>*/}
                  {/*  <TagIcon />*/}
                  {/*  Rename*/}
                  {/*</DropdownMenuItem>*/}

                  <DropdownMenuItem
                    disabled={isCopyFormShareableLinkDisabled}
                    onClick={handleCopyFormShareableLink}
                  >
                    <LinkIcon/>
                    Copy link to share
                  </DropdownMenuItem>

                  {/*<DropdownMenuItem onSelect={handleOpenUpdateForm}>*/}
                  {/*  <Trash2Icon/>*/}
                  {/*  Delete*/}
                  {/*</DropdownMenuItem>*/}

                  {/*<FormDeleteAlert form={formData} />*/}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="secondary"
                  size="icon"
                  disabled={isCopyFormShareableLinkDisabled}
                  onClick={handleCopyFormShareableLink}
                >
                  <LinkIcon/>
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>Copy link to share</p>
              </TooltipContent>
            </Tooltip>

            <Button variant="link">
              <Link
                href={`/forms/${formData.form_id}/edit`}
                className="inline-flex gap-2 items-center"
              >
                <PencilLineIcon/>
                Edit
              </Link>
            </Button>
          </div>
        </div>

        <div className="w-full">
          <Tabs defaultValue={defaultTabValue}>
            <TabsList className="mb-2">
              <TabsTrigger value="overview" asChild>
                <Link href={`/forms/${formData.form_id}`}>
                  Overview
                </Link>
              </TabsTrigger>
              <TabsTrigger value="submissions" asChild>
                <Link href={`/forms/${formData.form_id}/submissions`}>
                  Submissions
                </Link>
              </TabsTrigger>
              {/*<TabsTrigger value="settings" asChild>*/}
              {/*  <Link href={`/forms/${formData.form_id}/settings`}>*/}
              {/*    Settings*/}
              {/*  </Link>*/}
              {/*</TabsTrigger>*/}
            </TabsList>
            <TabsContent value="overview">
              <FormDetailOverview formId={formData.public_form_id}/>
            </TabsContent>
            <TabsContent value="submissions">
              <FormDetailSubmissions publicFormId={formData.public_form_id}/>
            </TabsContent>
            <TabsContent value="settings">Change your password here.</TabsContent>
          </Tabs>
        </div>

      </div>
    </>
  )
}
