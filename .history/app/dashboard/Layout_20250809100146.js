import React from 'react'
import DashboardProvider from './Provider.jsx'

function layout({children}) {
  return (
    <DashboardProvider>
    {children}
    </DashboardProvider>
  )
}

export default layout