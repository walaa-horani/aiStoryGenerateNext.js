import { Button } from "@/components/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Book, LayoutDashboardIcon, Settings } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
 
export function AppSidebar() {


    const  menu = [
        {
            title:"Dashboard",
            icon:LayoutDashboardIcon,
            path:"/dashboard"
        },

         {
            title:"My Stories",
            icon:Book,
            path:"/my-stories"
        },

         {
            title:"Setting",
            icon:Settings,
            path:"/settings"
        },
    ]
  return (
    <Sidebar>
      <SidebarHeader className="flex items-center justify-center">

        <Image src="/logo.png" alt="Logo" width={150} height={150} />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
            <Button>Genereate Your Story</Button>
        </SidebarGroup >

         <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu >
               {menu.map((item)=>(
                <SidebarMenuItem className="hover:bg-[#c9749d] group" key={item.title}>
                    <Link href={item.path} className="flex items-center gap-2 mt-4 ml-4">
                    <item.icon className="text-[#c9749d] group-hover:text-white" />
                  <p className="text-lg text-gray-600 group-hover:text-white"> {item.title}</p> 
                    </Link>
                </SidebarMenuItem>
               ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup >
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}