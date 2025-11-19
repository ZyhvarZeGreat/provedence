'use client'

import Link from 'next/link'
import React, { useState, useEffect } from 'react'

const Header = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
  }, [mobileMenuOpen])

  return (
    <header 
      className={`fixed top-0 left-0 w-full font-ppagrandir z-[1000] bg-[rgba(10,10,10,0.8)] backdrop-blur-[20px] backdrop-saturate-[180%] border-b border-[rgba(232,229,224,0.08)] flex items-center transition-all duration-300 ${
        scrolled ? 'h-[72px] shadow-[0_4px_20px_rgba(0,0,0,0.3)]' : 'h-20'
      }`}
    >
      <div className="w-full max-w-[1440px] mx-auto flex justify-between items-center h-full px-6 lg:px-12 xl:px-24">
        <Link
          href="/" 
          className="h-8 text-[#faf8f3] text-2xl font-normal tracking-[0.02em] no-underline flex items-center hover:text-[#d4a574] transition-colors flex-shrink-0"
          
        >
          Digtal Twin
        </Link>

        <nav className="hidden lg:flex items-center gap-8 xl:gap-12 ml-8 xl:ml-16">
          <Link
            href="/marketplace" 
            className="text-sm uppercase tracking-[0.05em] text-[#e8e5e0] no-underline relative px-0.5 hover:text-[#8b6e4e] transition-colors after:content-[''] after:absolute after:bottom-[-6px] after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-px after:bg-[#8b6e4e] after:transition-all after:duration-300 hover:after:w-full"
            
          >
            Marketplace
          </Link>
          <Link
            href="/how-it-works" 
            className="text-sm uppercase tracking-[0.05em] text-[#e8e5e0] no-underline relative px-0.5 hover:text-[#8b6e4e] transition-colors after:content-[''] after:absolute after:bottom-[-6px] after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-px after:bg-[#8b6e4e] after:transition-all after:duration-300 hover:after:w-full"
            
          >
            How It Works
          </Link>
          <Link
            href="/verification" 
            className="text-sm uppercase tracking-[0.05em] text-[#e8e5e0] no-underline relative px-0.5 hover:text-[#8b6e4e] transition-colors after:content-[''] after:absolute after:bottom-[-6px] after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-px after:bg-[#8b6e4e] after:transition-all after:duration-300 hover:after:w-full"
            
          >
            Verification
          </Link>
          <Link
            href="/about" 
            className="text-sm uppercase tracking-[0.05em] text-[#e8e5e0] no-underline relative px-0.5 hover:text-[#8b6e4e] transition-colors after:content-[''] after:absolute after:bottom-[-6px] after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-px after:bg-[#8b6e4e] after:transition-all after:duration-300 hover:after:w-full"
            
          >
            About
          </Link>
          <div className="relative group">
            <Link
              href="/resources" 
              className="text-sm uppercase tracking-[0.05em] text-[#e8e5e0] no-underline relative px-0.5 hover:text-[#8b6e4e] transition-colors after:content-[''] after:absolute after:bottom-[-6px] after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-px after:bg-[#8b6e4e] after:transition-all after:duration-300 hover:after:w-full"
              
            >
              Resources <i className="fas fa-chevron-down text-xs"></i>
            </Link>
            <div className="absolute top-full left-0 hidden group-hover:block opacity-0 group-hover:opacity-100 translate-y-2.5 group-hover:translate-y-0 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 bg-[#1a1a1a] border border-[#2a2a2a] min-w-[240px] shadow-lg z-10 py-4 rounded mt-2">
              <Link
                href="#blog" 
                className="block text-[#e8e5e0] py-3 px-6 no-underline text-left capitalize tracking-normal hover:bg-[rgba(255,255,255,0.05)] hover:text-[#d4a574] transition-colors"
                
              >
                Blog
              </Link>
              <Link
                href="#whitepaper" 
                className="block text-[#e8e5e0] py-3 px-6 no-underline text-left capitalize tracking-normal hover:bg-[rgba(255,255,255,0.05)] hover:text-[#d4a574] transition-colors"
                
              >
                Whitepaper
              </Link>
              <Link
                href="#faqs" 
                className="block text-[#e8e5e0] py-3 px-6 no-underline text-left capitalize tracking-normal hover:bg-[rgba(255,255,255,0.05)] hover:text-[#d4a574] transition-colors"
                
              >
                FAQs
              </Link>
            </div>
          </div>
        </nav>

        <div className="flex items-center gap-4 lg:gap-6 ml-8 xl:ml-12 flex-shrink-0">
          <button className="hidden lg:flex h-10 w-10 rounded-full items-center justify-center bg-transparent border border-[#e8e5e0] text-[#faf8f3] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] transition-all duration-300">
            <i className="fas fa-search"></i>
          </button>
          <button 
            className="hidden lg:flex h-14 px-6 xl:px-8 rounded-sm text-sm uppercase tracking-[0.05em] cursor-pointer items-center justify-center no-underline relative overflow-hidden bg-[#8b6e4e] text-[#faf8f3] border border-[#d4a574] shadow-[0_8px_24px_rgba(139,110,78,0.3)] hover:-translate-y-px hover:shadow-[0_12px_30px_rgba(139,110,78,0.4)] transition-all duration-300 gap-2 whitespace-nowrap"
            
          >
            <i className="fas fa-wallet"></i> Connect Wallet
          </button>
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden flex flex-col justify-between w-6 h-5 cursor-pointer"
          >
            <span className="h-0.5 w-full bg-[#faf8f3] rounded-sm"></span>
            <span className="h-0.5 w-full bg-[#faf8f3] rounded-sm"></span>
            <span className="h-0.5 w-full bg-[#faf8f3] rounded-sm"></span>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-[#0a0a0a] z-[1001] flex-col items-center justify-center transition-all duration-300 ${
          mobileMenuOpen 
            ? 'flex opacity-100 translate-x-0' 
            : 'hidden opacity-0 translate-x-full'
        }`}
      >
        <button 
          onClick={() => setMobileMenuOpen(false)}
          className="absolute top-6 right-6 text-[#faf8f3] text-8 cursor-pointer"
        >
          <i className="fas fa-times"></i>
        </button>
        <nav className="flex flex-col items-center gap-8">
          <Link
            href="#marketplace" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl py-4 text-[#faf8f3] no-underline"
            
          >
            Marketplace
          </Link>
          <Link
            href="#how-it-works" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl py-4 text-[#faf8f3] no-underline"
            
          >
            How It Works
          </Link>
          <Link
            href="#verification" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl py-4 text-[#faf8f3] no-underline"
            
          >
            Verification
          </Link>
          <Link
            href="#about" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl py-4 text-[#faf8f3] no-underline"
            
          >
            About
          </Link>
          <Link
            href="#resources" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl py-4 text-[#faf8f3] no-underline"
            
          >
            Resources
          </Link>
          <Link
            href="#connect-wallet" 
            onClick={() => setMobileMenuOpen(false)}
            className="text-2xl py-4 text-[#faf8f3] no-underline"
            
          >
            Connect Wallet
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header