'use client'

import { MoveRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import {FlipWords} from "@/components/ui/flip-words";
import {cn} from "@/lib/utils";
import Link from "next/link";
import {ShimmerButton} from "@/components/ui/shimmer-button";


export const Hero = () => {
  const flippingWords: Array<string> = [
   'Customer Onboarding',
   'Product Signup',
   'Application Form',
   'Payment Flow',
   'Order Request',
   'Contact Form',
   'Health Assessment',
   'Job Application',
   'Service Request',
   'Membership Form'
  ];

  return (
    <div className="w-full py-20 lg:py-40">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0.0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.3,
            duration: 0.3,
            ease: "easeInOut",
          }}
          className="grid grid-cols-1 gap-8 items-center md:grid-cols-2"
        >
          <div className="flex gap-4 flex-col">
            <div>
              <Badge variant="outline" className="text-md">Beta Version</Badge>
            </div>
            <div className="flex gap-4 flex-col">
              <h1 className="text-5xl md:text-7xl max-w-xl tracking-tighter text-left">
                Never Build Forms
                From Scratch Again
              </h1>
              <div
                className={cn(
                  "text-xl leading-relaxed tracking-tight text-muted-foreground max-w-lg text-left",
                  "whitespace-pre-line"
                )}
              >
                Build your next
                <FlipWords words={flippingWords} />
                {'\n'}
                with PolyForm: cross-platform form builder for developers
              </div>
            </div>
            <div className="flex flex-row gap-4">
              <Button size="lg" className="gap-4" variant="outline">
                <Link href="/login">
                  Try Beta
                </Link>
              </Button>
                <Link
                  href="/#waitlist"
                >
                  <ShimmerButton className="inline-flex gap-4 items-center">
                    Join Waitlist <MoveRight className="w-4 h-4" />
                  </ShimmerButton>
                </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div className="bg-muted rounded-md aspect-square"></div>
            <div className="bg-muted rounded-md row-span-2"></div>
            <div className="bg-muted rounded-md aspect-square"></div>
          </div>
        </motion.div>
      </div>
    </div>
  )
};