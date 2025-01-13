import {FormDetailRead} from "@/types/generated";
import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import Link from "next/link";
import FormDetailOverview from "@/components/pages/form-detail/form-detail-overview";
import {Button} from "@/components/ui/button";
import {EllipsisIcon, PencilLineIcon} from "lucide-react";
import {FormDetailSubmissions} from "@/components/pages/form-detail/form-detail-submissions";

interface FormDetailProps {
  formData: FormDetailRead;
  defaultTabValue: "overview" | "submissions" | "settings";
}

export default function FormDetail({ formData, defaultTabValue }: FormDetailProps) {

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center gap-4">
          <h2 className="text-3xl font-semibold tracking-tight">
            {formData.title}
          </h2>
          <Button variant="ghost">
            <EllipsisIcon className="size-4 text-gray-500" />
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="link">
            <Link href={`/forms/${formData.form_id}/edit`} className="inline-flex gap-2 items-center">
              <PencilLineIcon />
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
            <TabsTrigger value="settings" asChild>
              <Link href={`/forms/${formData.form_id}/settings`}>
                Settings
              </Link>
            </TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <FormDetailOverview formId={formData.published_form_id} />
          </TabsContent>
          <TabsContent value="submissions">
            <FormDetailSubmissions formId={formData.published_form_id} />
          </TabsContent>
          <TabsContent value="settings">Change your password here.</TabsContent>
        </Tabs>

      </div>
    </div>
  )
}
