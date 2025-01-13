import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {Button} from "@/components/ui/button";
import {ChevronsUpDown} from "lucide-react";
import * as React from "react";
import {Label} from "@/components/ui/label";

export default function FormThemeFontButton() {
  return (
    <Popover>
      <PopoverTrigger>
        <Button
          size="lg"
          variant="outline"
          className="flex justify-between items-center w-full flex-1"
        >
          <div className="flex gap-2 items-center">
            <span>
              Ag
            </span>
            <Label className="font-normal">
              Font
            </Label>
          </div>

          <div className="flex gap-2 items-center">
            Default
            <ChevronsUpDown />
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        Place content for the popover here.
      </PopoverContent>
    </Popover>
  )
}