import React from 'react'
import DashboardProvider from './Provider'

function Layout({children}) {
  return (
    <DashboardProvider>
    {children}
    </DashboardProvider>
  )
}

export default Layout