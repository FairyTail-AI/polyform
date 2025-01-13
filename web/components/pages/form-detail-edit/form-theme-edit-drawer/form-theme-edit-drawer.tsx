"use client"

import * as React from "react"
import {AppWindow, ChevronsUpDown, Minus, Plus} from "lucide-react"
import { Bar, BarChart, ResponsiveContainer } from "recharts"

import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {Label} from "@/components/ui/label";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover";
import {cn} from "@/lib/utils";
import FormThemeColorButton from "@/components/pages/form-detail-edit/form-theme-edit-drawer/form-theme-color-button";
import FormThemeFontButton from "@/components/pages/form-detail-edit/form-theme-edit-drawer/form-theme-font-button";

export function FormThemeEditDrawer() {

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline" size="lg" className="flex">
          <AppWindow />

          <div className="flex flex-col items-start">
            <Label className="text-xs font-normal">
              Theme
            </Label>
            <Label>
              Default
            </Label>
          </div>

          <ChevronsUpDown className="ml-auto" />
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-5xl">
          {/*<DrawerHeader>*/}
          {/*  <DrawerTitle>Move Goal</DrawerTitle>*/}
          {/*  <DrawerDescription>Set your daily activity goal.</DrawerDescription>*/}
          {/*</DrawerHeader>*/}
          <div className="p-4 pb-0 grid grid-cols-2 justify-center gap-4">
            <FormThemeColorButton />
            <FormThemeFontButton />

            {/*<div className="flex items-center justify-center space-x-2">*/}
            {/*  <Button*/}
            {/*    variant="outline"*/}
            {/*    size="icon"*/}
            {/*    className="h-8 w-8 shrink-0 rounded-full"*/}
            {/*    onClick={() => onClick(-10)}*/}
            {/*    disabled={goal <= 200}*/}
            {/*  >*/}
            {/*    <Minus />*/}
            {/*    <span className="sr-only">Decrease</span>*/}
            {/*  </Button>*/}
            {/*  <div className="flex-1 text-center">*/}
            {/*    <div className="text-7xl font-bold tracking-tighter">*/}
            {/*      {goal}*/}
            {/*    </div>*/}
            {/*    <div className="text-[0.70rem] uppercase text-muted-foreground">*/}
            {/*      Calories/day*/}
            {/*    </div>*/}
            {/*  </div>*/}
            {/*  <Button*/}
            {/*    variant="outline"*/}
            {/*    size="icon"*/}
            {/*    className="h-8 w-8 shrink-0 rounded-full"*/}
            {/*    onClick={() => onClick(10)}*/}
            {/*    disabled={goal >= 400}*/}
            {/*  >*/}
            {/*    <Plus />*/}
            {/*    <span className="sr-only">Increase</span>*/}
            {/*  </Button>*/}
            {/*</div>*/}
            {/*<div className="mt-3 h-[120px]">*/}
            {/*  <ResponsiveContainer width="100%" height="100%">*/}
            {/*    <BarChart data={data}>*/}
            {/*      <Bar*/}
            {/*        dataKey="goal"*/}
            {/*        style={*/}
            {/*          {*/}
            {/*            fill: "hsl(var(--foreground))",*/}
            {/*            opacity: 0.9,*/}
            {/*          } as React.CSSProperties*/}
            {/*        }*/}
            {/*      />*/}
            {/*    </BarChart>*/}
            {/*  </ResponsiveContainer>*/}
            {/*</div>*/}
          </div>
          <DrawerFooter>
            <div className="flex gap-2 mx-auto w-full max-w-sm">
              <Button
                size="sm"
                className="flex-1"
              >
                Save
              </Button>
              <DrawerClose asChild>
                <Button
                  size="sm"
                  variant="outline"
                  className="flex-1"
                >
                  Cancel
                </Button>
              </DrawerClose>
            </div>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  )
}
