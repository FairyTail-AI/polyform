import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {Button} from "@/components/ui/button";
import {cn} from "@/lib/utils";
import {ChevronsUpDown} from "lucide-react";
import * as React from "react";
import {Label} from "@/components/ui/label";

export default function FormThemeColorButton() {
  return (
    <Popover>
      <PopoverTrigger>
        <Button
          size="lg"
          variant="outline"
          className="flex justify-between items-center w-full flex-1"
        >
          <div className="flex gap-2 items-center">
            <div
              className={cn(
                "size-5 rounded-full",
                "bg-green-500"
              )}
            />
            <Label className="font-normal">
              Color
            </Label>
          </div>

          <div className="flex gap-2 items-center">
            Green
            <ChevronsUpDown />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent >
        Place content for the popover here.
        Place content for the popover here.
        Place content for the popover here.
        Place content for the popover here.
        Place content for the popover here.
      </PopoverContent>
    </Popover>
  )
}