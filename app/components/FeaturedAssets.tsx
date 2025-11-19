import React from 'react'

const FeaturedAssets = () => {
  return (
    <section className="bg-[#faf8f3] text-[#0a0a0a] pt-40 pb-40" id="marketplace">
    <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 ">
      <p className="text-[#8b6e4e] mb-6 text-xs font-semibold uppercase tracking-widest text-center" >
        Live Marketplace
      </p>
      <h2 className="font-ppagrandir text-center mb-6 text-[#0a0a0a] text-5xl lg:text-6xl font-light" >
        Authenticated Luxury, Ready to Own
      </h2>

      <div className="flex justify-between items-center mx-auto max-w-[1280px] px-12 mb-16 flex-wrap gap-4">
        <p className="text-base leading-relaxed text-[#666666] flex-1 min-w-[300px]">
          Browse verified watches, art, and collectibles—each with immutable blockchain
          provenance.
        </p>
        <div className="flex flex-wrap gap-2">
          <button className="py-2.5 px-5 border border-[#8b6e4e] rounded-[20px] text-sm font-medium cursor-pointer text-[#faf8f3] bg-[#8b6e4e] hover:border-[#8b6e4e] hover:bg-[rgba(139,110,78,0.05)] transition-all duration-300">
            All
          </button>
          <button className="py-2.5 px-5 border border-[#cccccc] rounded-[20px] text-sm font-medium cursor-pointer text-[#0a0a0a] bg-transparent hover:border-[#8b6e4e] hover:bg-[rgba(139,110,78,0.05)] transition-all duration-300">
            Watches (234)
          </button>
          <button className="py-2.5 px-5 border border-[#cccccc] rounded-[20px] text-sm font-medium cursor-pointer text-[#0a0a0a] bg-transparent hover:border-[#8b6e4e] hover:bg-[rgba(139,110,78,0.05)] transition-all duration-300">
            Art (89)
          </button>
          <button className="py-2.5 px-5 border border-[#cccccc] rounded-[20px] text-sm font-medium cursor-pointer text-[#0a0a0a] bg-transparent hover:border-[#8b6e4e] hover:bg-[rgba(139,110,78,0.05)] transition-all duration-300">
            Jewelry (45)
          </button>
          <button className="py-2.5 px-5 border border-[#cccccc] rounded-[20px] text-sm font-medium cursor-pointer text-[#0a0a0a] bg-transparent hover:border-[#8b6e4e] hover:bg-[rgba(139,110,78,0.05)] transition-all duration-300">
            Collectibles (156)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-[1440px] mx-auto mt-16 px-12">
        <div className="bg-white border border-[#e8e5e0] rounded-lg overflow-hidden flex flex-col text-[#0a0a0a] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] hover:border-[#8b6e4e] transition-all duration-300 group">
          <div className="relative aspect-square bg-[#f5f5f5] overflow-hidden">
            <img 
              src="https://storage.googleapis.com/forge-sites/afa4834b0c7a7420eca9177c188cb2cc58feb32995e63e356f65ab4636892a84.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=9bbc211713fc0b4ce9fdb43e61064ca2bb6014327a8b8590e5359d33d493a2d4d1e6e6caa8d0743a41d92ab2e8d0a2c5dfaa94f755e9494485e9de68e13f2a2d8792d231423e7c09ca7503924183370954f9dc60e0f84e0648c3d625e13c4ba8e6814e28e25b5f0434445b7457eefbc442f07019cd6747497a2c5d36ae18b5ee34a2278c4076a6f30f71e8924ce12bc684adb23f978948bbfff6e3b42dc5007405bc2f20333ef7825167ab6fde8e2686b75f2a4e0101f588d6b0ef31f4a88d55e3081531f065b8de5b92f3cc9d6c17d9d9884abc9f71ea930673f3f409791b12836c4faeece987e521060ccea9d9681dba52bea526d9410ebc0cfc2cf6a26aed" 
              alt="A classic Rolex Submariner 116610LN watch with a black dial and ceramic bezel, on a black background."
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute top-3 left-3 w-[calc(100%-24px)] flex justify-between">
              <span className="inline-flex items-center gap-1 bg-[#1a5f4f] text-white py-1 px-2 rounded-full text-[10px] font-bold uppercase">
                <i className="fas fa-check"></i> Verified
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] p-3 rounded-[40px] flex gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300">
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Quick View
              </button>
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Wishlist
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col grow">
            <p className="text-[#999999] mb-2 text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">
              Watches
            </p>
            <h5 className="text-[#0a0a0a] mb-1 text-xl font-medium whitespace-nowrap font-ppagrandir overflow-hidden text-ellipsis" >
              Rolex Submariner 116610LN
            </h5>
            <p className="text-sm leading-relaxed text-[#666666] mb-4">
              Rolex
            </p>
            <div className="flex justify-between items-center text-xs text-[#999999] mb-4">
              <span>2021 | Mint</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a5f4f]"></span> Verified
              </span>
            </div>
            <div className="h-px bg-[#f0f0f0] my-4"></div>
            <div className="flex justify-between items-end mt-auto">
              <div>
                <p className="text-[#999999] mb-1 text-xs font-medium">Market Value</p>
                <p className="text-2xl font-bold text-[#0a0a0a]">$15,500</p>
              </div>
            </div>
          </div>
          <div className="px-6 pb-6 mt-4">
            <a 
              href="#" 
              className="h-11 px-4 rounded-sm text-[13px] font-pp-agrandi font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline w-full bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300"
              
            >
              View Asset
            </a>
          </div>
        </div>

        <div className="bg-white border border-[#e8e5e0] rounded-lg overflow-hidden flex flex-col text-[#0a0a0a] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] hover:border-[#8b6e4e] transition-all duration-300 group">
          <div className="relative aspect-square bg-[#f5f5f5] overflow-hidden">
            <img src="https://storage.googleapis.com/forge-sites/d3fe31598bccf113d8b1655634f508143102f847b132fe21249c0bdc690cc6a8.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=3b96effd76dc21be0330e7d49d3616e2790b52e256735a54047605fdf3585757e92bf107b9543a5fc78be5340c4b0a0e58fd98800b8bd0358583957e76f553cf0160d587aaaba11f80c8a3288b5f75e834367254b4d3518338552cc37179a5dd58c929fd511aab173d21496dfd027c08b1cfe29a9cfccd6fe7746a72131dd78ff64acad9f7fa67028ab4f1ba46d2c6087f5985d38ed06b33f5f332e2cae0f040c85aaa84edcfeb87c214e348687553ad6b04c870f596fcdb6f1eec7d65d47060f7efe7dd4443bd70e70b3c544e2b9f78a1498f0dc3133badcb862b6b947d708d6c17efc9c0bce88877ae54820a1831217797655222031622abf28365a7a01b1c" alt="Banksy's iconic 'Girl with Balloon' stencil art, an edition print showing a girl reaching for a heart-shaped balloon."/>
            <div className="absolute top-3 left-3 w-[calc(100%-24px)] flex justify-between">
              <span className="inline-flex items-center gap-1 bg-[#1a5f4f] text-white py-1 px-2 rounded-full text-[10px] font-bold uppercase">
                <i className="fas fa-check"></i> Verified
              </span>
              <span className="bg-[rgba(30,58,95,0.9)] backdrop-blur-[10px] text-white rounded py-1 px-2 font-medium text-[10px]">
                Fractionalized
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] p-3 rounded-[40px] flex gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300">
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Quick View
              </button>
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Wishlist
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col grow">
            <p className="text-[#999999] mb-2 text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">Art</p>
            <h5 className="text-[#0a0a0a] mb-1 text-xl font-medium whitespace-nowrap font-ppagrandir overflow-hidden text-ellipsis" >Banksy "Girl with Balloon" (Edition)</h5>
            <p className="text-sm leading-relaxed text-[#666666] mb-4">Banksy</p>
            <div className="flex justify-between items-center text-xs text-[#999999] mb-4">
              <span>2004 | Excellent</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a5f4f]"></span> Verified
              </span>
            </div>
            <div className="h-px bg-[#f0f0f0] my-4"></div>
            <div className="flex justify-between items-end mt-auto">
              <div>
                <p className="text-[#999999] mb-1 text-xs font-medium">Market Value</p>
                <p className="text-2xl font-bold text-[#0a0a0a]">$180,000</p>
              </div>
              <p className="text-xs text-[#8b6e4e] text-right">1,000 shares at $180</p>
            </div>
          </div>
          <div className="px-6 pb-6 mt-4">
            <a 
              href="#" 
              className="h-11 px-4 rounded-sm text-[13px] font-pp-agrandi font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline w-full bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300"
              
            >Buy Shares</a>
          </div>
        </div>

        <div className="bg-white border border-[#e8e5e0] rounded-lg overflow-hidden flex flex-col text-[#0a0a0a] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] hover:border-[#8b6e4e] transition-all duration-300 group">
          <div className="relative aspect-square bg-[#f5f5f5] overflow-hidden">
            <img src="https://storage.googleapis.com/forge-sites/c9fd0aeb55a4022d2323e205c56ec28f4aa0dde7a286dd0156fc743d1848f479.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=9232f95391b61e24a7245a594666fef23246cecc350e95d3b358139f529826dc763e6a0a6e861cb49794bedb3bd241f7b5d265d90f02ba310b4f9c90d8141d811e62babb99afcb12143a13040eeb402e0f6d751b59e7dc4014dddb0cb0caaf80b6ba8bd29d05b2f740fe5fdadfb27ff7de5bd42a3cfd4db59155b8fbb00448fcc3ee6e49b028c54a7d24b054432fa1df42524a7088c7e60ae0065a8510a7e16c9fd746940ba886b851991a7678048691799949d5718c252f3dfd29b75d5375f0c3209548e95e4d2bd8d3a80511f6d75903abd88c5dcd94e7a805cc360e7b8271ec1993f4ee280274ce887b1caa885f42d206e15dc189ba84346f6f346b03dee9" alt="A rare Patek Philippe Nautilus 5711/1A luxury watch with a blue dial, presented on a minimalist display."/>
            <div className="absolute top-3 left-3 w-[calc(100%-24px)] flex justify-between">
              <span className="inline-flex items-center gap-1 bg-[#1a5f4f] text-white py-1 px-2 rounded-full text-[10px] font-bold uppercase">
                <i className="fas fa-check"></i> Verified
              </span>
              <span className="bg-[rgba(30,58,95,0.9)] backdrop-blur-[10px] text-white rounded py-1 px-2 font-medium text-[10px]">
                Fractionalized
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] p-3 rounded-[40px] flex gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300">
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Quick View
              </button>
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Wishlist
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col grow">
            <p className="text-[#999999] mb-2 text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">Watches</p>
            <h5 className="text-[#0a0a0a] mb-1 text-xl font-medium whitespace-nowrap font-ppagrandir overflow-hidden text-ellipsis" >Patek Philippe Nautilus 5711/1A</h5>
            <p className="text-sm leading-relaxed text-[#666666] mb-4">Patek Philippe</p>
            <div className="flex justify-between items-center text-xs text-[#999999] mb-4">
              <span>2019 | Mint</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a5f4f]"></span> Verified
              </span>
            </div>
            <div className="h-px bg-[#f0f0f0] my-4"></div>
            <div className="flex justify-between items-end mt-auto">
              <div>
                <p className="text-[#999999] mb-1 text-xs font-medium">Market Value</p>
                <p className="text-2xl font-bold text-[#0a0a0a]">$140,000</p>
              </div>
              <p className="text-xs text-[#8b6e4e] text-right">1,000 shares at $140</p>
            </div>
          </div>
          <div className="px-6 pb-6 mt-4">
            <a 
              href="#" 
              className="h-11 px-4 rounded-sm text-[13px] font-pp-agrandi font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline w-full bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300"
              
            >Buy Shares</a>
          </div>
        </div>

        <div className="bg-white border border-[#e8e5e0] rounded-lg overflow-hidden flex flex-col text-[#0a0a0a] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] hover:border-[#8b6e4e] transition-all duration-300 group">
          <div className="relative aspect-square bg-[#f5f5f5] overflow-hidden">
            <img src="https://storage.googleapis.com/forge-sites/81d94c2230e3524e21d6857c5f0ab8cfe273d5cc67fdfe0c19261a04685902ac.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=402e2cf9d72a5b7c0e7d0080c687f41105772594bc1618810caf73797cec2bea2220fa89bb400c3d68e345d55f59fcc69efc3d38326d980003433da431d830ac49ebbdd1e0920dbfd96889e1d0b818fc141a3616323620989c046674ab3c839f65569a1633a72c7e740873825af9d0436028434cb5913ada3934e478d0e26f763d2bb40463e19d6bb1bcff71ed2ad96430d627fd6079c14d6df44d5d281e8b28e0bcb225cf3c68ab6c8e6b36ecede34559489fde2a78219892130b86e17912028326e436415c55016f1b6b0ccba7b7af7a84356c21c826aad66cbcbd790b2c79ab4a0f4f6e7e2ef6c90f7c42bad2f91ff8d3849818d1f11629b04ea24455e5a0" alt="A pristine Hermès Birkin 25 handbag made of exotic crocodile leather, displayed in a sophisticated setting."/>
            <div className="absolute top-3 left-3 w-[calc(100%-24px)] flex justify-between">
              <span className="inline-flex items-center gap-1 bg-[#1a5f4f] text-white py-1 px-2 rounded-full text-[10px] font-bold uppercase">
                <i className="fas fa-check"></i> Verified
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] p-3 rounded-[40px] flex gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300">
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Quick View
              </button>
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Wishlist
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col grow">
            <p className="text-[#999999] mb-2 text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">Collectibles</p>
            <h5 className="text-[#0a0a0a] mb-1 text-xl font-medium whitespace-nowrap font-ppagrandir overflow-hidden text-ellipsis" >Hermès Birkin 25 Crocodile</h5>
            <p className="text-sm leading-relaxed text-[#666666] mb-4">Hermès</p>
            <div className="flex justify-between items-center text-xs text-[#999999] mb-4">
              <span>2022 | New</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a5f4f]"></span> Verified
              </span>
            </div>
            <div className="h-px bg-[#f0f0f0] my-4"></div>
            <div className="flex justify-between items-end mt-auto">
              <div>
                <p className="text-[#999999] mb-1 text-xs font-medium">Market Value</p>
                <p className="text-2xl font-bold text-[#0a0a0a]">$55,000</p>
              </div>
            </div>
          </div>
          <div className="px-6 pb-6 mt-4">
            <a 
              href="#" 
              className="h-11 px-4 rounded-sm text-[13px]   font-ppagrandir font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline w-full bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300"
              
            >View Asset</a>
          </div>
        </div>

        <div className="bg-white border border-[#e8e5e0] rounded-lg overflow-hidden flex flex-col text-[#0a0a0a] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] hover:border-[#8b6e4e] transition-all duration-300 group">
          <div className="relative aspect-square bg-[#f5f5f5] overflow-hidden">
            <img src="https://storage.googleapis.com/forge-sites/d332426adbad4df5259d6301298e26a84a87b50828ba9d10818604103b1aff89.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=48e9cdda76ff4e70b07657dee9b79737fa2fcbc8e37fe04a45c69d137badd555b739301f36fca3e82ab315698aad7d6c02e8f85a844f99d29f9699fba6d568739fdccc3cc680d572bab53879f890ef5502f7d5c728d8a3c9471df24118aa2fe9ac00fb99d92b57f96c00eb5179266308e692008a30bc7eaa9f9d31f36a375f3f164c79fcd90217281d028662729cb125c5eed8530626fde7c5f475d793093a0fc6eb6d880880c0e08cf4e382aed678dbe21f95790101cb122e8b80acc4f5c9991e315adbefa89a8cfb1d041ca8028506f1ae0b4d170338fbdab4901034568e2d1dd2f63e71b0fc7690e158e0948e68ced2f14d25f52a6f424bd111e0d5778db6" alt="A high-end Richard Mille RM 011 watch, showcasing its complex skeletonized dial and innovative design, against a dark backdrop."/>
            <div className="absolute top-3 left-3 w-[calc(100%-24px)] flex justify-between">
              <span className="inline-flex items-center gap-1 bg-[#1a5f4f] text-white py-1 px-2 rounded-full text-[10px] font-bold uppercase">
                <i className="fas fa-check"></i> Verified
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] p-3 rounded-[40px] flex gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300">
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Quick View
              </button>
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Wishlist
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col grow">
            <p className="text-[#999999] mb-2 text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">Watches</p>
            <h5 className="text-[#0a0a0a] mb-1 text-xl font-medium whitespace-nowrap font-ppagrandir overflow-hidden text-ellipsis" >Richard Mille RM 011</h5>
            <p className="text-sm leading-relaxed text-[#666666] mb-4">Richard Mille</p>
            <div className="flex justify-between items-center text-xs text-[#999999] mb-4">
              <span>2020 | Mint</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a5f4f]"></span> Verified
              </span>
            </div>
            <div className="h-px bg-[#f0f0f0] my-4"></div>
            <div className="flex justify-between items-end mt-auto">
              <div>
                <p className="text-[#999999] mb-1 text-xs font-medium">Market Value</p>
                <p className="text-2xl font-bold text-[#0a0a0a]">$280,000</p>
              </div>
            </div>
          </div>
          <div className="px-6 pb-6 mt-4">
            <a 
              href="#" 
              className="h-11 px-4 rounded-sm text-[13px] font-pp-agrandi font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline w-full bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300"
              
            >View Asset</a>
          </div>
        </div>

        <div className="bg-white border border-[#e8e5e0] rounded-lg overflow-hidden flex flex-col text-[#0a0a0a] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] hover:border-[#8b6e4e] transition-all duration-300 group">
          <div className="relative aspect-square bg-[#f5f5f5] overflow-hidden">
            <img src="https://storage.googleapis.com/forge-sites/5d45ca97532e8fd774a355fbdecb6e495bd430d135f0898b2976d64f057f948a.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=9a1cc453eca5a9ce80865be251e28dd2211c45c97447217b1f9e554be6bb50d75388048ec66a6dc89f5c7005ff3e1eb9e45332f8e51b1eed7e9297ba07a531d8073f9f53a71a7beb102fb40187665f90a444fc96f456a86744e9322964ee84eabc2638ce6262ebfd4221ec6fcd40a4be81953e9b888c12ffe513a58760fa7c529d41f028a23c9f2212849d55515c7454bfe6e426d10fbeb9f135ca2ab4fc37b4241bd40142e96a4991a9eb5a1e1043da8b701d8c35f80f40969b4e23b3d7b96c9194ee1f0cc766a34b0b51d0320f16d1f9aa082b5c9cdc17b813d07b39d674a5dbec7d80076b9e34d5da81ffdd184621225f688d344ea772cc8f82e051b95bfb" alt="An untitled print by Jean-Michel Basquiat, featuring his signature crown motif and vibrant, raw artistic style."/>
            <div className="absolute top-3 left-3 w-[calc(100%-24px)] flex justify-between">
              <span className="inline-flex items-center gap-1 bg-[#1a5f4f] text-white py-1 px-2 rounded-full text-[10px] font-bold uppercase">
                <i className="fas fa-check"></i> Verified
              </span>
              <span className="bg-[rgba(30,58,95,0.9)] backdrop-blur-[10px] text-white rounded py-1 px-2 font-medium text-[10px]">
                Fractionalized
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] p-3 rounded-[40px] flex gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300">
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Quick View
              </button>
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Wishlist
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col grow">
            <p className="text-[#999999] mb-2 text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">Art</p>
            <h5 className="text-[#0a0a0a] mb-1 text-xl font-medium whitespace-nowrap font-ppagrandir overflow-hidden text-ellipsis" >Basquiat Untitled Print</h5>
            <p className="text-sm leading-relaxed text-[#666666] mb-4">Jean-Michel Basquiat</p>
            <div className="flex justify-between items-center text-xs text-[#999999] mb-4">
              <span>1984 | Fine</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a5f4f]"></span> Verified
              </span>
            </div>
            <div className="h-px bg-[#f0f0f0] my-4"></div>
            <div className="flex justify-between items-end mt-auto">
              <div>
                <p className="text-[#999999] mb-1 text-xs font-medium">Market Value</p>
                <p className="text-2xl font-bold text-[#0a0a0a]">$95,000</p>
              </div>
              <p className="text-xs text-[#8b6e4e] text-right">1,000 shares at $95</p>
            </div>
          </div>
          <div className="px-6 pb-6 mt-4">
            <a 
              href="#" 
              className="h-11 px-4 rounded-sm text-[13px] font-pp-agrandi font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline w-full bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300"
              
            >Buy Shares</a>
          </div>
        </div>

        <div className="bg-white border border-[#e8e5e0] rounded-lg overflow-hidden flex flex-col text-[#0a0a0a] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] hover:border-[#8b6e4e] transition-all duration-300 group">
          <div className="relative aspect-square bg-[#f5f5f5] overflow-hidden">
            <img src="https://storage.googleapis.com/forge-sites/694e8692c7e2d43ca0287209f68ab27da2b8fb409d64858cad4338121adac889.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032649Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=5fd201e69f2b268cf30693bd1e1a79dabdddb6cde4ebfed1b00b910481d186762d48e06bacb3590c1675fb3606eefa18b5da4d94bb735bf7ab71299476d030822f6f77b01cd8bde70630a2a286aadc44f590af6b668e2d2eabafe39e773463215f4f16bedf0b63eb1be37e1a7031656d912ebe26baa760c43a5888f22d3de1585cf9b5eee900b18dc01955db0ed7cd8394d0a590ff4bdd2727234aaadbcf28cbb152d27a20535593a1b0b8fd44aae124e678188d4d4229b5c317dc5c77003b45c815b601a600a5c9c89a4a593f3414b7045f9d0db54f3b3559f45f55ef798051fa65a0aafeeb94aee39f3c287adca35bf47e02358678720ddb3c30844b13db97" alt="An Audemars Piguet Royal Oak watch, known for its distinctive octagonal bezel and integrated bracelet, against a minimalist background."/>
            <div className="absolute top-3 left-3 w-[calc(100%-24px)] flex justify-between">
              <span className="inline-flex items-center gap-1 bg-[#1a5f4f] text-white py-1 px-2 rounded-full text-[10px] font-bold uppercase">
                <i className="fas fa-check"></i> Verified
              </span>
              <span className="bg-[rgba(30,58,95,0.9)] backdrop-blur-[10px] text-white rounded py-1 px-2 font-medium text-[10px]">
                Fractionalized
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] p-3 rounded-[40px] flex gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300">
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Quick View
              </button>
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Wishlist
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col grow">
            <p className="text-[#999999] mb-2 text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">Watches</p>
            <h5 className="text-[#0a0a0a] mb-1 text-xl font-medium whitespace-nowrap font-ppagrandir overflow-hidden text-ellipsis" >Audemars Piguet Royal Oak</h5>
            <p className="text-sm leading-relaxed text-[#666666] mb-4">Audemars Piguet</p>
            <div className="flex justify-between items-center text-xs text-[#999999] mb-4">
              <span>2022 | Mint</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a5f4f]"></span> Verified
              </span>
            </div>
            <div className="h-px bg-[#f0f0f0] my-4"></div>
            <div className="flex justify-between items-end mt-auto">
              <div>
                <p className="text-[#999999] mb-1 text-xs font-medium">Market Value</p>
                <p className="text-2xl font-bold text-[#0a0a0a]">$85,000</p>
              </div>
              <p className="text-xs text-[#8b6e4e] text-right">1,000 shares at $85</p>
            </div>
          </div>
          <div className="px-6 pb-6 mt-4">
            <a 
              href="#" 
              className="h-11 px-4 rounded-sm text-[13px] font-pp-agrandi font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline w-full bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300"
              
            >Buy Shares</a>
          </div>
        </div>

        <div className="bg-white border border-[#e8e5e0] rounded-lg overflow-hidden flex flex-col text-[#0a0a0a] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] hover:border-[#8b6e4e] transition-all duration-300 group">
          <div className="relative aspect-square bg-[#f5f5f5] overflow-hidden">
            <img src="https://storage.googleapis.com/forge-sites/e1cfbc5d8ef148c192249ea5258b24a784d0bf2ec8bb545e0c9ad21ead612d86.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032649Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=0b332859328e85ab24440b35c00d190cb0aaac847ac206ed5e084e51c7dddf5777e6dcee3d1af9744afa3bb8439abf050118f5c08f29926f779a7bd478a9f53a7e8193bf007229356d6987e133e11574c1c7469293d11da3c7126c488dd7ee2c6ea2bfd652d420a1b04697f2a4be653ccce5ac2642767b985afb8a34663af2b168d1ec4408e0337e626956de34bd0ca3a6367f009d2830243da5c4822db6c7836ac8693706485458360b83c7b4f6dbda2ae7bd50c8560595bce763ea233356c9fdd7082ba8eb66aad311a7838c93ca1bed6f61b1a11280d146764a2179b531623c333a7e2e5b71cecb17d37659a5729615eedeaf74a7798eebb4c90171f9655e" alt="A Supreme x Louis Vuitton trunk, a collaboration piece combining luxury and streetwear, in a showroom setting."/>
            <div className="absolute top-3 left-3 w-[calc(100%-24px)] flex justify-between">
              <span className="inline-flex items-center gap-1 bg-[#1a5f4f] text-white py-1 px-2 rounded-full text-[10px] font-bold uppercase">
                <i className="fas fa-check"></i> Verified
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] p-3 rounded-[40px] flex gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300">
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Quick View
              </button>
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Wishlist
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col grow">
            <p className="text-[#999999] mb-2 text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">Collectibles</p>
            <h5 className="text-[#0a0a0a] mb-1 text-xl font-medium whitespace-nowrap font-ppagrandir overflow-hidden text-ellipsis" >Supreme x Louis Vuitton Trunk</h5>
            <p className="text-sm leading-relaxed text-[#666666] mb-4">Supreme & Louis Vuitton</p>
            <div className="flex justify-between items-center text-xs text-[#999999] mb-4">
              <span>2017 | Pristine</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a5f4f]"></span> Verified
              </span>
            </div>
            <div className="h-px bg-[#f0f0f0] my-4"></div>
            <div className="flex justify-between items-end mt-auto">
              <div>
                <p className="text-[#999999] mb-1 text-xs font-medium">Market Value</p>
                <p className="text-2xl font-bold text-[#0a0a0a]">$60,000</p>
              </div>
            </div>
          </div>
          <div className="px-6 pb-6 mt-4">
            <a 
              href="#" 
              className="h-11 px-4 rounded-sm text-[13px] font-pp-agrandi font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline w-full bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300"
              
            >View Asset</a>
          </div>
        </div>

        <div className="bg-white border border-[#e8e5e0] rounded-lg overflow-hidden flex flex-col text-[#0a0a0a] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] hover:border-[#8b6e4e] transition-all duration-300 group">
          <div className="relative aspect-square bg-[#f5f5f5] overflow-hidden">
            <img src="https://storage.googleapis.com/forge-sites/297136db598f3132027f475e8bddde655b4ed04b3398b25df38646586ec44d72.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032649Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=864ad641034f49405599e896dfdf977b7c90962b1d9238166207a370400025ce550cb1f8c1338e036aee9546f91da2bc4d384dac3e3a472fe05ed26ddb1ec21e9a26c3ac1e5abeedb119f1c9bb8c0dfaff4a3c3d02dfb102baaeae81d0d611c57007cd1ad031dacbf6839180dc49edb7b5073574218622f2e3cd186aa9cca8539f576a3f844cb40e57cabe6ac4836acb8fe822093ec383a866c5f7d1d4d93da795a28954b6b9d9487e32eadfd97b5f59b636f03a1e4c1a3585ec018158cda2cd8a0d5b0e6190328b7323d19eb8fc026e5615d8e292b9a25fe13a192d28be7409de47f44b565a6ba10cab97dc9aac647f17176dd171cf412fb7fd8af8bcd40e3f" alt="A vibrant lithograph print by Pablo Picasso, showcasing his distinctive Cubist style and bold colors."/>
            <div className="absolute top-3 left-3 w-[calc(100%-24px)] flex justify-between">
              <span className="inline-flex items-center gap-1 bg-[#1a5f4f] text-white py-1 px-2 rounded-full text-[10px] font-bold uppercase">
                <i className="fas fa-check"></i> Verified
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] p-3 rounded-[40px] flex gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300">
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Quick View
              </button>
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Wishlist
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col grow">
            <p className="text-[#999999] mb-2 text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">Art</p>
            <h5 className="text-[#0a0a0a] mb-1 text-xl font-medium whitespace-nowrap font-ppagrandir overflow-hidden text-ellipsis" >Picasso Lithograph</h5>
            <p className="text-sm leading-relaxed text-[#666666] mb-4">Pablo Picasso</p>
            <div className="flex justify-between items-center text-xs text-[#999999] mb-4">
              <span>1960 | Fine</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a5f4f]"></span> Verified
              </span>
            </div>
            <div className="h-px bg-[#f0f0f0] my-4"></div>
            <div className="flex justify-between items-end mt-auto">
              <div>
                <p className="text-[#999999] mb-1 text-xs font-medium">Market Value</p>
                <p className="text-2xl font-bold text-[#0a0a0a]">$22,000</p>
              </div>
            </div>
          </div>
          <div className="px-6 pb-6 mt-4">
            <a 
              href="#" 
              className="h-11 px-4 rounded-sm text-[13px] font-pp-agrandi font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline w-full bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300"
              
            >View Asset</a>
          </div>
        </div>

        <div className="bg-white border border-[#e8e5e0] rounded-lg overflow-hidden flex flex-col text-[#0a0a0a] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] hover:border-[#8b6e4e] transition-all duration-300 group">
          <div className="relative aspect-square bg-[#f5f5f5] overflow-hidden">
            <img src="https://storage.googleapis.com/forge-sites/0a7ec275ad877cc0eb6b19d0f5929955259db9548161a30496ca5de28b63e9b4.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032649Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=1485b0e7452876c5ba8f1604cd2c08a29d61d005ba81785cbe758591216030a048c71b9885a9281c32f1c5d5379a8bc4130f34827e8135b04aae27b1944e086f0e2057d38cf5d548fb059d4daf3e2c75d721133f12e0aa124177814d1d34b2d66c9ee9a9c8fafa48de49de2e28d5f4b59593eff5731c3bde63a9df728e373207da7dbe617beb8c9fc4d8c54bd858e9dca98c5cedc8af0cff434b9b537916b450a07a27567fac086c24005b02060b9bd6c0c3f76b42970eb672b310996b972a43dc54208957a6a29c878ca902b8a3002c6d808e8ddc69ea8c01dff643779bc3176f3f249547495d380ac020bd0b18de1d9c279ddeee5a7ca2eb71c7f0af459cd5" alt="The iconic Omega Speedmaster Moonwatch, a chronograph with a black dial and tachymeter bezel, historically worn on the moon."/>
            <div className="absolute top-3 left-3 w-[calc(100%-24px)] flex justify-between">
              <span className="inline-flex items-center gap-1 bg-[#1a5f4f] text-white py-1 px-2 rounded-full text-[10px] font-bold uppercase">
                <i className="fas fa-check"></i> Verified
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] p-3 rounded-[40px] flex gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300">
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Quick View
              </button>
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Wishlist
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col grow">
            <p className="text-[#999999] mb-2 text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">Watches</p>
            <h5 className="text-[#0a0a0a] mb-1 text-xl font-medium whitespace-nowrap font-ppagrandir overflow-hidden text-ellipsis" >Omega Speedmaster Moonwatch</h5>
            <p className="text-sm leading-relaxed text-[#666666] mb-4">Omega</p>
            <div className="flex justify-between items-center text-xs text-[#999999] mb-4">
              <span>2023 | New</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a5f4f]"></span> Verified
              </span>
            </div>
            <div className="h-px bg-[#f0f0f0] my-4"></div>
            <div className="flex justify-between items-end mt-auto">
              <div>
                <p className="text-[#999999] mb-1 text-xs font-medium">Market Value</p>
                <p className="text-2xl font-bold text-[#0a0a0a]">$7,800</p>
              </div>
            </div>
          </div>
          <div className="px-6 pb-6 mt-4">
            <a 
              href="#" 
              className="h-11 px-4 rounded-sm text-[13px] font-pp-agrandi font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline w-full bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300"
              
            >View Asset</a>
          </div>
        </div>

        <div className="bg-white border border-[#e8e5e0] rounded-lg overflow-hidden flex flex-col text-[#0a0a0a] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] hover:border-[#8b6e4e] transition-all duration-300 group">
          <div className="relative aspect-square bg-[#f5f5f5] overflow-hidden">
            <img src="https://storage.googleapis.com/forge-sites/03a896a2d4bd27e61b3afeb83d1c771f13669037c21f6764c7e17a331ad9c772.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032649Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=58f7f95a488ea07169c0468f1c5f9ec442845f36aaaf42a0c5d3c36ccd28d1c5abfa75dc6c93b2e35c40ecc064ed5b3e4f1a339c83a09afdc3a565477ad82d05fd8263f126b9568290f79584d98e5e6376c6e3e233923ed2f058f1ef4af09f242cc45e2fc2ac91ac72733463a27fb772bae215c1bbb832991f9e987dc4b25762b546f2fcde898a82eccd2b2220f8ee221672b4aba61d0622b1178893e703e30a489d4e4dd11f1c9fdf41f98696fc7b6b86bd7f373c4bb5b5d1944a9af699aee51268bca67df5b4a875c48ad8f6e36ccced460574e37b0c300900b66d53c40b302dd73fbb59985df1414a42139554e2b9421be141c881e57c871080482df7c2c0" alt="A delicate Van Cleef & Arpels Alhambra necklace featuring multiple iconic clover motifs in mother-of-pearl and gold."/>
            <div className="absolute top-3 left-3 w-[calc(100%-24px)] flex justify-between">
              <span className="inline-flex items-center gap-1 bg-[#1a5f4f] text-white py-1 px-2 rounded-full text-[10px] font-bold uppercase">
                <i className="fas fa-check"></i> Verified
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] p-3 rounded-[40px] flex gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300">
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Quick View
              </button>
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Wishlist
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col grow">
            <p className="text-[#999999] mb-2 text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">Jewelry</p>
            <h5 className="text-[#0a0a0a] mb-1 text-xl font-medium whitespace-nowrap font-ppagrandir overflow-hidden text-ellipsis" >Van Cleef & Arpels Alhambra</h5>
            <p className="text-sm leading-relaxed text-[#666666] mb-4">Van Cleef & Arpels</p>
            <div className="flex justify-between items-center text-xs text-[#999999] mb-4">
              <span>2020 | Excellent</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a5f4f]"></span> Verified
              </span>
            </div>
            <div className="h-px bg-[#f0f0f0] my-4"></div>
            <div className="flex justify-between items-end mt-auto">
              <div>
                <p className="text-[#999999] mb-1 text-xs font-medium">Market Value</p>
                <p className="text-2xl font-bold text-[#0a0a0a]">$12,000</p>
              </div>
            </div>
          </div>
          <div className="px-6 pb-6 mt-4">
            <a 
              href="#" 
              className="h-11 px-4 rounded-sm text-[13px] font-pp-agrandi font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline w-full bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300"
              
            >View Asset</a>
          </div>
        </div>

        <div className="bg-white border border-[#e8e5e0] rounded-lg overflow-hidden flex flex-col text-[#0a0a0a] hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.15)] hover:border-[#8b6e4e] transition-all duration-300 group">
          <div className="relative aspect-square bg-[#f5f5f5] overflow-hidden">
            <img src="https://storage.googleapis.com/forge-sites/9fc75014c66142af231ff1b0b56dab2c698cc2b0dad2bd9dd29b68b372769f18.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032649Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=2b100147688ea9b288e47b6ef05b719251e49254df4bcffec9da79331de93bb10146eb9ba5ae8bbfc34f61da522984cc1af926d3dcd362ec37b43c14d2a6708921be53a945513098304058a92555bdb8252b3b8bac0a9e5eb4ee738ddd0fe4b8d291f63a4801dec0848b779e26d14d93140ef1cea76f378f76c3bfd27c77a1f673d18ea8cdae433a5b524ca3fa178bbe1308304e1234797de44f3fdac0141e43bbc0406b23f7d41076cfee23724b54e5b300cd60e2674146dcb15a07ade834d206b8c6edb587e6b1fac9fc121568c32bf5e25dca7a8f4a52c370dfdb527f3a014fa28f27ff620f6040d5268a3d2227f031f75d97558ded4c4b3721af08938e98" alt="Andy Warhol's iconic 'Campbell's Soup Cans' artwork, a pop art depiction of a soup can label."/>
            <div className="absolute top-3 left-3 w-[calc(100%-24px)] flex justify-between">
              <span className="inline-flex items-center gap-1 bg-[#1a5f4f] text-white py-1 px-2 rounded-full text-[10px] font-bold uppercase">
                <i className="fas fa-check"></i> Verified
              </span>
              <span className="bg-[rgba(30,58,95,0.9)] backdrop-blur-[10px] text-white rounded py-1 px-2 font-medium text-[10px]">
                Fractionalized
              </span>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] p-3 rounded-[40px] flex gap-3 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300">
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Quick View
              </button>
              <button className="bg-[rgba(255,255,255,0.2)] text-white border-none py-2 px-4 rounded-[20px] text-[13px] cursor-pointer hover:bg-[#8b6e4e] transition-colors duration-300">
                Wishlist
              </button>
            </div>
          </div>
          <div className="p-6 flex flex-col grow">
            <p className="text-[#999999] mb-2 text-xs leading-[1.4] tracking-[0.02em] font-medium uppercase">Art</p>
            <h5 className="text-[#0a0a0a] mb-1 text-xl font-medium whitespace-nowrap font-ppagrandir overflow-hidden text-ellipsis" >Andy Warhol Campbell's Soup</h5>
            <p className="text-sm leading-relaxed text-[#666666] mb-4">Andy Warhol</p>
            <div className="flex justify-between items-center text-xs text-[#999999] mb-4">
              <span>1968 | Good</span>
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1a5f4f]"></span> Verified
              </span>
            </div>
            <div className="h-px bg-[#f0f0f0] my-4"></div>
            <div className="flex justify-between items-end mt-auto">
              <div>
                <p className="text-[#999999] mb-1 text-xs font-medium">Market Value</p>
                <p className="text-2xl font-bold text-[#0a0a0a]">$35,000</p>
              </div>
              <p className="text-xs text-[#8b6e4e] text-right">1,000 shares at $35</p>
            </div>
          </div>
          <div className="px-6 pb-6 mt-4">
            <a 
              href="#" 
              className="h-11 px-4 rounded-sm text-[13px] font-pp-agrandi font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline w-full bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300"
              
            >Buy Shares</a>
          </div>
        </div>
      </div>
      <div className="text-center mt-16">
        <button className="h-14 px-12 rounded-sm text-sm font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline bg-transparent border border-[#e8e5e0] text-[#0a0a0a] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:text-[#faf8f3] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] active:scale-[0.98] active:bg-[#0a0a0a] transition-all duration-300 gap-3" >
          Load More Assets <i className="fas fa-arrow-down ml-2"></i>
        </button>
      </div>
    </div>
  </section>
  )
}

export default FeaturedAssets