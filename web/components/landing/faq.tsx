import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import {PhoneCall} from "lucide-react";
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";

export const FAQ = () => (
 <div className="w-full py-20 lg:py-40">
   <div className="container mx-auto">
     <div className="flex flex-col gap-10">
       <div className="flex text-center justify-center items-center gap-4 flex-col">
         <Badge variant="landing">
           FAQ
         </Badge>

         <div className="flex gap-2 flex-col">
           <h4 className="text-3xl md:text-5xl tracking-tighter max-w-xl text-center font-regular">
             Frequently Asked Questions
           </h4>
           <p className="text-lg leading-relaxed tracking-tight text-muted-foreground max-w-xl text-center">
             Everything you need to know about PolyForm and how it can help you build better forms
           </p>
         </div>
         <Button className="gap-4" variant="outline">
           Have more questions? Join Discord <PhoneCall className="w-4 h-4" />
         </Button>
       </div>
       <div className="max-w-3xl w-full mx-auto">
         <Accordion type="single" collapsible className="w-full">
           <AccordionItem value="1">
             <AccordionTrigger>
               What makes PolyForm different from other form builders?
             </AccordionTrigger>
             <AccordionContent>
               PolyForm is built for developers with type-safety and cross-platform deployment in mind. Unlike traditional form builders, we provide NPM packages and native SDKs for seamless integration into any application.
             </AccordionContent>
           </AccordionItem>

           <AccordionItem value="2">
             <AccordionTrigger>
               How can I integrate PolyForm into my application?
             </AccordionTrigger>
             <AccordionContent>
               Simply install our NPM package and add one line of code: {`<Form id="your-form" />`}. We handle the rest - styling, validation, and data collection.
             </AccordionContent>
           </AccordionItem>

           <AccordionItem value="3">
             <AccordionTrigger>
               Is PolyForm free to use?
             </AccordionTrigger>
             <AccordionContent>
               Yes! We offer a generous free tier with 10,000 monthly submissions. For higher volumes and enterprise features, check our pricing page.
             </AccordionContent>
           </AccordionItem>

           <AccordionItem value="5">
             <AccordionTrigger>
               What platforms does PolyForm support?
             </AccordionTrigger>
             <AccordionContent>
               We support web platforms (React, Vue, Angular), mobile (React Native, iOS, Android), and provide API access for custom integrations.
             </AccordionContent>
           </AccordionItem>

           <AccordionItem value="6">
             <AccordionTrigger>
               How does type safety work in PolyForm?
             </AccordionTrigger>
             <AccordionContent>
               PolyForm generates TypeScript types for your forms, ensuring type-safe data collection and validation across your entire application.
             </AccordionContent>
           </AccordionItem>

           <AccordionItem value="7">
             <AccordionTrigger>
               Can I customize form styling?
             </AccordionTrigger>
             <AccordionContent>
               Absolutely! PolyForm forms can be styled using any CSS framework, and we provide built-in themes that match popular design systems.
             </AccordionContent>
           </AccordionItem>

           <AccordionItem value="8">
             <AccordionTrigger>
               Do you offer enterprise support?
             </AccordionTrigger>
             <AccordionContent>
               Yes, enterprise customers get dedicated support, custom SLAs, and help with implementation and optimization.
             </AccordionContent>
           </AccordionItem>
         </Accordion>
       </div>
     </div>
   </div>
 </div>
);