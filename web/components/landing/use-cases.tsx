import {Check} from "lucide-react";
import {Badge} from "@/components/ui/badge";

export const USECASES_ANCHOR = "UseCases";

export const UseCases = () => (
 <section id={USECASES_ANCHOR} className="w-full py-10 lg:py-40">
   <div className="container mx-auto px-4">
     <div className="flex gap-4 py-20 lg:py-0 flex-col items-start">
       <Badge variant="landing">Use Cases</Badge>

       <div className="flex gap-2 flex-col">
         <h2 className="text-3xl md:text-5xl tracking-tighter lg:max-w-xl font-regular">
           Forms That Fit Your Needs
         </h2>
         <p className="text-lg max-w-xl lg:max-w-xl leading-relaxed tracking-tight text-muted-foreground">
           Choose the perfect form layout for your use case - from quick one-pagers to immersive full-screen experiences
         </p>
       </div>

       <div className="flex gap-10 pt-12 flex-col w-full">
         <div className="grid grid-cols-1 md:grid-cols-2 items-start lg:grid-cols-3 gap-10">
           <UseCase
             title="One-Page Forms"
             description="All fields at a glance"
             examples={["Job applications", "Contact requests", "Event registration", "Newsletter signup"]}
           />
           <UseCase
             title="Full-Screen Forms"
             description="Focus on one question at a time"
             examples={["Customer surveys", "Product feedback", "Onboarding quizzes", "User research"]}
           />
           <UseCase
             title="Smart Logic Forms"
             description="Adapt based on answers"
             examples={["Service configuration", "Insurance quotes", "Employee onboarding", "Grant applications"]}
           />
         </div>
       </div>

     </div>
   </div>
 </section>
);

const UseCase = ({title, description, examples}: { title: string, description: string, examples: string[] }) => (
  <div className="flex flex-row gap-6 w-full items-start">
    <Check className="size-5 mt-2 text-primary"/>
    <div className="flex flex-col gap-1">
      <p className="text-xl">{title}</p>
     <p className="text-muted-foreground">{description}</p>
     <ul className="text-muted-foreground list-disc pl-4 mt-1">
       {examples.map(ex => <li key={ex}>{ex}</li>)}
     </ul>
   </div>
 </div>
);