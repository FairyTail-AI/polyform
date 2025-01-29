import {Badge} from "@/components/ui/badge";
import {MoveRight} from "lucide-react";
import {ShimmerButton} from "@/components/ui/shimmer-button";
import { WAITLIST_FORM_URL } from "@/lib/external-variables";

export const B2BSUITE_ANCHOR = "B2BSuite"

export const B2BSuite = () => (
  <section id={B2BSUITE_ANCHOR} className="w-full py-10 lg:py-40">
   <div className="container mx-auto">
     <div className="flex flex-col text-center bg-muted rounded-md p-4 lg:p-14 gap-8 items-center">
       <Badge variant="landing">
         B2B SaaS Suite
       </Badge>

       <div className="flex flex-col gap-2">
         <h3 className="text-3xl md:text-5xl tracking-tighter max-w-xl text-pretty">
           The easy solution to multi-tenancy
         </h3>
         <p className="text-lg leading-relaxed tracking-tight text-muted-foreground max-w-xl">
           Polyform has all the features you need to onboard and manage forms across organizations in your multi-tenant SaaS application.
         </p>
       </div>

       <div className="flex flex-row gap-4">
         <a
           href={WAITLIST_FORM_URL}
           className="inline-flex gap-4 items-center"
         >
           <ShimmerButton>
             Join Waitlist <MoveRight className="w-4 h-4" />
           </ShimmerButton>
         </a>
       </div>
     </div>
   </div>
 </section>
);