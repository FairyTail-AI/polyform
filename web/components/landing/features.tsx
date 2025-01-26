import {Badge} from "@/components/ui/badge";

const FeatureCard = ({ title, description }: { title: string, description: string }) => (
 <div className="flex flex-col gap-2">
   <div className="bg-muted rounded-md aspect-video mb-2"/>
   <h3 className="text-xl tracking-tight">{title}</h3>
   <p className="text-muted-foreground text-base">{description}</p>
 </div>
);

export const Feature = () => (
 <div className="w-full py-20 lg:py-40">
   <div className="container mx-auto px-4">
     <div className="flex flex-col gap-10">
       <div className="flex gap-4 flex-col items-start">
         <Badge variant="landing">
           Everything you need
         </Badge>

         <div className="flex gap-2 flex-col">
           <h2 className="text-3xl md:text-5xl tracking-tighter max-w-xl font-regular text-left">
             One Form Solution for Everything
           </h2>
           <p className="text-lg max-w-xl lg:max-w-lg leading-relaxed tracking-tight text-muted-foreground text-left">
             {"Form development shouldn't be complex. Deploy anywhere with complete control."}
           </p>
         </div>
       </div>

       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
         <FeatureCard
           title="Type-Safe Forms"
           description="Built-in TypeScript support for error-free development"
         />
         <FeatureCard
           title="Cross-Platform"
           description="Deploy to web, mobile or embed anywhere"
         />
         <FeatureCard
           title="Custom Styling"
           description="Match your brand with complete style control"
         />
         <FeatureCard
           title="Real-time Validation"
           description="Validate inputs instantly as users type"
         />
         <FeatureCard
           title="Form Analytics"
           description="Track completion rates and user behavior"
         />
         <FeatureCard
           title="Team Collaboration"
           description="Build and manage forms as a team"
         />
       </div>
     </div>
   </div>
 </div>
);