import {Badge} from "@/components/ui/badge";

const FeatureCard = ({ title, description }: { title: string, description: string }) => (
 <div className="flex flex-col gap-2">
   <div className="bg-muted rounded-md aspect-video mb-2"/>
   <h3 className="text-xl tracking-tight">{title}</h3>
   <p className="text-muted-foreground text-base">{description}</p>
 </div>
);

export const FEATURES_ANCHOR = "Features";

export const Features = () => (
 <section id={FEATURES_ANCHOR} className="w-full py-10 lg:py-40">
   <div className="container mx-auto px-4">
     <div className="flex flex-col gap-10">
       <div className="flex gap-4 flex-col items-start">
         <Badge variant="landing">
           Build Without Limits
         </Badge>

         <div className="flex gap-2 flex-col">
           <h2 className="text-3xl md:text-5xl tracking-tighter max-w-xl font-regular text-left">
             One Platform
             <br />
             for All Your Forms
           </h2>
           <p className="text-lg max-w-xl lg:max-w-lg leading-relaxed tracking-tight text-muted-foreground text-left">
             Create powerful forms in minutes with complete control over functionality, styling, and deployment.
           </p>
         </div>
       </div>

       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
         <FeatureCard
           title="Cross-Platform"
           description="Build once, run on web, mobile, and any platform"
         />
         <FeatureCard
           title="Custom Styling"
           description="Match your brand perfectly with full style control"
         />
         <FeatureCard
           title="Real-time Validation"
           description="Instant feedback as users type"
         />
         <FeatureCard
           title="Form Analytics"
           description="Track completion rates and identify drop-offs"
         />
       </div>
     </div>
   </div>
 </section>
);