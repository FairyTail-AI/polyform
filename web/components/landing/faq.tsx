import {Badge} from "@/components/ui/badge";
import {Accordion, AccordionContent, AccordionItem, AccordionTrigger} from "@/components/ui/accordion";

const FAQ_ITEMS = [
  {
    title: "What makes Polyform different from other form builders?",
    description: "Polyform revolutionizes form management by unifying all your form data in one secure hub. Our developer-first approach includes ready-to-use NPM packages and native SDKs, enabling seamless integration across web and mobile platforms with just a few lines of code."
  },
  {
    title: "How can I integrate Polyform into my application?",
    description: "Experience instant integration with just one line of code: {`<Form id=\"your-form\" />`}. Polyform intelligently handles everything else - from responsive styling and robust validation to secure data collection, letting you focus on building great features."
  },
  {
    title: "Is Polyform free to use?",
    description: "Yes! Start building with our generous free tier that includes 10,000 monthly submissions - perfect for growing projects. Ready to scale? Book a demo to explore our enterprise features and custom solutions tailored to your needs."
  },
  {
    title: "What platforms does Polyform support?",
    description: "Build without boundaries - Polyform seamlessly works across modern web frameworks (React, Vue, Angular), mobile platforms (React Native, iOS, Android), and offers powerful API access for unlimited customization. Your forms, everywhere."
  },
  {
    title: "Can I customize form styling?",
    description: "Absolutely! Make forms truly yours with complete CSS customization freedom. Plus, jumpstart your design process with our professional built-in themes that perfectly match popular design systems, ensuring your forms always look native to your platform."
  }
];

export const FAQ_ANCHOR = "FAQ";

export const FAQ = () => (
 <section
   id={FAQ_ANCHOR}
   className="w-full py-10 lg:py-40"
 >
   <div className="container mx-auto px-4">
     <div className="flex flex-col gap-10">
       <div className="flex text-center justify-center items-center gap-4 flex-col">
         <Badge variant="landing">
           FAQ
         </Badge>

         <div className="flex gap-2 flex-col">
           <h4 className="text-3xl md:text-5xl tracking-tighter max-w-xl text-center font-regular">
             Frequently Asked Questions
           </h4>
           <p className="text-lg leading-relaxed tracking-tight text-muted-foreground max-w-xl text-center text-pretty">
             Everything you need to know about Polyform and how it can help you build better forms
           </p>
         </div>
       </div>
       <div className="max-w-3xl w-full mx-auto">
         <Accordion type="single" collapsible className="w-full">
           {FAQ_ITEMS.map((item, index) => (
             <AccordionItem
               value={`${index}`}
               key={item.title}
             >
               <AccordionTrigger>
                 {item.title}
               </AccordionTrigger>
               <AccordionContent>
                 {item.description}
               </AccordionContent>
             </AccordionItem>
           ))}
         </Accordion>
       </div>
     </div>
   </div>
 </section>
);