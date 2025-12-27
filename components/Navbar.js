'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const handleNavClick = (e, href) => {
    e.preventDefault()
    closeMenu()
    const element = document.querySelector(href)
    if (element) {
      const offset = 160 // Account for fixed navbar
      const elementPosition = element.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      })
    }
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link href="#home" onClick={closeMenu}>
            <Image 
              src="/images/horizonlogo.jpg" 
              alt="The Band Horizon" 
              width={200}
              height={80}
              priority
              style={{ height: 'auto', width: 'auto', maxHeight: '80px' }}
            />
          </Link>
        </div>
        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#news" onClick={(e) => handleNavClick(e, '#news')}>News</a></li>
          <li><a href="#shows" onClick={(e) => handleNavClick(e, '#shows')}>Shows</a></li>
          <li><a href="#reels" onClick={(e) => handleNavClick(e, '#reels')}>Music</a></li>
          <li><a href="#contact" onClick={(e) => handleNavClick(e, '#contact')}>Contact</a></li>
        </ul>
        <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  )
}
