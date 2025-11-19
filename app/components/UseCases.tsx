import React from 'react'

const UseCases = () => {
  return (
    <section 
      className="pt-40 pb-40 text-[#faf8f3] relative"
      style={{
        background: 'linear-gradient(to right, #0a0a0a 40%, #faf8f3 40%)'
      }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-24 flex">
        <div className="w-[40%] pr-8 flex flex-col justify-center sticky top-24 h-[calc(100vh-6rem)] items-start">
          <p className="text-[#8b6e4e] mb-6 text-xs font-semibold uppercase tracking-widest" style={{ fontFamily: 'ppAgrandir, sans-serif', fontWeight: 500 }}>
            Designed For
          </p>
          <h2 className="font-ppagrandir text-[#faf8f3] mb-16 max-w-[500px] text-4xl lg:text-5xl font-light" >
            From Collectors to Institutional Investors
          </h2>
        </div>
        <div className="w-[60%] pl-8">
          <div className="bg-[#faf8f3] border border-[#e8e5e0] rounded-lg py-8 px-8 min-h-[420px] relative overflow-hidden text-[#0a0a0a] mb-6 hover:bg-[#f7f5ef] hover:border-[#8b6e4e] hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300">
            <span className="absolute top-6 left-6 z-0 text-[80px] font-light text-[rgba(0,0,0,0.08)]" >
              01
            </span>
            <svg 
              className="absolute bottom-0 right-0 w-[200px] h-[200px] opacity-15 z-0 transition-transform duration-600 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-105 group-hover:rotate-2" 
              viewBox="0 0 200 200" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="2"></circle>
              <path d="M100 20 L120 40 L100 60 L80 40 L100 20 Z" fill="currentColor" fillOpacity="0.2"></path>
              <circle cx="100" cy="100" r="20" fill="currentColor" fillOpacity="0.3"></circle>
            </svg>
            <div className="relative z-[1] flex flex-col h-full">
              <h4 className="text-[#0a0a0a] text-[28px] mb-3 font-semibold">Private Collectors</h4>
              <p className="text-[#666666] mb-6 max-w-[360px] text-[15px]">
                Authenticate your collection, access instant liquidity, and protect your
                investments with blockchain-verified provenance that increases resale value.
              </p>
              <ul className="flex flex-col gap-2 mb-6">
                <li className="flex items-start gap-2 text-sm font-medium text-[#8b6e4e]">
                  <i className="fas fa-check-circle text-[#8b6e4e] mt-0.5"></i> Instant authentication verification
                </li>
                <li className="flex items-start gap-2 text-sm font-medium text-[#8b6e4e]">
                  <i className="fas fa-check-circle text-[#8b6e4e] mt-0.5"></i> 30% higher resale values
                </li>
                <li className="flex items-start gap-2 text-sm font-medium text-[#8b6e4e]">
                  <i className="fas fa-check-circle text-[#8b6e4e] mt-0.5"></i> Fractional liquidity options
                </li>
              </ul>
              <a href="#" className="mt-auto text-[#8b6e4e] no-underline hover:text-[#d4a574] transition-colors duration-300" style={{ fontFamily: 'ppAgrandir, sans-serif', fontWeight: 500 }}>
                Learn more <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>

          <div className="bg-[#faf8f3] border border-[#e8e5e0] rounded-lg py-8 px-8 min-h-[420px] relative overflow-hidden text-[#0a0a0a] mb-6 hover:bg-[#f7f5ef] hover:border-[#8b6e4e] hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300">
            <span className="absolute top-6 left-6 z-0 text-[80px] font-light text-[rgba(0,0,0,0.08)]" >
              02
            </span>
            <svg 
              className="absolute bottom-0 right-0 w-[200px] h-[200px] opacity-15 z-0 transition-transform duration-600 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-105 group-hover:rotate-2" 
              viewBox="0 0 200 200" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="20" y="80" width="30" height="100" fill="currentColor" fillOpacity="0.3"></rect>
              <rect x="70" y="50" width="30" height="130" fill="currentColor" fillOpacity="0.4"></rect>
              <rect x="120" y="20" width="30" height="160" fill="currentColor" fillOpacity="0.5"></rect>
              <path d="M150 20 L150 180 L20 180 Z" fill="currentColor" fillOpacity="0.1"></path>
            </svg>
            <div className="relative z-[1] flex flex-col h-full">
              <h4 className="text-[#0a0a0a] text-[28px] mb-3 font-semibold">Investment Firms</h4>
              <p className="text-[#666666] mb-6 max-w-[360px] text-[15px]">
                Add alternative assets to portfolios without storage complexity. Fractional
                ownership enables diversified exposure to high-value collectibles with
                institutional-grade reporting.
              </p>
              <ul className="flex flex-col gap-2 mb-6">
                <li className="flex items-start gap-2 text-sm font-medium text-[#8b6e4e]">
                  <i className="fas fa-check-circle text-[#8b6e4e] mt-0.5"></i> Portfolio diversification
                </li>
                <li className="flex items-start gap-2 text-sm font-medium text-[#8b6e4e]">
                  <i className="fas fa-check-circle text-[#8b6e4e] mt-0.5"></i> Automated compliance reporting
                </li>
                <li className="flex items-start gap-2 text-sm font-medium text-[#8b6e4e]">
                  <i className="fas fa-check-circle text-[#8b6e4e] mt-0.5"></i> Fractional position management
                </li>
              </ul>
              <a href="#" className="mt-auto text-[#8b6e4e] no-underline hover:text-[#d4a574] transition-colors duration-300" style={{ fontFamily: 'ppAgrandir, sans-serif', fontWeight: 500 }}>
                Learn more <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>

          <div className="bg-[#faf8f3] border border-[#e8e5e0] rounded-lg py-8 px-8 min-h-[420px] relative overflow-hidden text-[#0a0a0a] mb-6 hover:bg-[#f7f5ef] hover:border-[#8b6e4e] hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300">
            <span className="absolute top-6 left-6 z-0 text-[80px] font-light text-[rgba(0,0,0,0.08)]" >
              03
            </span>
            <svg 
              className="absolute bottom-0 right-0 w-[200px] h-[200px] opacity-15 z-0 transition-transform duration-600 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-105 group-hover:rotate-2" 
              viewBox="0 0 200 200" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M100 20 L180 60 L180 140 L100 180 L20 140 L20 60 L100 20 Z" stroke="currentColor" strokeWidth="2"></path>
              <circle cx="100" cy="100" r="30" fill="currentColor" fillOpacity="0.3"></circle>
              <rect x="90" y="70" width="20" height="60" fill="currentColor" fillOpacity="0.2"></rect>
            </svg>
            <div className="relative z-[1] flex flex-col h-full">
              <h4 className="text-[#0a0a0a] text-[28px] mb-3 font-semibold">Luxury Retailers & Dealers</h4>
              <p className="text-[#666666] mb-6 max-w-[360px] text-[15px]">
                Offer customers certified authenticity, reduce return fraud, and tap into the
                $50B+ secondary market with instant verification and blockchain provenance
                transfer.
              </p>
              <ul className="flex flex-col gap-2 mb-6">
                <li className="flex items-start gap-2 text-sm font-medium text-[#8b6e4e]">
                  <i className="fas fa-check-circle text-[#8b6e4e] mt-0.5"></i> Zero counterfeit liability
                </li>
                <li className="flex items-start gap-2 text-sm font-medium text-[#8b6e4e]">
                  <i className="fas fa-check-circle text-[#8b6e4e] mt-0.5"></i> Instant buyer confidence
                </li>
                <li className="flex items-start gap-2 text-sm font-medium text-[#8b6e4e]">
                  <i className="fas fa-check-circle text-[#8b6e4e] mt-0.5"></i> Secondary market revenue
                </li>
              </ul>
              <a href="#" className="mt-auto text-[#8b6e4e] no-underline hover:text-[#d4a574] transition-colors duration-300" style={{ fontFamily: 'ppAgrandir, sans-serif', fontWeight: 500 }}>
                Learn more <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>

          <div className="bg-[#faf8f3] border border-[#e8e5e0] rounded-lg py-8 px-8 min-h-[420px] relative overflow-hidden text-[#0a0a0a] mb-6 hover:bg-[#f7f5ef] hover:border-[#8b6e4e] hover:shadow-[0_10px_30px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300">
            <span className="absolute top-6 left-6 z-0 text-[80px] font-light text-[rgba(0,0,0,0.08)]" >
              04
            </span>
            <svg 
              className="absolute bottom-0 right-0 w-[200px] h-[200px] opacity-15 z-0 transition-transform duration-600 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-105 group-hover:rotate-2" 
              viewBox="0 0 200 200" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M100 20 C140 20 180 60 180 100 C180 140 140 180 100 180 C60 180 20 140 20 100 C20 60 60 20 100 20 Z" stroke="currentColor" strokeWidth="2"></path>
              <circle cx="100" cy="100" r="40" fill="currentColor" fillOpacity="0.3"></circle>
              <path d="M80 100 L95 115 L120 85" stroke="#FAF8F3" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
            <div className="relative z-[1] flex flex-col h-full">
              <h4 className="text-[#0a0a0a] text-[28px] mb-3 font-semibold">Insurance Providers</h4>
              <p className="text-[#666666] mb-6 max-w-[360px] text-[15px]">
                Access real-time condition data, verified provenance, and tamper detection to
                reduce claims fraud. IoT sensors provide continuous risk monitoring.
              </p>
              <ul className="flex flex-col gap-2 mb-6">
                <li className="flex items-start gap-2 text-sm font-medium text-[#8b6e4e]">
                  <i className="fas fa-check-circle text-[#8b6e4e] mt-0.5"></i> 60% reduction in fraud claims
                </li>
                <li className="flex items-start gap-2 text-sm font-medium text-[#8b6e4e]">
                  <i className="fas fa-check-circle text-[#8b6e4e] mt-0.5"></i> Real-time risk assessment
                </li>
                <li className="flex items-start gap-2 text-sm font-medium text-[#8b6e4e]">
                  <i className="fas fa-check-circle text-[#8b6e4e] mt-0.5"></i> Automated valuation updates
                </li>
              </ul>
              <a href="#" className="mt-auto text-[#8b6e4e] no-underline hover:text-[#d4a574] transition-colors duration-300" style={{ fontFamily: 'ppAgrandir, sans-serif', fontWeight: 500 }}>
                Learn more <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default UseCases
