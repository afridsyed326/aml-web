"use client";

import * as React from "react";
import { GalleryVerticalEnd } from "lucide-react";

import {
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    // useSidebar,
} from "@/components/ui/sidebar";
import Typography from "../ui/typography";

export function SidebarAppLogo({}: {
    teams: {
        name: string;
        logo: React.ElementType;
        plan: string;
    }[];
}) {
    // const { isMobile } = useSidebar();
    // const [activeTeam, setActiveTeam] = React.useState(teams[0]);

    // if (!activeTeam) {
    //     return null;
    // }

    return (
        <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton size="lg" asChild>
                    <a href="#">
                        <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg">
                            <GalleryVerticalEnd className="size-4" />
                        </div>
                        <div className="flex flex-col gap-0.5 leading-none">
                            <span className="font-bold">ERP NOW</span>
                            <Typography variant="muted" className="italic">
                                powered by AHY Solutions
                            </Typography>
                        </div>
                    </a>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
    );
}
