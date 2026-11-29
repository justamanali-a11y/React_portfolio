import { useEffect, useState } from 'react'
import { Moon, Sun, ArrowUpRight, Menu, X } from 'lucide-react'
import { navItems } from '../data.js'

export default function Navbar({ isDark, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 px-5 lg:px-8 xl:px-[8%] py-4 flex items-center justify-between transition-all duration-300 ${
       scrolled
  ? 'bg-white/90 dark:bg-[#0b0b12]/90'
  : 'bg-transparent'
        }`}
      >
        {/* Brand Logo */}
        <a href="#top" className="text-2xl sm:text-3xl font-bold tracking-tight cursor-pointer flex items-center gap-1">
          Aman Ali<span className="text-fuchsia-600 text-4xl leading-none">.</span>
        </a>

        {/* Desktop Navigation Links */}
        <ul
          className={`hidden md:flex items-center gap-5 lg:gap-6 rounded-full px-8 py-3 backdrop-blur-md border-gray-200/60 dark:border-white/15 font-ovo text-sm lg:text-base ${
            scrolled ? '' : 'bg-white/70 dark:bg-white/5 shadow-sm border'
          }`}
        >
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-fuchsia-600 dark:hover:text-fuchsia-400 transition">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right Action Controls */}
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle Dark Mode"
            className="p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition cursor-pointer"
          >
            {isDark ? <Sun className="w-5 h-5 text-amber-300" /> : <Moon className="w-5 h-5" />}
          </button>

          <a
            href="#contact"
            className="hidden lg:flex items-center gap-2.5 px-7 py-2.5 border border-gray-400 dark:border-white/40 rounded-full font-ovo hover:bg-lightHover dark:hover:bg-darkHover transition"
          >
            Contact
            <ArrowUpRight className="w-4 h-4" />
          </a>

          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open Menu"
            className="block md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Slide-Over Menu (outside <nav> so backdrop-blur doesn't break fixed positioning) */}
      <div
        className={`fixed top-0 -right-64 w-64 h-screen z-50 bg-rose-50 dark:bg-darkHover text-gray-800 dark:text-white shadow-2xl transition-transform duration-500 flex flex-col gap-6 py-20 px-10 font-ovo text-lg ${
          menuOpen ? '-translate-x-64' : 'translate-x-0'
        }`}
      >
        <button
          onClick={closeMenu}
          aria-label="Close Menu"
          className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10"
        >
          <X className="w-6 h-6" />
        </button>

        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={closeMenu} className="hover:text-fuchsia-600">
            {item.mobile}
          </a>
        ))}
      </div>
    </>
  )
}
