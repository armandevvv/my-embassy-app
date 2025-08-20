"use client";

import * as React from "react";
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Bug,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  Newspaper,
  PieChart,
  Settings2,
  SquareTerminal,
} from "lucide-react";

import { NavMain } from "@/components/nav-main";
import { NavProjects } from "@/components/nav-projects";
import { NavUser } from "@/components/nav-user";
import { TeamSwitcher } from "@/components/team-switcher";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from "@workspace/ui/components/sidebar";

// This is sample data.
const data = {
  user: {
    name: "آرمان سلطانی",
    email: "m@example.com",
    avatar: "https://github.com/shadcn.png",
  },
  teams: [
    {
      name: "تمدید و صدور پاسپورت",
      logo: GalleryVerticalEnd,
      plan: "PASSPORT",
    },
    {
      name: "عقدنامه و طلاق",
      logo: AudioWaveform,
      plan: "MARRIAGE & DIVORCE",
    },
    {
      name: "خدمات اداری",
      logo: Command,
      plan: "SERVICES",
    },
  ],
  navMain: [
    {
      title: "داشبــورد",
      url: "#",
      icon: SquareTerminal,
      isActive: true,
      items: [
        {
          title: "سرویس ها و خدمات",
          url: "services-category",
        },
        {
          title: "تاریخچه سرویس ها و خدمات",
          url: "services-categories-report",
        },
        {
          title: "پیگیری سرویس یا خدمات",
          url: "#",
        },
      ],
    },
    {
      title: "سیستم نوبت دهی",
      url: "#",
      icon: Bot,
      isActive: true,
      items: [
        {
          title: "ثبت سریع نوبت",
          url: "#",
        },
        {
          title: "تغییر وضعیت نوبت",
          url: "#",
        },
        {
          title: "بررسی نوبت",
          url: "#",
        },
      ],
    },
    {
      title: "تاریخچه و گزارشات",
      url: "#",
      icon: BookOpen,
      items: [
        {
          title: "گزارش خدمات",
          url: "#",
        },
        {
          title: "گزارش در آمد و صورتحساب",
          url: "#",
        },
        {
          title: "گزارش خدمات لغو شده",
          url: "#",
        },
        {
          title: "گزارش به صورت نمودار",
          url: "#",
        },
      ],
    },
    {
      title: "تنظیمات",
      url: "#",
      icon: Settings2,
      items: [
        {
          title: "تنظیمات عمومی",
          url: "#",
        },
        {
          title: "تنظیمات ساعت کاری",
          url: "#",
        },
        {
          title: "تنظیمات ارسال پیامک",
          url: "#",
        },
      ],
    },
  ],
  projects: [
    {
      name: "گزارش باگ",
      url: "report-bug",
      icon: Bug,
    },
    {
      name: "اطلاع رسانی و هشدار",
      url: "alerts-notifcation",
      icon: Newspaper,
    },
  ],
};

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="icon" side="right" {...props}>
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavProjects projects={data.projects} />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
