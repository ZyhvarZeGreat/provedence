'use client'

import React from 'react'

const FractionalOwnership = () => {
  return (
    <section className="bg-[#0a0a0a] pt-40 pb-40">
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-24 flex items-center gap-16">
        <div className="w-1/2 pr-12 self-stretch">
          <div className="sticky top-[120px] flex flex-col items-center justify-center min-h-[600px]">
            <div 
              id="fractional-viz-container"
              className="relative w-[500px] h-[500px] rounded-full overflow-hidden shadow-[0_0_50px_rgba(139,110,78,0.2)]"
              style={{ animation: 'rotate-border 60s linear infinite' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full overflow-hidden shadow-[0_0_0_10px_#0a0a0a] z-[1]">
                <img 
                  src="https://storage.googleapis.com/forge-sites/171ac666ca8afc0c719c6c4ae878683abd560094b437df3b4f6b8a9b6be4d33a.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032649Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=19e56fbaeaa961113eaa250b9b8fc7f36c5aac596abd75bd1151e8f8e2766a3dd3d00b6e492a77226d94e3592c8ca116b31992b7302074a093a5bb0e82b70816a31e3f042ff9f1a20a34fb744473c3ced63516a03d231f840322ee80b716df96ef29262ad8f9e0f7b1dfacbf6166fb3ed8bd3533e0ee7f19803aac89c0b974a95a074a73bf6e4b4cbe303e5c67342457a5e1eb78368146c4a6982af8d498fa69b2c96a8df9a1b6b5261aa624aae5b97af70473d1a53a743d5efe1188b82ea0605df047c580e94b935744395464f4bb1cbc628fef930b89531dca7b1cc5e5ae01b07141d076299ac7f8ebcda79ff18b26a92909b4a91c0969fe0eb510af4f9e54" 
                  alt="A high-resolution image of a Rolex Submariner watch, centered within a circular visualization representing fractional ownership."
                  className="w-full h-full object-cover"
                />
              </div>
              <div 
                className="absolute z-[2] text-[#faf8f3] text-sm py-1 px-2 bg-[rgba(250,248,243,0.03)] backdrop-blur-[20px] backdrop-saturate-[180%] border border-[rgba(232,229,224,0.1)] rounded"
                style={{ 
                  top: 0, 
                  left: 0,
                  animation: 'float-small 3s ease-in-out infinite alternate',
                  animationDelay: '0s'
                }}
              >
                1,000 total shares
              </div>
              <div 
                className="absolute z-[2] text-[#faf8f3] text-sm py-1 px-2 bg-[rgba(250,248,243,0.03)] backdrop-blur-[20px] backdrop-saturate-[180%] border border-[rgba(232,229,224,0.1)] rounded"
                style={{ 
                  top: 0, 
                  right: 0,
                  animation: 'float-small 3s ease-in-out infinite alternate',
                  animationDelay: '1s'
                }}
              >
                $125 per share
              </div>
              <div 
                className="absolute z-[2] text-[#faf8f3] text-sm py-1 px-2 bg-[rgba(250,248,243,0.03)] backdrop-blur-[20px] backdrop-saturate-[180%] border border-[rgba(232,229,224,0.1)] rounded"
                style={{ 
                  bottom: 0, 
                  left: 0,
                  animation: 'float-small 3s ease-in-out infinite alternate',
                  animationDelay: '2s'
                }}
              >
                67% owned
              </div>
              <div 
                className="absolute z-[2] text-[#faf8f3] text-sm py-1 px-2 bg-[rgba(250,248,243,0.03)] backdrop-blur-[20px] backdrop-saturate-[180%] border border-[rgba(232,229,224,0.1)] rounded"
                style={{ 
                  bottom: 0, 
                  right: 0,
                  animation: 'float-small 3s ease-in-out infinite alternate',
                  animationDelay: '3s'
                }}
              >
                Verified $125K
              </div>
            </div>
          </div>
        </div>
        <div className="w-1/2 pl-12">
          <p className="text-[#8b6e4e] mb-6 text-xs font-semibold uppercase tracking-widest" >
            Fractional Ownership
          </p>
          <h2 className="font-ppagrandir text-[#faf8f3] mb-6 text-4xl lg:text-5xl font-light" >
            Invest in Icons, One Share at a Time
          </h2>
          <p className="text-[#cccccc] max-w-[520px] mb-12 text-lg leading-relaxed">
            Can't afford a $125,000 Patek Philippe? Now you don't have to. Own authenticated
            luxury through fractional shares—trade them, hold them, or accumulate to full
            ownership.
          </p>
          <ul className="flex flex-col gap-6 mb-12">
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#8b6e4e] flex items-center justify-center flex-shrink-0">
                <i className="fas fa-dollar-sign text-white text-base"></i>
              </div>
              <div>
                <h5 className="text-lg font-semibold text-[#faf8f3] mb-1">Low Entry Point</h5>
                <p className="text-[15px] text-[#999999]">Access $100K+ assets for as little as $50 per share</p>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#8b6e4e] flex items-center justify-center flex-shrink-0">
                <i className="fas fa-exchange-alt text-white text-base"></i>
              </div>
              <div>
                <h5 className="text-lg font-semibold text-[#faf8f3] mb-1">Liquidity When You Need It</h5>
                <p className="text-[15px] text-[#999999]">Trade shares instantly—no waiting for full-sale buyers</p>
              </div>
            </li>
            <li className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#8b6e4e] flex items-center justify-center flex-shrink-0">
                <i className="fas fa-chart-pie text-white text-base"></i>
              </div>
              <div>
                <h5 className="text-lg font-semibold text-[#faf8f3] mb-1">Diversify Your Portfolio</h5>
                <p className="text-[15px] text-[#999999]">Own pieces of watches, art, and collectibles simultaneously</p>
              </div>
            </li>
          </ul>
          <a 
            href="#marketplace" 
            className="inline-flex h-14 px-12 rounded-sm text-sm font-semibold uppercase tracking-[0.05em] cursor-pointer items-center justify-center no-underline overflow-hidden bg-[#8b6e4e] text-[#faf8f3] border border-[#d4a574] shadow-[0_8px_24px_rgba(139,110,78,0.3)] hover:-translate-y-px hover:shadow-[0_12px_30px_rgba(139,110,78,0.4)] transition-all duration-300"
            
          >
            Explore Fractionalized Assets
          </a>
        </div>
      </div>
    </section>
  )
}

export default FractionalOwnership