"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import {cn} from "@/lib/utils";
import {Separator} from "@/components/ui/separator";

export const Header = () => {

 return (
   <header className="fixed top-0 left-0 z-40 w-full bg-background">
     <div
       className={cn(
         "container mx-auto min-h-20",
         "flex flex-row items-center justify-between",
         "gap-4",
       )}
     >
       <div className="flex items-center">
         <p className="font-semibold">Polyform</p>
       </div>

       <div className="flex gap-4">
         <Button variant="ghost" className="hidden md:inline">
           {"Join Waitlist"}
         </Button>

         <div className="my-2">
           <Separator orientation="vertical" />
         </div>

         <Button>
           <Link href="/login">
             Login
           </Link>
         </Button>
       </div>
     </div>
   </header>
 );
};