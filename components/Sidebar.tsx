'use client'

import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '@/utils/navLinks'
import Link from 'next/link'

type SidebarProps = {
  sideIsOpen: boolean
}

const Sidebar = ({ sideIsOpen }: SidebarProps) => {
  return (
    <AnimatePresence>
      {sideIsOpen && (
        <motion.aside
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="
            fixed top-19.25 left-0 z-50
            h-full w-64 bg-white shadow-xl p-4
          "
        >
                  <ul>
                      {navLinks.map((link) => {
              const { href, id, title } = link 
              return (
                  <li key={id} className='mb-4'>
                        <Link href={href} className='text-lg font-medium hover:bg-[#4F46E5] transition-colors duration-150 ease-in-out bg-gray-100 block p-1 rounded hover:text-white'>
                            {title}
                        </Link>
                  </li>
              )
          })}
          </ul>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}

export default Sidebar
