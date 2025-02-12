import * as React from "react";
import {SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuItem} from "@/components/ui/sidebar";
import {Collapsible, CollapsibleContent, CollapsibleTrigger} from "@/components/ui/collapsible";
import {ChevronRightIcon} from "@radix-ui/react-icons";
import {Label} from "@/components/ui/label";
import {FormQuestionUpdate} from "@/types/generated";
import {Input} from "@/components/ui/input";
import {UseFormReturnType} from "@mantine/form";
import {Button} from "@/components/ui/button";
import {Plus, Trash2Icon} from "lucide-react";
import { v4 as uuidv4 } from 'uuid';

interface CollapseQuestionOptionsUpdateProps {
  form: UseFormReturnType<FormQuestionUpdate>;
}

export function CollapseQuestionOptionsUpdate({form}: CollapseQuestionOptionsUpdateProps) {

  const handleAddOption = () => {
    form.insertListItem('options', {
      form_question_option_id: uuidv4(),
      label: 'New option',
      imgUrl: null,
      order: 1
    })
  }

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
          Options
          {" "}
          <ChevronRightIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
        </CollapsibleTrigger>
      </SidebarGroupLabel>
      <CollapsibleContent>
        <SidebarGroupContent>
          <SidebarMenu className="my-4 gap-4">
            <SidebarMenuItem className="px-2 space-y-4">
               <div className="flex justify-between">
                 <Label>
                   Label
                 </Label>
                 <Label>
                   Actions
                 </Label>
               </div>

              <div className="grid gap-2">
                {form.values.options?.map((option, index) => (
                  <div
                    key={index}
                    className="flex flex-1 space-x-2"
                  >
                    <Input
                      {...form.getInputProps(`options.${index}.label`)}
                    />

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => form.removeListItem('options', index)}
                    >
                      <Trash2Icon />
                    </Button>
                  </div>
                ))}
              </div>

              <Button
                size="sm"
                 onClick={handleAddOption}
              >
                <Plus/>
                Add option
              </Button>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </CollapsibleContent>
    </Collapsible>
  )
}
