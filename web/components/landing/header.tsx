"use client";

import { Button } from "@/components/ui/button";
// import Link from "next/link";
import {cn} from "@/lib/utils";
import {WAITLIST_FORM_URL} from "@/lib/external-variables";
// import {Separator} from "@/components/ui/separator";

export const Header = () => {

 return (
   <header className="fixed top-0 left-0 z-40 w-full bg-background">
     <div
       className={cn(
         "container mx-auto px-4 min-h-20",
         "flex flex-row items-center justify-between",
         "gap-4",
       )}
     >
       <div className="flex items-center">
         <p className="font-semibold text-lg md:text-xl">Polyform</p>
       </div>

       <div className="flex gap-4">
         {/*<Button variant="outline">*/}
         {/*  {"Request Demo"}*/}
         {/*</Button>*/}

         {/*<div className="my-2">*/}
         {/*  <Separator orientation="vertical" />*/}
         {/*</div>*/}

         {/*<Button>*/}
         {/*  <Link href="/login">*/}
         {/*    Login*/}
         {/*  </Link>*/}
         {/*</Button>*/}

         <a
           href={WAITLIST_FORM_URL}
         >
           <Button variant="outline">
             Request Demo
           </Button>
         </a>
       </div>
     </div>
   </header>
 );
};