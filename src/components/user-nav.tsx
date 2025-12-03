import Image from 'next/image'
import { LogOut } from 'lucide-react'
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from '@/components/ui/sidebar'
import { userProfile } from '@/lib/mock-data'

export function UserNav() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton asChild size="lg">
          <a href="#">
            <Image
              src={userProfile.avatarUrl}
              alt={userProfile.name}
              width={32}
              height={32}
              className="rounded-full"
              data-ai-hint="person portrait"
            />
            <div className="flex flex-col">
              <span className="font-semibold">{userProfile.name}</span>
              <span className="text-xs text-sidebar-foreground/70">
                {userProfile.email}
              </span>
            </div>
          </a>
        </SidebarMenuButton>
      </SidebarMenuItem>
      <SidebarMenuItem>
        <SidebarMenuButton tooltip="Log out">
          <LogOut />
          <span>Log out</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  )
}
