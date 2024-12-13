import {Button} from "@/components/ui/button";
import {ChevronLeft} from "lucide-react";
import * as React from "react";
import {useRouter} from "next/navigation";
import {FormDetailRead} from "@/types/generated";
import {SidebarTrigger} from "@/components/ui/sidebar";
import {Separator} from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";

export default function FormHeader({
  formData,
}: {
  formData: FormDetailRead,
}) {
  const router = useRouter()

  return (
    <>
    {/*<header className="border-b">*/}
    {/*  <div className="flex h-16 items-center px-4">*/}
    {/*    <Button*/}
    {/*      variant="ghost"*/}
    {/*      size="icon"*/}
    {/*      onClick={() => router.push('/forms')}*/}
    {/*    >*/}
    {/*      <ChevronLeft className="h-4 w-4"/>*/}
    {/*    </Button>*/}
    {/*    <div className="ml-4 flex-1">*/}
    {/*      <h1 className="text-lg font-semibold">{formData.title}</h1>*/}
    {/*      <p className="text-sm text-muted-foreground">*/}
    {/*        {`/${formData.slug}`}*/}
    {/*      </p>*/}
    {/*    </div>*/}
    {/*    /!* Rest of the header content remains the same *!/*/}
    {/*  </div>*/}
    {/*</header>*/}

    <header className="sticky top-0 flex h-14 shrink-0 items-center gap-2 bg-background">
      <div className="flex flex-1 items-center gap-2 px-3">
        <SidebarTrigger/>
        <Separator orientation="vertical" className="mr-2 h-4"/>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbLink href="/forms">
              Forms
            </BreadcrumbLink>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage className="line-clamp-1">
                {formData.title}
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </header>
    </>
  )
}