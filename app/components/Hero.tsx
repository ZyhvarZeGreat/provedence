'use client'

import React from 'react'

const Hero = () => {
  return (
    <>
     <section className="min-h-screen bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#2a1810] relative flex items-center overflow-hidden pt-60 pb-60">
        {/* Noise Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'%3E%3C/feTurbulence%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(https://storage.googleapis.com/forge-sites/e451e69784ec923d880dc9df66320128ebc2c784731508dfcc69eec921772393.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032650Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=7a003ff6ab9ad10cfbe247257d8da35daaecd8654301e419e405af46a550246ca557fa66967db1a60d83bddf6962216745be2e0ff3f0e9d1dfe1f9de6f0cfc40beef96bd81b39ef170e00f03b40135c592278d7eb495679fdf3781ee60246a2e7d8cea562f72802c2e0e5d67f0bd9dd23a01af875f7c818881b895800297c9a65a4ee461f7ad1bbb6f1e72095e2cbc9a8633a707bb90f5e0c3aaa810fbdcd387ba0e45eb74f1b9c9697e6ddcaf9a1dfdc29b379a50868644bb78c8aa2bc5a8bd06a85cd596b12104a034afac8501c150166ce3ea7fa25614bc376cf5b1c1f5c46140b6732100be9e1f79ed8a4001a68f52749034788b862cd733f180d64c97b9)'%3E%3C/rect%3E%3C/svg%3E")`,
            backgroundSize: '100px'
          }}
        />
        
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Hero Left */}
            <div className="text-center lg:text-left">
              <span 
                className="inline-flex items-center gap-2 mb-8 bg-[rgba(139,110,78,0.15)] border border-[rgba(139,110,78,0.3)] text-[#d4a574] py-2 px-4 rounded-[20px] tracking-widest text-xs font-semibold uppercase"
            
              >
                <i className="fas fa-shield-alt"></i> Blockchain-Verified Authenticity
              </span>
              <h1 
                className="mb-8 font-ppagrandir text-[#faf8f3] text-[96px] leading-[1.05] tracking-[-0.03em] font-light"
               
              >
                Own a Piece of<br />
                <span className="bg-gradient-to-r from-[#8b6e4e] via-[#d4a574] to-[#8b6e4e] bg-clip-text text-transparent">
                  Timeless Luxury
                </span>
              </h1>
              <p className="max-w-[580px] mb-12 text-xl leading-relaxed text-[#e8e5e0] font-light mx-auto lg:mx-0">
                Invest in authenticated watches, art, and collectibles—backed by blockchain
                verification and fractional ownership. Where physical luxury meets digital certainty.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 mb-8">
                <a 
                  href="#featured-assets" 
                  className="group relative h-14 px-12 rounded-sm text-sm font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline overflow-hidden bg-[#8b6e4e] text-[#faf8f3] border border-[#d4a574] shadow-[0_8px_24px_rgba(139,110,78,0.3)] hover:-translate-y-px hover:shadow-[0_12px_30px_rgba(139,110,78,0.4)] active:scale-[0.98] active:bg-[#7b6245] active:shadow-[0_4px_12px_rgba(139,110,78,0.2)] transition-all duration-300 before:content-[''] before:absolute before:top-0 before:left-[-75%] before:w-1/2 before:h-full before:bg-gradient-to-r before:from-transparent before:to-[rgba(255,255,255,0.3)] before:skew-x-[-20deg] before:transition-all before:duration-600 hover:before:left-[125%]"
                
                >
                  Explore Marketplace <i className="fas fa-arrow-right ml-2"></i>
                </a>
                <a 
                  href="#how-it-works" 
                  className="h-14 px-12 rounded-sm text-sm font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline bg-transparent border border-[#e8e5e0] text-[#faf8f3] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300 gap-3"
                
                >
                  <i className="fas fa-play"></i> How It Works
                </a>
              </div>
              <p className="mt-8 text-xs font-medium uppercase text-[#666666] flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <span className="flex items-center gap-2">
                  <i className="fas fa-check"></i> Bank-grade security
                </span>
                <span className="flex items-center gap-2">
                  <i className="fas fa-check"></i> Certified authenticators
                </span>
                <span className="flex items-center gap-2">
                  <i className="fas fa-check"></i> Blockchain immutable
                </span>
              </p>
            </div>

            {/* Hero Right */}
            <div className="relative flex justify-center items-center">
              <div 
                className="w-[600px] h-[750px] border border-[rgba(232,229,224,0.15)] rounded-sm shadow-[0_32px_64px_rgba(0,0,0,0.4)] relative overflow-hidden transition-transform duration-300"
                style={{ 
                  transform: 'perspective(1000px) rotateY(-5deg) rotateX(5deg)',
                  transformOrigin: 'bottom right'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateY(-3deg) rotateX(3deg) translateY(-12px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'perspective(1000px) rotateY(-5deg) rotateX(5deg)'
                }}
              >
                <img 
                  src="https://storage.googleapis.com/forge-sites/dec759c7c0f67dceff6b6536aca162e55a21003316854b71b1536324696f52e9.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=6f3e9b15035b84c8ec6319455fe146efaae976094c6b808099f3c8bfa8c466af60cefa763d3c4b3bf0cfc3f24223c62b403865b492763477adc35df10c21df49aa5d4861e6d88fa58923b3cebcab0a9bce77aba14d73193879ac4af00ea6f3015df4a7284361df4bca30778d48f9d6b596be1867501ae4b389f2c5fcfbf20830c9e39b2b382ae6179ded391a27cd9d5243422516e18dcf7255244db76be81e90215a9d1cb7708fe818812bd67a4fe361619a4ffc28ef898b0b71ad69deed27afc7dc116a8826101a2731c1855fdf48515056444543d82119b9f40e2a56e10bb39b786ac1264d2761402373198e649694977d07d21ec72101fb64b26f3fd5e18b" 
                  alt="A luxurious Patek Philippe Nautilus watch with a deep blue dial and integrated steel bracelet, elegantly displayed on a dark, textured surface."
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-[rgba(10,10,10,0.95)] to-transparent p-8 text-[#faf8f3]">
                  <span 
                    className="absolute top-8 right-8 -translate-y-1/2 inline-flex items-center gap-2 bg-[#1a5f4f] text-white py-1.5 px-3 rounded-full text-xs font-bold uppercase shadow-[0_2px_8px_rgba(26,95,79,0.4)]"
                
                  >
                    <i className="fas fa-check"></i> Verified
                  </span>
                  <h4 className="mb-2 text-2xl font-medium">
                    Patek Philippe Nautilus 5711/1A
                  </h4>
                  <p className="text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase text-[#999999] mb-4">
                    Luxury Watch
                  </p>
                  <p className="text-[40px] font-bold mb-4 bg-gradient-to-r from-[#8b6e4e] via-[#d4a574] to-[#8b6e4e] bg-clip-text text-transparent">
                    $150,000
                  </p>
                  <a 
                    href="#" 
                    className="relative inline-flex items-center gap-3 text-base font-medium text-[#8b6e4e] no-underline hover:text-[#d4a574] transition-colors duration-300 after:content-[''] after:block after:w-0 after:h-px after:bg-[#d4a574] after:absolute after:bottom-[-4px] after:left-0 after:transition-all after:duration-300 hover:after:w-full"
                
                  >
                    View Details <i className="fas fa-arrow-right"></i>
                  </a>
                </div>
              </div>
              
              {/* Floating Metadata Cards */}
              <div 
                className="absolute top-[15%] left-0 bg-[rgba(250,248,243,0.03)] backdrop-blur-2xl backdrop-saturate-180 border border-[rgba(232,229,224,0.1)] rounded-lg py-4 px-6 text-[#e8e5e0] text-sm z-2"
                style={{ 
                  fontFamily: 'ppAgrandir, sans-serif', 
                  fontWeight: 500,
                  animation: 'float 5s ease-in-out infinite alternate',
                  animationDelay: '0s'
                }}
              >
                <i className="fas fa-shield-alt mr-2"></i> Verified Status: Authentic
              </div>
              <div 
                className="absolute bottom-[10%] left-[10%] bg-[rgba(250,248,243,0.03)] backdrop-blur-2xl backdrop-saturate-180 border border-[rgba(232,229,224,0.1)] rounded-lg py-4 px-6 text-[#e8e5e0] text-sm z-2"
                style={{ 
                  fontFamily: 'ppAgrandir, sans-serif', 
                  fontWeight: 500,
                  animation: 'float 5s ease-in-out infinite alternate',
                  animationDelay: '1s'
                }}
              >
                <i className="fas fa-cubes mr-2"></i> Blockchain Proof: #AX32...RTF
              </div>
              <div 
                className="absolute top-[50%] right-0 bg-[rgba(250,248,243,0.03)] backdrop-blur-2xl backdrop-saturate-180 border border-[rgba(232,229,224,0.1)] rounded-lg py-4 px-6 text-[#e8e5e0] text-sm z-2"
                style={{ 
                  fontFamily: 'ppAgrandir, sans-serif', 
                  fontWeight: 500,
                  animation: 'float 5s ease-in-out infinite alternate',
                  animationDelay: '2s'
                }}
              >
                <i className="fas fa-share-alt mr-2"></i> Shares: 1000 Available
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[#666666] opacity-60 flex flex-col items-center gap-2">
          <p className="text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">
            Scroll to explore
          </p>
          <i className="fas fa-arrow-down" style={{ animation: 'bounce 1.5s infinite' }}></i>
        </div>
      </section>
      <section className="bg-[#faf8f3] text-[#0a0a0a] pt-40 pb-40 text-center">
        <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-24">
          <p className="text-[#8b6e4e] mb-6 text-xs font-semibold uppercase tracking-widest">
            Trusted by Collectors Worldwide
          </p>
          <h2 className="font-ppagrandir text-[#0a0a0a] text-5xl lg:text-6xl font-light mb-16" >
            Unparalleled Trust & Provenance
          </h2>

          <div className="flex justify-center flex-wrap gap-24 mt-24">
            <div>
              <p className="text-[72px] font-medium leading-none text-[#0a0a0a]" data-target="2.4" style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}>
                0
              </p>
              <p className="text-[#666666] mt-3 text-sm">B+ Assets Verified</p>
            </div>
            <div>
              <p className="text-[72px] font-medium leading-none text-[#0a0a0a]" data-target="15000" style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}>
                0
              </p>
              <p className="text-[#666666] mt-3 text-sm">+ Verified Items</p>
            </div>
            <div>
              <p className="text-[72px] font-medium leading-none text-[#0a0a0a]" data-target="99.9" style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}>
                0
              </p>
              <p className="text-[#666666] mt-3 text-sm">% Authentication Accuracy</p>
            </div>
            <div>
              <p className="text-[72px] font-medium leading-none text-[#0a0a0a]" data-target="128" style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}>
                0
              </p>
              <p className="text-[#666666] mt-3 text-sm">+ Partner Authenticators</p>
            </div>
          </div>

          <div className="mt-24 flex justify-center flex-wrap gap-12">
            <div className="bg-[rgba(255,255,255,0.4)] border border-[rgba(0,0,0,0.08)] rounded-lg py-6 px-8 flex items-center justify-center min-w-[180px] h-[100px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] group">
              <img 
                src="https://storage.googleapis.com/forge-sites/60cec41d5a09c7950dfe4b4f884191de90c0eb24e59a9d07045a57af26a08cee.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=1131ea5850fb2ca8f2e332afedccbb1723abfc594aed580e830f621ae5143e4962fd132b33b4bc5c4de8c36a9a004608f20f381eddcd1552ab2638f51c201c8dd41917094fea4b0b24308d5ff07adb070adf8abdc4734112a6da45db795cd02865bac3f418c0f985c3035d77c1abf81a4c4dc3d18bad03518dc05d6f41863ca83072d547d944adc852df698426403e87a321eff2996ab2d712fcd18f909b562b1a51311174757b85a582ea24cf63d7c5fb78d443183d8bb38f1b558a2f40083156e5faca14eeed9ea82694484fbe9708568c67c384749d5934b53dcf6db9a5d0773a1790232478bd24ded924ce3e0887ceaa2c4609997c23008c90291206e937" 
                alt="Christie's auction house logo, renowned for fine art and luxury goods."
                className="h-10 max-w-[120px] grayscale opacity-40 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
              />
            </div>  
            <div className="bg-[rgba(255,255,255,0.4)] border border-[rgba(0,0,0,0.08)] rounded-lg py-6 px-8 flex items-center justify-center min-w-[180px] h-[100px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] group">
              <img 
                src="https://storage.googleapis.com/forge-sites/e55eb4a3a899e53afdee560d665c69d58acc82f221169f229193fccfa69f3991.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=36a182e199cf4829dac67a18f75d8d2f6ef27749e41916801dcd370e4fc9502dd3f7205a935f6cc381fe123ad30c41d06ee0f7054e1d35336cc61a40aee4d97d3f0a3caea585976db113bbdb4235d4cd653fa1de67604c51a3b335102835b3f861e9b7aa942117a3b55f2c3111b1056ba7edc88441db212e9278a331b6e066ff685df17ad1b59b44d44c960709b4feccfb4c22a4ef27b2b35a7c8776b47d7b16a6dd38d5f93be1ea208430700e722a7b3d41272d8cd341838178f08f47dad1833d232585db434fe2dad2b44f3434f7dc8c5524932509d351dec69fb10926066cd7483bef2fdbdd595f335c95b8e98b3cb7acd618bc7bd65fd49161053075ee42" 
                alt="Sotheby's auction house logo, a global leader in art and luxury auctions."
                className="h-10 max-w-[120px] grayscale opacity-40 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
              />
            </div>
            <div className="bg-[rgba(255,255,255,0.4)] border border-[rgba(0,0,0,0.08)] rounded-lg py-6 px-8 flex items-center justify-center min-w-[180px] h-[100px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] group">
              <img 
                src="https://storage.googleapis.com/forge-sites/fd006069da79d86ee0d4472130010690d9f8791ee718b27c072ef83e01125ae0.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=4a54707539a4cd1ad5f6257ab04a2971ae2dfbaefd99c6d63c2db3c868d2ecc32cf0f568fbdc534433b3be4c6089dd353182038403f4f17baf7a9f3b181213e1632f00be7ff37fbb657dabf2a1ecba0c33fc77ccc99cdca2d5dd08a9a5e791db7b2c02e948b9059a5994aa8ee258ac6dfa62a67f7d2bf9d92e40bdf33db66fc868991a6a23d63c7d1e0020fb7cfff49cf3bf95d48922f30ca27201209e7f0c26bcc49723e2eb156d67e664f16641dc52983266fe82d332dd364a1d92989252e1f11703195c6075436cb414d487df2559637be9dfef9282a1050cddfabae0e451c7c36ca99c19de4aeafd47011f3a209b50baa4409445380f28aa0fc56eb2767a" 
                alt="Lloyd's of London logo, a leading insurance market."
                className="h-10 max-w-[120px] grayscale opacity-40 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
              />
            </div>
            <div className="bg-[rgba(255,255,255,0.4)] border border-[rgba(0,0,0,0.08)] rounded-lg py-6 px-8 flex items-center justify-center min-w-[180px] h-[100px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] group">
              <img 
                src="https://storage.googleapis.com/forge-sites/8e1124650f2b5fa0f50d18fcdb9bece48ef6a2b1ddec2121fcd2b3a28a5bc420.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=5081f53375664870bcdba60f33d5551c158122667d51fccdd00f96f59296970e533c1b292a23504d7dba3e5b241a3403c38927a3e938c7a82d589d9c3e995544d0fd43d5b0fe427f5a031c79f54d759b286ba5d1e995cf0174b34ea5884f217573816cb5c20bd09cc5b458c013bc199fc170f67ceb2c0f2059c2e52d4dc3ee2d9711cbadf5630f7877949a1ac85c1ea24699eb9ed60a1e657aef2afac5a3b3be411820e5e43ec633fcd12c583d3c4ad93f6114d44c4e0935b3abcf63d60b7b94f3721bbe4930f368cca545a0c2743cfd2b23945f3dc03316ece01a1c5850029cbace4ccf5174cab9e0659ffd41d527f2e46c2b773309c840d7a714d092bf5dca" 
                alt="AWS logo, representing cloud computing services."
                className="h-10 max-w-[120px] grayscale opacity-40 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
              />
            </div>
            <div className="bg-[rgba(255,255,255,0.4)] border border-[rgba(0,0,0,0.08)] rounded-lg py-6 px-8 flex items-center justify-center min-w-[180px] h-[100px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] group">
              <img 
                src="https://storage.googleapis.com/forge-sites/44cd27c1c8717e601cf9d7b4fddacf51f96b3340148ae0213cc1d10491dedb76.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=44bd54fb8f60f4c2f127c670fa0fd01395cface60b6faded99c0d7353ed28ab7c6aa8e92adbd34fb792f6af6c6dffd7da2ce0846d67ae889fbf43b0011d72ac8461642c2394db1a1b48fe778b7c3738dfa5dd6080eeab0ec8c5d1d641423281991d83ebe47f4fac9814d86cd9ca77d31d9c522ec1fe1e9e4223b0d3aac13c5b0339b54b58c23a1d8ac1d5fc572dc7d200fff38bebb262e98bff9aa0c2a421a67e683bce89b576efb5bf2ad01e49f65fcccba64c94d9cddbb206b14d11c532cc7920d875cf6375e8d539ab2d45604e9c8fa08e6b0fd6671cc8ac96bac407eafb0cb8534f8c5ae50a5bea1a1fb78992f0057111057e627b841c804dcbf66723411" 
                alt="Chainlink logo, for blockchain oracles."
                className="h-10 max-w-[120px] grayscale opacity-40 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
              />
            </div>
            <div className="bg-[rgba(255,255,255,0.4)] border border-[rgba(0,0,0,0.08)] rounded-lg py-6 px-8 flex items-center justify-center min-w-[180px] h-[100px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] group">
              <img 
                src="https://storage.googleapis.com/forge-sites/49b16c692dc1d10487b3a79405759baac5575b7b8a683b548f1a770acc194a17.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=3efe94c5d7aafa9ee33be1d1075d82aeb60339c130873ef75a075cb1aa404f4a17746c638dda040e4cc86d819b6f7beaa136a4a1795fe6d82840d2026aecac27763bbf0535614e2a89b1fea4ee53069ccf1e6e726bdbfec8d25926f1ca7c651207465124a7fc628dc0b597559dea0690ab32a2c813b817ab1294cfa863ad6f99c5f8eb76ea9d474ffb724e3c74590f1379bbce8ff8a6a3b503ce56a5fcec2b07760dfed7d725c781a5d831e1a6ac7d3ca3c0d2b62517007d40591cce635aed902df2710d90d20a3040e5b6314a9a8fdeb00836061a8b8e172d5bb828dce3c2d1304915e1e710f1edca7e70624e2947cd2c2254701a84e743583883c0b2c03661" 
                alt="Swiss Watch Federation logo, certifying Swiss made watches."
                className="h-10 max-w-[120px] grayscale opacity-40 transition-all duration-300 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </section>

    </>
   
  )
}

export default Hero