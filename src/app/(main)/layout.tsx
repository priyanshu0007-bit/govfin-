import * as React from "react"
import { Landmark } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarInset,
  SidebarProvider,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { MainNav } from "@/components/main-nav"
import { UserNav } from "@/components/user-nav"

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
            <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Landmark className="h-6 w-6" />
                </div>
                <div className="flex flex-col">
                    <h2 className="text-lg font-semibold tracking-tight text-sidebar-foreground">GovFin AI</h2>
                    <p className="text-xs text-sidebar-foreground/70">Financial Well-being</p>
                </div>
            </div>
        </SidebarHeader>
        <SidebarContent>
          <MainNav />
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter>
          <UserNav />
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  )
}
