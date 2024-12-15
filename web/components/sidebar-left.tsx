"use client"

import * as React from "react"
import {
  AudioWaveform,
  Blocks, Calendar,
  Command,
  Home,
  Inbox,
  MessageCircleQuestion, Search,
  Settings2,
  Sparkles,
  Trash2,
} from "lucide-react"

import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavWorkspaces } from "@/components/nav-workspaces"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent, SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@/components/ui/sidebar"
import {cn} from "@/lib/utils";
import {FormNavQuestions} from "@/components/pages/forms/[formId]/form-sidebar/form-nav-questions";
import DialogFormCreateQuestionButton
  from "@/components/pages/forms/[formId]/form-sidebar/dialog-form-create-question-button";

// This is sample data.
const data = {
  teams: [
    {
      title: "Acme Inc",
      logo: Command,
      plan: "Enterprise",
    },
    {
      title: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      title: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Search",
      url: "#",
      icon: Search,
    },
    {
      title: "Ask AI",
      url: "#",
      icon: Sparkles,
    },
    {
      title: "Home",
      url: "#",
      icon: Home,
      isActive: true,
    },
    {
      title: "Inbox",
      url: "#",
      icon: Inbox,
      badge: "10",
    },
  ],
  navSecondary: [
    {
      title: "Calendar",
      url: "#",
      icon: Calendar,
    },
    {
      title: "Settings",
      url: "#",
      icon: Settings2,
    },
    {
      title: "Templates",
      url: "#",
      icon: Blocks,
    },
    {
      title: "Trash",
      url: "#",
      icon: Trash2,
    },
    {
      title: "Help",
      url: "#",
      icon: MessageCircleQuestion,
    },
  ],
  steps: [
    {
      title: "What is your typical $ rate per post? 💵 This question is required.*",
      url: "#",
      order: 1,
    },
    {
      title: "Family Recipe Collection & Meal Planning",
      url: "#",
      order: 2,
    },
    {
      title: "Fitness Tracker & Workout Routines",
      url: "#",
      order: 3,
    },
    {
      title: "Book Notes & Reading List",
      url: "#",
      order: 4,
    },
    {
      title: "Sustainable Gardening Tips & Plant Care",
      url: "#",
      order: 5,
    },
    {
      title: "Language Learning Progress & Resources",
      url: "#",
      order: 6,
    },
    {
      title: "Home Renovation Ideas & Budget Tracker",
      url: "#",
      order: 7,
    },
    {
      title: "Personal Finance & Investment Portfolio",
      url: "#",
      order: 8,
    },
    {
      title: "Movie & TV Show Watchlist with Reviews",
      url: "#",
      order: 9,
    },
    {
      title: "Daily Habit Tracker & Goal Setting",
      url: "#",
      order: 10,
    },
  ],
  workspaces: [
    {
      title: "Personal Life Management",
      order: "🏠",
      pages: [
        {
          title: "Daily Journal & Reflection",
          url: "#",
          order: "📔",
        },
        {
          title: "Health & Wellness Tracker",
          url: "#",
          order: "🍏",
        },
        {
          title: "Personal Growth & Learning Goals",
          url: "#",
          order: "🌟",
        },
      ],
    },
    {
      title: "Professional Development",
      order: "💼",
      pages: [
        {
          title: "Career Objectives & Milestones",
          url: "#",
          order: "🎯",
        },
        {
          title: "Skill Acquisition & Training Log",
          url: "#",
          order: "🧠",
        },
        {
          title: "Networking Contacts & Events",
          url: "#",
          order: "🤝",
        },
      ],
    },
    {
      title: "Creative Projects",
      order: "🎨",
      pages: [
        {
          title: "Writing Ideas & Story Outlines",
          url: "#",
          order: "✍️",
        },
        {
          title: "Art & Design Portfolio",
          url: "#",
          order: "🖼️",
        },
        {
          title: "Music Composition & Practice Log",
          url: "#",
          order: "🎵",
        },
      ],
    },
    {
      title: "Home Management",
      order: "🏡",
      pages: [
        {
          title: "Household Budget & Expense Tracking",
          url: "#",
          order: "💰",
        },
        {
          title: "Home Maintenance Schedule & Tasks",
          url: "#",
          order: "🔧",
        },
        {
          title: "Family Calendar & Event Planning",
          url: "#",
          order: "📅",
        },
      ],
    },
    {
      title: "Travel & Adventure",
      order: "🧳",
      pages: [
        {
          title: "Trip Planning & Itineraries",
          url: "#",
          order: "🗺️",
        },
        {
          title: "Travel Bucket List & Inspiration",
          url: "#",
          order: "🌎",
        },
        {
          title: "Travel Journal & Photo Gallery",
          url: "#",
          order: "📸",
        },
      ],
    },
  ],
}

export function SidebarLeft({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      className="border-r-0"
      // className="border-r-0 top-[63px] border-l"
      // className={cn(
      //   "sticky hidden lg:flex top-0 border-l",
      //   "calc(h-svh - 63px)"
      // )}
      {...props}
    >
      {/*<SidebarHeader>*/}
      {/*  <TeamSwitcher teams={data.teams} />*/}
      {/*  <NavMain items={data.navMain} />*/}
      {/*</SidebarHeader>*/}
      <SidebarContent>
        <FormNavQuestions />
        {/*<NavWorkspaces workspaces={data.workspaces} />*/}
        {/*<NavSecondary items={data.navSecondary} className="mt-auto" />*/}
      </SidebarContent>
      <SidebarRail />
      <SidebarFooter>
        <DialogFormCreateQuestionButton />
      </SidebarFooter>
    </Sidebar>
  )
}
