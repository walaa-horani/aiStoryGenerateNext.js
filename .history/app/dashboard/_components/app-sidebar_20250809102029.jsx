import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
} from "@/components/ui/sidebar"
import Image from "next/image"
 
export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="flex items-center justify-center">

        <Image src="/logo.png" alt="Logo" width={150} height={150} />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
            <Button>Genereate Your Story</Button>
        </SidebarGroup >
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}