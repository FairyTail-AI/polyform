import { ScrollArea } from "@/components/ui/scroll-area"
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from "@/components/ui/dropdown-menu";
import {Button} from "@/components/ui/button";
import {DotsVerticalIcon, PlusIcon} from "@radix-ui/react-icons";

const PAGES = [
  {
    id: "1",
    title: "Welcome",
    type: "welcome",
  },
  {
    id: "2",
    title: "Page Title",
  },
]

export const FormPagesControl = () => {
  return (
    <div className="flex items-center gap-4 w-full whitespace-nowrap border-t p-3">
      <Button variant="outline">
        <PlusIcon />
        {" "}
        Add Page
      </Button>

      <ScrollArea className="w-full">
        <div className="flex w-max space-x-2">
          {PAGES.map(p => (
             <Button key={p.id} variant="secondary">
               {p.title}

               <DropdownMenu>
                 <DropdownMenuTrigger>
                   <DotsVerticalIcon className="size-4 stroke-4" />
                 </DropdownMenuTrigger>
                 <DropdownMenuContent>
                   <DropdownMenuItem>
                     Delete
                   </DropdownMenuItem>
                 </DropdownMenuContent>
              </DropdownMenu>
             </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}