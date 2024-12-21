import {cn} from "@/lib/utils";
import * as React from "react";

export default function FormQuestionDetailFooter() {
  return (
    <footer
      className={cn(
        "z-20 fixed bottom-0 w-full",
        "flex flex-col p-5 shrink-0 items-center gap-2 bg-background",
        "border-t border-sidebar-border"
      )}
    >
      <div className="container mx-auto px-4 flex flex-col flex-1 items-center gap-2">
        <button
          className="shadow-[inset_0_0_0_2px_#616467] text-black px-12 py-4 rounded-full tracking-widest uppercase font-bold bg-transparent hover:bg-[#616467] hover:text-white dark:text-neutral-200 transition duration-200">
          Continue
        </button>
      </div>
    </footer>
  )
}