'use client'

import React, { useState } from 'react'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

const Header = () => {
  const [sideIsOpen, setSideIsOpen] = useState(false)

  const toggleSidebar = () => {
    setSideIsOpen(prev => !prev)
  }

  const closeSidebar = () => {
    setSideIsOpen(false)
  }

  return (
    <header>
      <Navbar sideIsOpen={sideIsOpen} toggleSidebar={toggleSidebar} />
      {sideIsOpen && <Sidebar sideIsOpen={sideIsOpen}  />}
    </header>
  )
}

export default Header
