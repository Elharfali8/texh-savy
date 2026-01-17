import { navLinks } from '@/utils/navLinks'
import { MenuIcon, X } from 'lucide-react'
import Link from 'next/link'

type NavbarProps = {
    sideIsOpen: boolean;
    toggleSidebar: () => void;
}

const Navbar = ({sideIsOpen, toggleSidebar}: NavbarProps) => {
  return (
      <div className='py-4 w-full shadow-md '>
          <div className="container mx-auto px-4 h-full flex items-center justify-between">
              {/* TITLE */}
              <div>
                  <Link href='/' className=' gradient-title' >
                  Tech-Savvy
              </Link>
              </div>
              {/* Links */}
              <ul className='hidden lg:flex items-center gap-3'>
                  {navLinks.map((link) => {
                      const { href, id, title } = link
                      
                      return (
                          <li key={id}>
                              <Link href={href} className='text-lg tracking-wide font-semibold transition-all ease-in-out duration-150 hover:text-[#4F46E5]'>
                              {title}
                              </Link>
                          </li>
                      )
                })}
              </ul>
              

              {/* Start btn */}
              <Link href={'/'}className='btn-primary hidden lg:block'>
                  Start Now
              </Link>

              {/* Navbar toggle button for mobile */}
              <button className='lg:hidden cursor-pointer flex items-center justify-center' onClick={toggleSidebar}>
                  {sideIsOpen ? <X size={27} /> : <MenuIcon size={27} />}
              </button>
          </div>
    </div>
  )
}

export default Navbar