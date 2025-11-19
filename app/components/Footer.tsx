import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[rgba(232,229,224,0.08)] py-24 px-6 lg:px-12 xl:px-24 pb-12 text-[#faf8f3] shrink-0">
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_repeat(4,1fr)] gap-12">
          <div>
            <a 
              href="#" 
              className="h-8 text-[#faf8f3] text-2xl font-normal tracking-[0.02em] no-underline block mb-6"
              
            >
              Digtal Twin
            </a>
            <p className="text-[#999999] max-w-[280px] mb-8 text-sm leading-5">
              Blockchain verification for the world's most valuable assets.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] text-[#e8e5e0] flex items-center justify-center text-lg hover:bg-[#8b6e4e] hover:text-white transition-colors duration-300"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a 
                href="#" 
                aria-label="Twitter"
                className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] text-[#e8e5e0] flex items-center justify-center text-lg hover:bg-[#8b6e4e] hover:text-white transition-colors duration-300"
              >
                <i className="fab fa-twitter"></i>
              </a>
              <a 
                href="#" 
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] text-[#e8e5e0] flex items-center justify-center text-lg hover:bg-[#8b6e4e] hover:text-white transition-colors duration-300"
              >
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>
          <div>
            <h5 className="text-lg font-semibold text-[#faf8f3] mb-6" >
              Marketplace
            </h5>
            <ul className="list-none flex flex-col gap-3">
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Watches</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Art</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Jewelry</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Collectibles</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Fractional Assets</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-lg font-semibold text-[#faf8f3] mb-6" >
              Company
            </h5>
            <ul className="list-none flex flex-col gap-3">
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">About Us</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">How It Works</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Team</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Careers</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Press</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-lg font-semibold text-[#faf8f3] mb-6" >
              Resources
            </h5>
            <ul className="list-none flex flex-col gap-3">
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Blog</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Whitepaper</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">FAQs</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Support</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Contact</a></li>
            </ul>
          </div>
          <div>
            <h5 className="text-lg font-semibold text-[#faf8f3] mb-6" >
              Legal
            </h5>
            <ul className="list-none flex flex-col gap-3">
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Terms of Service</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Privacy Policy</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Cookie Policy</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Disclosure</a></li>
              <li><a href="#" className="text-[#e8e5e0] no-underline text-[15px] hover:text-[#8b6e4e] hover:underline transition-colors duration-300">Security</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[rgba(232,229,224,0.05)] mt-16 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-[#999999]">
          <p>© 2024 Digital Twin. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-[#999999] no-underline hover:text-[#8b6e4e] transition-colors duration-300">Sitemap</a>
            <a href="#" className="text-[#999999] no-underline hover:text-[#8b6e4e] transition-colors duration-300">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer