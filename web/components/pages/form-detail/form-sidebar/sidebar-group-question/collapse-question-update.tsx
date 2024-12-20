import {SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuItem} from "@/components/ui/sidebar";
import {Collapsible, CollapsibleContent, CollapsibleTrigger} from "@/components/ui/collapsible";
import {ChevronRightIcon} from "@radix-ui/react-icons";
import {Label} from "@/components/ui/label";
import {SelectQuestionType} from "@/components/autocomplete/question-type-select";
import * as React from "react";
import {useFormDetailPage} from "@/context/form-detail-page-context";
import {useForm} from "@mantine/form";

export function CollapseQuestionUpdate() {
  const {focusedQuestion} = useFormDetailPage()

  const form = useForm({
    initialValues: {

    }
  })

  return (
    <Collapsible
      defaultOpen
      className="group/collapsible"
    >
      <SidebarGroupLabel
        asChild
        className="group/label w-full text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      >
        <CollapsibleTrigger>
          Question
          {" "}
          <ChevronRightIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
        </CollapsibleTrigger>
      </SidebarGroupLabel>
      <CollapsibleContent>
        {focusedQuestion && (
          <SidebarGroupContent>
            <SidebarMenu className="my-4 gap-4">
              <SidebarMenuItem>
                <div className="px-2 grid items-center gap-1.5">
                  <Label htmlFor="title">
                    Type
                  </Label>
                  <SelectQuestionType value={focusedQuestion.type} />
                </div>
              </SidebarMenuItem>
              {/*<SidebarMenuItem>*/}
              {/*  <div className="px-2 grid items-center gap-1.5">*/}
              {/*    <Label htmlFor="title">*/}
              {/*      Title*/}
              {/*    </Label>*/}
              {/*    <Input id="title" value={questionData.title} />*/}
              {/*  </div>*/}
              {/*</SidebarMenuItem>*/}
              {/*<SidebarMenuItem>*/}
              {/*  <div className="px-2 grid items-center gap-1.5">*/}
              {/*    <Label htmlFor="Placeholder">*/}
              {/*      Placeholder*/}
              {/*    </Label>*/}
              {/*    <Input id="Placeholder" defaultValue="Placeholder" />*/}
              {/*  </div>*/}
              {/*</SidebarMenuItem>*/}
              {/*<SidebarMenuItem>*/}
              {/*  <div className="px-2 grid items-center gap-1.5">*/}
              {/*    <Label htmlFor="Description">*/}
              {/*      Description*/}
              {/*    </Label>*/}
              {/*    <Input id="Description" value={questionData.description || undefined} />*/}
              {/*  </div>*/}
              {/*</SidebarMenuItem>*/}
            </SidebarMenu>
          </SidebarGroupContent>
        )}

      </CollapsibleContent>
    </Collapsible>
  )
}
