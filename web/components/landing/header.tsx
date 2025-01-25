"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

export const Header = () => {

 return (
   <header className="fixed top-0 left-0 z-40 w-full bg-background">
     <div className="container mx-auto flex min-h-20 flex-row items-center gap-4 lg:grid lg:grid-cols-3">
       <div className="hidden items-center justify-start gap-4 lg:flex">
         <p className="font-semibold">Polyform</p>
       </div>

       <div className="flex lg:justify-center"></div>

       <div className="flex w-full justify-end gap-4">
         <Button variant="ghost" className="hidden md:inline">
           Book a demo
         </Button>
         <div className="hidden border-r md:inline">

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