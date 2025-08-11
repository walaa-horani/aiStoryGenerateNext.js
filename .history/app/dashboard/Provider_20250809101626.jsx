import React from 'react'
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"

function DashboardProvider({children}) {
  return (
    <div>
         <SidebarProvider>

          <AppSidebar />
      {children}

       </SidebarProvider>
    </div>
  )
}

export default DashboardProvider