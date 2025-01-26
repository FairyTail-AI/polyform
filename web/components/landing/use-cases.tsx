import {Check} from "lucide-react";
import {Badge} from "@/components/ui/badge";

export const UseCases = () => (
 <div className="w-full py-10 lg:py-40">
   <div className="container mx-auto px-4">
     <div className="flex gap-4 py-20 lg:py-0 flex-col items-start">
       <Badge variant="landing">Use Cases</Badge>
       
       <div className="flex gap-2 flex-col">
         <h2 className="text-3xl md:text-5xl tracking-tighter lg:max-w-xl font-regular">
           Forms for Every Complexity
         </h2>
         <p className="text-lg max-w-xl lg:max-w-xl leading-relaxed tracking-tight text-muted-foreground">
           Build anything from simple email captures to complex enterprise workflows
         </p>
       </div>

       <div className="flex gap-10 pt-12 flex-col w-full">
         <div className="grid grid-cols-1 md:grid-cols-2 items-start lg:grid-cols-4 gap-10">
           <UseCase
             title="Basic Forms"
             description="Quick data collection forms"
             examples={["Email capture", "Contact forms", "Newsletter signup"]}
           />
           <UseCase
             title="Multi-step Forms"
             description="Guided user journeys"
             examples={["User registration", "Onboarding flows", "Account setup"]}
           />
           <UseCase
             title="Conditional Forms"
             description="Smart forms that adapt"
             examples={["Product config", "Service quotes", "Assessment flows"]}
           />
           <UseCase
             title="Dynamic Forms"
             description="Enterprise-grade complexity"
             examples={["Complex intake", "Interactive apps", "Custom workflows"]}
           />
         </div>
       </div>

     </div>
   </div>
 </div>
);

const UseCase = ({ title, description, examples }: { title: string, description: string, examples: string[] }) => (
 <div className="flex flex-row gap-6 w-full items-start">
   <Check className="size-5 mt-2 text-primary" />
   <div className="flex flex-col gap-1">
     <p className="text-xl">{title}</p>
     <p className="text-muted-foreground">{description}</p>
     <ul className="text-muted-foreground list-disc pl-4 mt-1">
       {examples.map(ex => <li key={ex}>{ex}</li>)}
     </ul>
   </div>
 </div>
);