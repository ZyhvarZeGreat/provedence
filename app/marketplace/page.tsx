import React from 'react'

const page = () => {
  return (
    <div>
          
   
  
      {/* Hero Section */}
      <section className="mt-20 h-[400px] bg-gradient-to-b from-[#0A0A0A] to-[#1A1A1A] relative overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 opacity-[0.03]" style={{backgroundImage: 'repeating-linear-gradient(0deg, #8B6E4E 0px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #8B6E4E 0px, transparent 1px, transparent 40px)'}}></div>
          <div className="max-w-[1440px] px-20 relative z-10">
              <div className="text-xs font-medium uppercase text-[#666666] mb-6">
                  <a href="#" className="text-[#666666] no-underline transition-colors duration-300 hover:text-[#8B6E4E]">Home</a> / Marketplace
              </div>
              <h1 className="font-ppagrandir text-[56px] font-light leading-[1.1] tracking-[-0.02em] text-[#FAF8F3]  mb-5">
                  Authenticated <span className="bg-gradient-to-br from-[#8B6E4E] to-[#D4A574] bg-clip-text text-transparent">Luxury</span><br />
                  Ready to Own
              </h1>
              <p className="text-lg font-normal text-[#CCCCCC] leading-relaxed max-w-[650px] mb-10">
                  Browse verified watches, art, jewelry, and collectibles—each with immutable blockchain provenance and instant verification.
              </p>
              <div className="flex gap-12">
                  <div className="flex flex-col">
                      <span className="font-['Figtree'] text-[32px] font-bold text-[#D4A574]">2,456</span>
                      <span className="text-[13px] uppercase tracking-[0.05em] text-[#999999]">Verified Assets</span>
                  </div>
                  <div className="flex flex-col">
                      <span className="font-['Figtree'] text-[32px] font-bold text-[#D4A574]">$125M+</span>
                      <span className="text-[13px] uppercase tracking-[0.05em] text-[#999999]">Total Value</span>
                  </div>
                  <div className="flex flex-col">
                      <span className="font-['Figtree'] text-[32px] font-bold text-[#D4A574]">15,000+</span>
                      <span className="text-[13px] uppercase tracking-[0.05em] text-[#999999]">Collectors</span>
                  </div>
                  <div className="flex flex-col">
                      <span className="font-['Figtree'] text-[32px] font-bold text-[#D4A574]">99.9%</span>
                      <span className="text-[13px] uppercase tracking-[0.05em] text-[#999999]">Authentication Accuracy</span>
                  </div>
              </div>
          </div>
      </section>
  
      {/* Sticky Search Bar */}
      <div className="sticky top-20 bg-[rgba(10,10,10,0.95)] backdrop-blur-[20px] backdrop-saturate-[180%] border-b border-[rgba(232,229,224,0.08)] py-5 px-20 z-[100] transition-all duration-300">
          <div className="flex justify-between items-center">
              <div className="w-[40%] relative">
                  <i className="fas fa-search absolute left-5 top-1/2 -translate-y-1/2 text-[#999999] text-lg"></i>
                  <input type="text" className="w-full h-12 bg-[rgba(250,248,243,0.08)] border border-[rgba(232,229,224,0.15)] rounded-[24px] py-0 px-5 pl-12 text-[15px] text-[#FAF8F3] transition-all duration-300 placeholder:text-[#666666] focus:outline-none focus:border-[#8B6E4E] focus:bg-[rgba(250,248,243,0.12)] focus:shadow-[0_0_0_3px_rgba(139,110,78,0.15)]" placeholder="Search by brand, artist, category, or asset ID..." />
              </div>
              <div className="flex gap-3 items-center">
                  <div className="flex bg-[rgba(250,248,243,0.08)] border border-[rgba(232,229,224,0.15)] rounded-[24px] p-1 h-10">
                      <button className="w-9 h-8 rounded-[20px] bg-[#8B6E4E] border-0 text-[#FAF8F3] cursor-pointer transition-all duration-200 flex items-center justify-center">
                          <i className="fas fa-th"></i>
                      </button>
                      <button className="w-9 h-8 rounded-[20px] bg-transparent border-0 text-[#999999] cursor-pointer transition-all duration-200 flex items-center justify-center">
                          <i className="fas fa-list"></i>
                      </button>
                  </div>
                  <div className="flex items-center gap-2 bg-[rgba(250,248,243,0.08)] border border-[rgba(232,229,224,0.15)] rounded-[24px] px-5 h-10 cursor-pointer min-w-[180px] transition-all duration-300 hover:border-[rgba(139,110,78,0.4)] hover:bg-[rgba(250,248,243,0.12)]">
                      <span className="text-[11px] uppercase text-[#666666]">Sort by:</span>
                      <span className="text-sm font-medium text-[#FAF8F3]">Newest First</span>
                      <i className="fas fa-chevron-down"></i>
                  </div>
                  <button className="flex items-center gap-2 bg-[rgba(250,248,243,0.08)] border border-[rgba(232,229,224,0.15)] rounded-[24px] px-5 h-10 cursor-pointer text-sm font-medium text-[#FAF8F3] relative transition-all duration-300 hover:border-[rgba(139,110,78,0.4)] hover:bg-[rgba(250,248,243,0.12)]">
                      <i className="fas fa-sliders-h"></i>
                      Filters
                      <span className="absolute -top-1 -right-1 w-[18px] h-[18px] bg-[#8B6E4E] text-[#FAF8F3] rounded-full text-[10px] font-bold flex items-center justify-center">2</span>
                  </button>
              </div>
          </div>
      </div>
  
      {/* Main Content */}
      <div className="max-w-[1440px] mx-auto py-12 px-20 flex gap-12">
          {/* Filter Sidebar */}
          <aside className="w-80 sticky top-[180px] self-start max-h-[calc(100vh-200px)] overflow-y-auto [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:bg-[#8B6E4E] [&::-webkit-scrollbar-thumb]:rounded-sm [&::-webkit-scrollbar-track]:bg-[rgba(232,229,224,0.1)]">
              <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-semibold text-[#FAF8F3]">Filters</h3>
                  <a href="#" className="text-[13px] text-[#8B6E4E] no-underline transition-colors duration-300 hover:text-[#D4A574] hover:underline">Clear All</a>
              </div>
  
              <div className="flex flex-wrap gap-2 mb-6">
                  <div className="bg-[rgba(139,110,78,0.15)] border border-[rgba(139,110,78,0.3)] py-1.5 px-3.5 pl-3.5 rounded-2xl text-xs font-medium text-[#D4A574] flex items-center gap-1.5">
                      Category: Watches
                      <button className="bg-transparent border-0 text-[#D4A574] cursor-pointer text-sm p-0 transition-colors duration-300 hover:text-[#FAF8F3]">×</button>
                  </div>
                  <div className="bg-[rgba(139,110,78,0.15)] border border-[rgba(139,110,78,0.3)] py-1.5 px-3.5 pl-3.5 rounded-2xl text-xs font-medium text-[#D4A574] flex items-center gap-1.5">
                      Price: $5K-$25K
                      <button className="bg-transparent border-0 text-[#D4A574] cursor-pointer text-sm p-0 transition-colors duration-300 hover:text-[#FAF8F3]">×</button>
                  </div>
              </div>
  
              {/* Category Filter */}
              <div className="mb-8 pb-8 border-b border-[rgba(232,229,224,0.08)]">
                  <div className="flex justify-between items-center py-3 cursor-pointer select-none">
                      <span className="text-[15px] font-semibold text-[#FAF8F3]">Category</span>
                      <i className="fas fa-chevron-down text-base text-[#999999] transition-transform duration-300"></i>
                  </div>
                  <div className="pt-4">
                      <div className="grid grid-cols-2 gap-3">
                          <div className="bg-[rgba(139,110,78,0.15)] border border-[#8B6E4E] rounded-lg p-3 text-center cursor-pointer transition-all duration-200 relative after:content-['\f00c'] after:font-['Font_Awesome_6_Free'] after:font-black after:absolute after:top-2 after:right-2 after:text-sm after:text-[#1A5F4F]">
                              <i className="fas fa-clock text-[32px] mb-2 text-[#8B6E4E]"></i>
                              <span className="text-[13px] font-medium text-[#CCCCCC] block mb-1">Watches</span>
                              <span className="text-[11px] text-[#666666]">(1,234)</span>
                          </div>
                          <div className="bg-[rgba(250,248,243,0.05)] border border-[rgba(232,229,224,0.15)] rounded-lg p-3 text-center cursor-pointer transition-all duration-200 relative hover:border-[rgba(139,110,78,0.4)] hover:bg-[rgba(139,110,78,0.08)]">
                              <i className="fas fa-palette text-[32px] mb-2 text-[#8B6E4E]"></i>
                              <span className="text-[13px] font-medium text-[#CCCCCC] block mb-1">Fine Art</span>
                              <span className="text-[11px] text-[#666666]">(567)</span>
                          </div>
                          <div className="bg-[rgba(250,248,243,0.05)] border border-[rgba(232,229,224,0.15)] rounded-lg p-3 text-center cursor-pointer transition-all duration-200 relative hover:border-[rgba(139,110,78,0.4)] hover:bg-[rgba(139,110,78,0.08)]">
                              <i className="fas fa-gem text-[32px] mb-2 text-[#8B6E4E]"></i>
                              <span className="text-[13px] font-medium text-[#CCCCCC] block mb-1">Jewelry</span>
                              <span className="text-[11px] text-[#666666]">(345)</span>
                          </div>
                          <div className="bg-[rgba(250,248,243,0.05)] border border-[rgba(232,229,224,0.15)] rounded-lg p-3 text-center cursor-pointer transition-all duration-200 relative hover:border-[rgba(139,110,78,0.4)] hover:bg-[rgba(139,110,78,0.08)]">
                              <i className="fas fa-shopping-bag text-[32px] mb-2 text-[#8B6E4E]"></i>
                              <span className="text-[13px] font-medium text-[#CCCCCC] block mb-1">Handbags</span>
                              <span className="text-[11px] text-[#666666]">(178)</span>
                          </div>
                          <div className="bg-[rgba(250,248,243,0.05)] border border-[rgba(232,229,224,0.15)] rounded-lg p-3 text-center cursor-pointer transition-all duration-200 relative hover:border-[rgba(139,110,78,0.4)] hover:bg-[rgba(139,110,78,0.08)]">
                              <i className="fas fa-shoe-prints text-[32px] mb-2 text-[#8B6E4E]"></i>
                              <span className="text-[13px] font-medium text-[#CCCCCC] block mb-1">Sneakers</span>
                              <span className="text-[11px] text-[#666666]">(89)</span>
                          </div>
                          <div className="bg-[rgba(250,248,243,0.05)] border border-[rgba(232,229,224,0.15)] rounded-lg p-3 text-center cursor-pointer transition-all duration-200 relative hover:border-[rgba(139,110,78,0.4)] hover:bg-[rgba(139,110,78,0.08)]">
                              <i className="fas fa-wine-bottle text-[32px] mb-2 text-[#8B6E4E]"></i>
                              <span className="text-[13px] font-medium text-[#CCCCCC] block mb-1">Wine</span>
                              <span className="text-[11px] text-[#666666]">(34)</span>
                          </div>
                      </div>
                  </div>
              </div>
  
              {/* Price Range Filter */}
              <div className="mb-8 pb-8 border-b border-[rgba(232,229,224,0.08)]">
                  <div className="flex justify-between items-center py-3 cursor-pointer select-none">
                      <span className="text-[15px] font-semibold text-[#FAF8F3]">Price Range</span>
                      <i className="fas fa-chevron-down text-base text-[#999999] transition-transform duration-300"></i>
                  </div>
                  <div className="pt-4">
                      <div className="py-4">
                          <div className="flex justify-between mb-4">
                              <span className="font-['Figtree'] text-base font-semibold text-[#FAF8F3]">$0</span>
                              <span className="font-['Figtree'] text-base font-semibold text-[#FAF8F3]">$500K+</span>
                          </div>
                          <div className="h-1 bg-[rgba(232,229,224,0.2)] rounded-sm relative mb-6">
                              <div className="absolute h-full bg-gradient-to-r from-[#8B6E4E] to-[#D4A574] rounded-sm"></div>
                          </div>
                          <div className="flex flex-wrap gap-2">
                              <button className="py-2 px-3.5 rounded-2xl border border-[rgba(232,229,224,0.15)] bg-transparent text-xs font-medium text-[#CCCCCC] cursor-pointer transition-all duration-200 hover:border-[#8B6E4E] hover:bg-[rgba(139,110,78,0.08)]">Under $1K</button>
                              <button className="py-2 px-3.5 rounded-2xl border border-[#8B6E4E] bg-[#8B6E4E] text-xs font-medium text-[#FAF8F3] cursor-pointer transition-all duration-200">$1K - $5K</button>
                              <button className="py-2 px-3.5 rounded-2xl border border-[rgba(232,229,224,0.15)] bg-transparent text-xs font-medium text-[#CCCCCC] cursor-pointer transition-all duration-200 hover:border-[#8B6E4E] hover:bg-[rgba(139,110,78,0.08)]">$5K - $25K</button>
                              <button className="py-2 px-3.5 rounded-2xl border border-[rgba(232,229,224,0.15)] bg-transparent text-xs font-medium text-[#CCCCCC] cursor-pointer transition-all duration-200 hover:border-[#8B6E4E] hover:bg-[rgba(139,110,78,0.08)]">$25K - $100K</button>
                              <button className="py-2 px-3.5 rounded-2xl border border-[rgba(232,229,224,0.15)] bg-transparent text-xs font-medium text-[#CCCCCC] cursor-pointer transition-all duration-200 hover:border-[#8B6E4E] hover:bg-[rgba(139,110,78,0.08)]">$100K+</button>
                          </div>
                      </div>
                  </div>
              </div>
  
              {/* Verification Status Filter */}
              <div className="mb-8 pb-8 border-b border-[rgba(232,229,224,0.08)]">
                  <div className="flex justify-between items-center py-3 cursor-pointer select-none">
                      <span className="text-[15px] font-semibold text-[#FAF8F3]">Verification Status</span>
                      <i className="fas fa-chevron-down text-base text-[#999999] transition-transform duration-300"></i>
                  </div>
                  <div className="pt-4">
                      <div className="flex flex-col gap-2.5">
                          <label className="flex items-center gap-3 cursor-pointer">
                              <input type="checkbox" checked={true} className="hidden" />
                              <span className="w-5 h-5 border-2 border-[#1A5F4F] rounded flex items-center justify-center transition-all duration-200 shrink-0 bg-[#1A5F4F] after:content-['\f00c'] after:font-['Font_Awesome_6_Free'] after:font-black after:text-sm after:text-white"></span>
                              <span className="text-sm text-[#CCCCCC] flex-1">Verified by Experts</span>
                              <span className="text-xs text-[#666666]">(2,456)</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                              <input type="checkbox" checked={true} className="hidden" />
                              <span className="w-5 h-5 border-2 border-[#1A5F4F] rounded flex items-center justify-center transition-all duration-200 shrink-0 bg-[#1A5F4F] after:content-['\f00c'] after:font-['Font_Awesome_6_Free'] after:font-black after:text-sm after:text-white"></span>
                              <span className="text-sm text-[#CCCCCC] flex-1">Blockchain Certified</span>
                              <span className="text-xs text-[#666666]">(2,456)</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                              <input type="checkbox" checked={true} className="hidden" />
                              <span className="w-5 h-5 border-2 border-[#1A5F4F] rounded flex items-center justify-center transition-all duration-200 shrink-0 bg-[#1A5F4F] after:content-['\f00c'] after:font-['Font_Awesome_6_Free'] after:font-black after:text-sm after:text-white"></span>
                              <span className="text-sm text-[#CCCCCC] flex-1">In-Person Authenticated</span>
                              <span className="text-xs text-[#666666]">(2,340)</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                              <input type="checkbox" checked={true} className="hidden" />
                              <span className="w-5 h-5 border-2 border-[#1A5F4F] rounded flex items-center justify-center transition-all duration-200 shrink-0 bg-[#1A5F4F] after:content-['\f00c'] after:font-['Font_Awesome_6_Free'] after:font-black after:text-sm after:text-white"></span>
                              <span className="text-sm text-[#CCCCCC] flex-1">IoT Tag Active</span>
                              <span className="text-xs text-[#666666]">(2,120)</span>
                          </label>
                      </div>
                  </div>
              </div>
  
              {/* Ownership Type Filter */}
              <div className="mb-8 pb-8 border-b border-[rgba(232,229,224,0.08)]">
                  <div className="flex justify-between items-center py-3 cursor-pointer select-none">
                      <span className="text-[15px] font-semibold text-[#FAF8F3]">Ownership Type</span>
                      <i className="fas fa-chevron-down text-base text-[#999999] transition-transform duration-300"></i>
                  </div>
                  <div className="pt-4">
                      <div className="flex flex-col gap-2.5">
                          <label className="flex items-center gap-3 cursor-pointer">
                              <input type="radio" name="ownership" checked={true} className="hidden" />
                              <span className="w-5 h-5 border-2 border-[#8B6E4E] rounded-full flex items-center justify-center transition-all duration-200 shrink-0 after:content-[''] after:w-2.5 after:h-2.5 after:bg-[#8B6E4E] after:rounded-full"></span>
                              <span className="text-sm text-[#CCCCCC] flex-1">All Types</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                              <input type="radio" name="ownership" className="hidden" />
                              <span className="w-5 h-5 border-2 border-[rgba(232,229,224,0.3)] rounded-full flex items-center justify-center transition-all duration-200 shrink-0"></span>
                              <span className="text-sm text-[#CCCCCC] flex-1">Full Ownership Only</span>
                          </label>
                          <label className="flex items-center gap-3 cursor-pointer">
                              <input type="radio" name="ownership" className="hidden" />
                              <span className="w-5 h-5 border-2 border-[rgba(232,229,224,0.3)] rounded-full flex items-center justify-center transition-all duration-200 shrink-0"></span>
                              <span className="text-sm text-[#CCCCCC] flex-1">Fractional Available</span>
                          </label>
                      </div>
                  </div>
              </div>
  
              <button className="w-full h-12 bg-[#8B6E4E] text-[#FAF8F3] border-0 rounded-3xl text-sm font-semibold uppercase cursor-pointer mt-8 shadow-[0_4px_16px_rgba(139,110,78,0.3)] transition-all duration-300 hover:bg-[#D4A574] hover:-translate-y-0.5">Apply Filters (2)</button>
          </aside>
  
          {/* Asset Grid */}
          <div className="flex-1">
              <div className="flex justify-between items-center mb-8 pb-6 border-b border-[rgba(232,229,224,0.08)]">
                  <div className="text-lg font-semibold text-[#FAF8F3]">1,234 Assets Found</div>
              </div>
  
              <div className="grid grid-cols-3 gap-8 mb-16">
                  {/* Asset Card 1: Rolex Submariner */}
                  <div className="group bg-[#FAF8F3] border border-[rgba(232,229,224,0.2)] rounded-xl overflow-hidden cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)] hover:border-[rgba(139,110,78,0.4)]">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                          <img src="https://storage.googleapis.com/forge-sites/77513d4cb49cddd441dd0baca865d71977f2bb8a84d7da415a89480c4d3e8280.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T033943Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=788c4af7ebe6210eb36d2dea607fb551a0215ae9e6957525e2fb64ab1a4a895ffa90f009605048324989ea53d08b714190ee9587b155cc8bf2e7daca55efba503631c608be6c6abd64b17a411d2e7eb8ccfdbb3d3e688cec2735bd6af936eb4a20c6f3449980f8108775a09e3683404aff81bff2e4f844d64d00302f5dbbb049468df00032e900ff84b6a3f768efae3f5ad27cf98f29ea21cc0b77de7a2468e0b922ae7828313bdc80023b789825a1aa1ef18b6fdfb3eba0bca535b82fca9bb6056cafe7b820cace3cd7b08ad4f83e6a04c0d2857ab480da616e1fc246da2b3f0dc33837c259f704a1a9ba576fbc59e802773c973a853d46a41e65aba1bde904" alt="Rolex Submariner 116610LN luxury watch with black dial and stainless steel bracelet on premium display" className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]" />
                          <div className="absolute top-3 left-3 bg-[rgba(26,95,79,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5 shadow-[0_2px_8px_rgba(26,95,79,0.4)]">
                              <i className="fas fa-shield-check"></i>
                              VERIFIED
                          </div>
                          <button className="absolute top-3 right-3 w-10 h-10 bg-[rgba(255,255,255,0.9)] backdrop-blur-[10px] border-0 rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300 text-[#666666] hover:text-[#8B1E1E] hover:scale-110">
                              <i className="far fa-heart"></i>
                          </button>
                          <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-[#FAF8F3] text-[#0A0A0A] py-3 px-6 rounded-3xl border-0 text-[13px] font-semibold uppercase cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#8B6E4E] hover:text-[#FAF8F3]">
                                  <i className="fas fa-eye"></i>
                                  Quick View
                              </button>
                          </div>
                      </div>
                      <div className="p-6">
                          <span className="bg-[rgba(139,110,78,0.1)] text-[#8B6E4E] py-1 px-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.05em] inline-block mb-3">Watches</span>
                          <h3 className="text-xl  text-[#0A0A0A] mb-1.5 leading-[1.3] line-clamp-2 transition-colors font-ppagrandir duration-300 group-hover:text-[#8B6E4E]">Rolex Submariner 116610LN</h3>
                          <p className="text-sm text-[#666666] mb-4">Rolex</p>
                          <div className="flex justify-between items-center text-xs text-[#999999]">
                              <div className="flex gap-1.5">
                                  <span>2021</span>
                                  <span>•</span>
                                  <span>Mint</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[#1A5F4F] font-semibold">
                                  <span className="w-1.5 h-1.5 bg-[#1A5F4F] rounded-full"></span>
                                  Verified
                              </div>
                          </div>
                          <div className="h-px bg-[#E8E5E0] my-4"></div>
                          <div className="mb-5">
                              <div className="text-[11px] uppercase text-[#999999] font-ppagrandir mb-1">Price</div>
                              <div className="font-['Figtree'] text-[28px] font-bold text-[#0A0A0A]">$18,500</div>
                          </div>
                          <button className="w-full h-11 rounded-[22px] text-[13px] font-semibold uppercase tracking-[0.05em] cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 bg-transparent border-2 border-[#E8E5E0] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] hover:border-[#0A0A0A]">View Asset</button>
                      </div>
                  </div>
  
                  {/* Asset Card 2: Patek Philippe Nautilus (Fractional) */}
                  <div className="group bg-[#FAF8F3] border border-[rgba(232,229,224,0.2)] rounded-xl overflow-hidden cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)] hover:border-[rgba(139,110,78,0.4)]">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                          <img src="https://storage.googleapis.com/forge-sites/882d29b0f44ea0d049a655f0e0f68ea2f62a840f3fc8f9c7d8426083756af637.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T033943Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=95e7ce795a7c3058ed0a15b4c2f97de47d72a12487c8cab73aefd928d5a3237cdbf708ce1e6a73ff02babd024e37c8cffa48b6d67b0a54fce69af04581be72eced5f954ee6a0d01bff03da07345e53e8c112064bbc8883c9b2dae3424408672c80b954b18e138e1c5e9cb85eac56bd85b6ce0453c36600cca725ecaabaa595752ce5d99338b12cc85bdde4dfe6eb404b14ff603d5870c737982a88d0e69d37b1f767eb2c5ec2d027bd5fabb61ee6369ecb0098dd3783cb9900045214929a91a188d2c5979a96d08a22e5e06125c82a816a33f51850827598f043fbe0a6fbcc318cf8acc585fefda61949e9afda7940b1f04bcf801defaac05d36d32bdd888926" alt="Patek Philippe Nautilus 5711/1A with iconic blue dial and integrated steel bracelet" className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]" />
                          <div className="absolute top-3 left-3 bg-[rgba(26,95,79,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5 shadow-[0_2px_8px_rgba(26,95,79,0.4)]">
                              <i className="fas fa-shield-check"></i>
                              VERIFIED
                          </div>
                          <div className="absolute top-3 right-3 bg-[rgba(30,58,95,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5">
                              <i className="fas fa-chart-pie"></i>
                              FRACTIONAL
                          </div>
                          <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-[#FAF8F3] text-[#0A0A0A] py-3 px-6 rounded-3xl border-0 text-[13px] font-semibold uppercase cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#8B6E4E] hover:text-[#FAF8F3]">
                                  <i className="fas fa-eye"></i>
                                  Quick View
                              </button>
                          </div>
                      </div>
                      <div className="p-6">
                          <span className="bg-[rgba(139,110,78,0.1)] text-[#8B6E4E] py-1 px-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.05em] inline-block mb-3">Watches</span>
                          <h3 className="text-xl  text-[#0A0A0A] mb-1.5 leading-[1.3] line-clamp-2 transition-colors font-ppagrandir duration-300 group-hover:text-[#8B6E4E]">Patek Philippe Nautilus 5711/1A</h3>
                          <p className="text-sm text-[#666666] mb-4">Patek Philippe</p>
                          <div className="flex justify-between items-center text-xs text-[#999999]">
                              <div className="flex gap-1.5">
                                  <span>2020</span>
                                  <span>•</span>
                                  <span>Excellent</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[#1A5F4F] font-semibold">
                                  <span className="w-1.5 h-1.5 bg-[#1A5F4F] rounded-full"></span>
                                  Verified
                              </div>
                          </div>
                          <div className="h-px bg-[#E8E5E0] my-4"></div>
                          <div className="mb-5">
                              <div className="text-[11px] uppercase text-[#999999] font-ppagrandir mb-1">Share Price</div>
                              <div className="font-['Figtree'] text-2xl font-bold text-[#0A0A0A]">$125.00</div>
                              <div className="text-xs text-[#666666] mt-1">1,000 shares available</div>
                              <div className="text-xs text-[#999999]">$125,000 total value</div>
                          </div>
                          <button className="w-full h-11 rounded-[22px] text-[13px] font-semibold uppercase tracking-[0.05em] cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 bg-[#8B6E4E] border-0 text-[#FAF8F3] hover:bg-[#D4A574] hover:-translate-y-0.5">
                              <i className="fas fa-chart-pie"></i>
                              Buy Shares
                          </button>
                      </div>
                  </div>
  
                  {/* Asset Card 3: Banksy Artwork */}
                  <div className="group bg-[#FAF8F3] border border-[rgba(232,229,224,0.2)] rounded-xl overflow-hidden cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)] hover:border-[rgba(139,110,78,0.4)]">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                          <img src="https://storage.googleapis.com/forge-sites/d5db2e2dfe5b312149d9f3630d40dae5970cf3b6b32e964e0ea5da79df6381af.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T033943Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=5f94d2d32615300cbc0da03fd3e3e5a3bb1069fa0d63fc3972d9e1a07265f763e4d6f3ba2fc19d3f09c936c3bc876c07aaafc3223f108ef65984eca2ef59a6c75e14eb84fbef4d7c162331a68ff8cf4f056e94f10845a86969a968d622f8e5de2f281437753fab2a34d0a5a8b7dd7bb6bc4ec228d8f36d95585a7e31a2486a5b851d031c9fdfb84d3955b3978df73866227d26c7e0d46d61a30b7ff79752517d5eaffb7c3151f87dec53e51bd21d162f6e0118ed2c891827ebecb3d7e4bf598b194320b3951ef34aa607fac93355d1ea2ed4a1e6823bf0cbb3563de5d1c532cfc7787f51441d61d450acbccf051c454fb4c090c12d4884aa48de14327b99f19f" alt="Banksy Girl with Balloon iconic street art print limited edition"                           className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]" />
                          <div className="absolute top-3 left-3 bg-[rgba(26,95,79,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5 shadow-[0_2px_8px_rgba(26,95,79,0.4)]">
                              <i className="fas fa-shield-check"></i>
                              VERIFIED
                          </div>
                          <button className="absolute top-3 right-3 w-10 h-10 bg-[rgba(255,255,255,0.9)] backdrop-blur-[10px] border-0 rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300 text-[#666666] hover:text-[#8B1E1E] hover:scale-110">
                              <i className="far fa-heart"></i>
                          </button>
                          <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-[#FAF8F3] text-[#0A0A0A] py-3 px-6 rounded-3xl border-0 text-[13px] font-semibold uppercase cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#8B6E4E] hover:text-[#FAF8F3]">
                                  <i className="fas fa-eye"></i>
                                  Quick View
                              </button>
                          </div>
                      </div>
                      <div className="p-6">
                          <span className="bg-[rgba(139,110,78,0.1)] text-[#8B6E4E] py-1 px-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.05em] inline-block mb-3">Fine Art                          </span>
                          <h3 className="text-xl  text-[#0A0A0A] mb-1.5 leading-[1.3] line-clamp-2 transition-colors font-ppagrandir duration-300 group-hover:text-[#8B6E4E]">Girl with Balloon (Edition)                          </h3>
                          <p className="text-sm text-[#666666] mb-4">Banksy                          </p>
                          <div className="flex justify-between items-center text-xs text-[#999999]">
                              <div className="flex gap-1.5">
                                  <span>2006</span>
                                  <span>•</span>
                                  <span>Mint</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[#1A5F4F] font-semibold">
                                  <span className="w-1.5 h-1.5 bg-[#1A5F4F] rounded-full"></span>
                                  Verified
                              </div>
                          </div>
                          <div className="h-px bg-[#E8E5E0] my-4"></div>
                          <div className="mb-5">
                              <div className="text-[11px] uppercase text-[#999999] font-ppagrandir mb-1">Price</div>
                              <div className="font-['Figtree'] text-[28px] font-bold text-[#0A0A0A]">$42,000                              </div>
                          </div>
                          <button className="w-full h-11 rounded-[22px] text-[13px] font-semibold uppercase tracking-[0.05em] cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 bg-transparent border-2 border-[#E8E5E0] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] hover:border-[#0A0A0A]">View Asset</button>
                      </div>
                  </div>
  
                  {/* Asset Card 4: Hermès Birkin */}
                  <div className="group bg-[#FAF8F3] border border-[rgba(232,229,224,0.2)] rounded-xl overflow-hidden cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)] hover:border-[rgba(139,110,78,0.4)]">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                          <img src="https://storage.googleapis.com/forge-sites/856da5a6b94a74804309f3d1ac5bb721ce14285cb35960da05e2bfb5ca87a3b9.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T033943Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=8cbb4e8873bb81faf121a3b235d8f0a7f1f80712015e8fe5cc79121036e7b3727265881c280d255ef742e6ae7e0b883692993b4f31b4a5a53ebb9115b8ecbf9f4fb81aa4aa663d5ba591dc7760cad522c5f681239469cfb10dd7c0c79712a614074fc9c6d01d6fb6a4a269bb45f9f34040df1d487d8c03852af829dd5f7b46a64125262f3ae547dd31b6a7dfab4d6356cb884323185d6b818c684cd516a33031ff063bfd656388001fbbbb2f0be6a5278e762daa8b67e89c323c12e5cf2a529e3ce80458908681cf64dae169cff0c1902d9e8b95feb541870a78bffaa9040f704b5cad3419b5fcf68d23a0b976ece4f9a860aedabf97da62787ae56614951bf3" alt="Hermès Birkin 25 in exotic crocodile leather, vibrant orange color with gold hardware"                           className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]" />
                          <div className="absolute top-3 left-3 bg-[rgba(26,95,79,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5 shadow-[0_2px_8px_rgba(26,95,79,0.4)]">
                              <i className="fas fa-shield-check"></i>
                              VERIFIED
                          </div>
                          <button className="absolute top-3 right-3 w-10 h-10 bg-[rgba(255,255,255,0.9)] backdrop-blur-[10px] border-0 rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300 text-[#666666] hover:text-[#8B1E1E] hover:scale-110">
                              <i className="far fa-heart"></i>
                          </button>
                          <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-[#FAF8F3] text-[#0A0A0A] py-3 px-6 rounded-3xl border-0 text-[13px] font-semibold uppercase cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#8B6E4E] hover:text-[#FAF8F3]">
                                  <i className="fas fa-eye"></i>
                                  Quick View
                              </button>
                          </div>
                      </div>
                      <div className="p-6">
                          <span className="bg-[rgba(139,110,78,0.1)] text-[#8B6E4E] py-1 px-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.05em] inline-block mb-3">Handbags                          </span>
                          <h3 className="text-xl  text-[#0A0A0A] mb-1.5 leading-[1.3] line-clamp-2 transition-colors font-ppagrandir duration-300 group-hover:text-[#8B6E4E]">Hermès Birkin 25 Crocodile                          </h3>
                          <p className="text-sm text-[#666666] mb-4">Hermès                          </p>
                          <div className="flex justify-between items-center text-xs text-[#999999]">
                              <div className="flex gap-1.5">
                                  <span>2022</span>
                                  <span>•</span>
                                  <span>Mint</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[#1A5F4F] font-semibold">
                                  <span className="w-1.5 h-1.5 bg-[#1A5F4F] rounded-full"></span>
                                  Verified
                              </div>
                          </div>
                          <div className="h-px bg-[#E8E5E0] my-4"></div>
                          <div className="mb-5">
                              <div className="text-[11px] uppercase text-[#999999] font-ppagrandir mb-1">Price</div>
                              <div className="font-['Figtree'] text-[28px] font-bold text-[#0A0A0A]">$85,000                              </div>
                          </div>
                          <button className="w-full h-11 rounded-[22px] text-[13px] font-semibold uppercase tracking-[0.05em] cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 bg-transparent border-2 border-[#E8E5E0] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] hover:border-[#0A0A0A]">View Asset</button>
                      </div>
                  </div>
  
                  {/* Asset Card 5: Richard Mille (Fractional) */}
                  <div className="group bg-[#FAF8F3] border border-[rgba(232,229,224,0.2)] rounded-xl overflow-hidden cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)] hover:border-[rgba(139,110,78,0.4)]">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                          <img src="https://storage.googleapis.com/forge-sites/8ffd43cc070ce7cc03b069dc706d6853fc19864d6ab5369fedf428629fcac47a.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T033943Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=708b1330ca28ffe4e13d45d43a6f0f1e348736b2981c76035730889734c9264859245ad6b477444b63921159c18b4593f792a4362c34ba94e5b08c616e66f99bd4c42210558503e55547ac34c3bce94c38a24d9171eeb14a7c4e76aafe666e25b7f3aee567362a22f6a84e53bcb523a10ba2766b85c9d881b66421aca9524009126fa932544330e33f76f5e134dd623242b0a2d8ef3f2878daa33caa4c97c5d455f2b7ed541eb28818d647879727179d483b86438d8774be4f2cd96e0cc545a6362b01f4eec2466db7ad2f58bed20d0752386c2c04da6ccbefa4f395dd0807a690961c2563d474214f09537add610a14d50414b3e5afceb32cdb6aab704e1e13" alt="Richard Mille RM 011 Felipe Massa with titanium and carbon case, skeletonized dial"                           className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]" />
                          <div className="absolute top-3 left-3 bg-[rgba(26,95,79,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5 shadow-[0_2px_8px_rgba(26,95,79,0.4)]">
                              <i className="fas fa-shield-check"></i>
                              VERIFIED
                          </div>
                          <div className="absolute top-3 right-3 bg-[rgba(30,58,95,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5">
                              <i className="fas fa-chart-pie"></i>
                              FRACTIONAL
                          </div>
                          <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-[#FAF8F3] text-[#0A0A0A] py-3 px-6 rounded-3xl border-0 text-[13px] font-semibold uppercase cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#8B6E4E] hover:text-[#FAF8F3]">
                                  <i className="fas fa-eye"></i>
                                  Quick View
                              </button>
                          </div>
                      </div>
                      <div className="p-6">
                          <span className="bg-[rgba(139,110,78,0.1)] text-[#8B6E4E] py-1 px-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.05em] inline-block mb-3">Watches                          </span>
                          <h3 className="text-xl  text-[#0A0A0A] mb-1.5 leading-[1.3] line-clamp-2 transition-colors font-ppagrandir duration-300 group-hover:text-[#8B6E4E]">Richard Mille RM 011                          </h3>
                          <p className="text-sm text-[#666666] mb-4">Richard Mille                          </p>
                          <div className="flex justify-between items-center text-xs text-[#999999]">
                              <div className="flex gap-1.5">
                                  <span>2019</span>
                                  <span>•</span>
                                  <span>Excellent</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[#1A5F4F] font-semibold">
                                  <span className="w-1.5 h-1.5 bg-[#1A5F4F] rounded-full"></span>
                                  Verified
                              </div>
                          </div>
                          <div className="h-px bg-[#E8E5E0] my-4"></div>
                          <div className="mb-5">
                              <div className="text-[11px] uppercase text-[#999999] font-ppagrandir mb-1">Share Price</div>
                              <div className="font-['Figtree'] text-2xl font-bold text-[#0A0A0A]">$180.00                              </div>
                              <div className="text-xs text-[#666666] mt-1">1,000 shares available                              </div>
                              <div className="text-xs text-[#999999]">$180,000 total value</div>
                          </div>
                          <button className="w-full h-11 rounded-[22px] text-[13px] font-semibold uppercase tracking-[0.05em] cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 bg-[#8B6E4E] border-0 text-[#FAF8F3] hover:bg-[#D4A574] hover:-translate-y-0.5">
                              <i className="fas fa-chart-pie"></i>
                              Buy Shares
                          </button>
                      </div>
                  </div>
  
                  {/* Asset Card 6: Basquiat Print */}
                  <div className="group bg-[#FAF8F3] border border-[rgba(232,229,224,0.2)] rounded-xl overflow-hidden cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)] hover:border-[rgba(139,110,78,0.4)]">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                          <img src="https://storage.googleapis.com/forge-sites/2cea9a8119725eeb3cb2b240f541ce34f35972e046006df43b60c17772de556e.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T033943Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=7c4970b776f372451ad2a2f217abba72f391be54f5a9dec79865e4588167f7c3fb41c46503c1cb50291964977f7e4f22ac42455eb6645805fc58a506c1ba52d28e6d83ebe28d7f6ba2555e55a9d390fcb9325070a8074bc44376a9021f268da658502a4d4e46a7191a4b3322aceb816d1207cc4123a4fa294065eccad4f79e687bec04d0cdf4b449c9edafdf136db1910e7c8465f039fa5f865067bc92ee5c7e7e071b6574478f88189dc1db2ebbdc985e69e7f31626588575138ab2ee78dacedc7297dc53d6d5477202baff8879748d518a3736d662cb9b9ccc8ab34d7086f4a1d74fcbaa7a0636b4eb8435e92a600b406a94b09b9ba567da284b2c188ae4fe" alt="Jean-Michel Basquiat Untitled Skull art print, limited edition with vibrant colors"                           className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]" />
                          <div className="absolute top-3 left-3 bg-[rgba(26,95,79,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5 shadow-[0_2px_8px_rgba(26,95,79,0.4)]">
                              <i className="fas fa-shield-check"></i>
                              VERIFIED
                          </div>
                          <button className="absolute top-3 right-3 w-10 h-10 bg-[rgba(255,255,255,0.9)] backdrop-blur-[10px] border-0 rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300 text-[#666666] hover:text-[#8B1E1E] hover:scale-110">
                              <i className="far fa-heart"></i>
                          </button>
                          <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-[#FAF8F3] text-[#0A0A0A] py-3 px-6 rounded-3xl border-0 text-[13px] font-semibold uppercase cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#8B6E4E] hover:text-[#FAF8F3]">
                                  <i className="fas fa-eye"></i>
                                  Quick View
                              </button>
                          </div>
                      </div>
                      <div className="p-6">
                          <span className="bg-[rgba(139,110,78,0.1)] text-[#8B6E4E] py-1 px-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.05em] inline-block mb-3">Fine Art                          </span>
                          <h3 className="text-xl  text-[#0A0A0A] mb-1.5 leading-[1.3] line-clamp-2 transition-colors font-ppagrandir duration-300 group-hover:text-[#8B6E4E]">Basquiat Untitled Print                          </h3>
                          <p className="text-sm text-[#666666] mb-4">Jean-Michel Basquiat                          </p>
                          <div className="flex justify-between items-center text-xs text-[#999999]">
                              <div className="flex gap-1.5">
                                  <span>1982</span>
                                  <span>•</span>
                                  <span>Excellent</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[#1A5F4F] font-semibold">
                                  <span className="w-1.5 h-1.5 bg-[#1A5F4F] rounded-full"></span>
                                  Verified
                              </div>
                          </div>
                          <div className="h-px bg-[#E8E5E0] my-4"></div>
                          <div className="mb-5">
                              <div className="text-[11px] uppercase text-[#999999] font-ppagrandir mb-1">Price</div>
                              <div className="font-['Figtree'] text-[28px] font-bold text-[#0A0A0A]">$28,500                              </div>
                          </div>
                          <button className="w-full h-11 rounded-[22px] text-[13px] font-semibold uppercase tracking-[0.05em] cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 bg-transparent border-2 border-[#E8E5E0] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] hover:border-[#0A0A0A]">View Asset</button>
                      </div>
                  </div>
  
                  {/* Asset Card 7: Audemars Piguet Royal Oak */}
                  <div className="group bg-[#FAF8F3] border border-[rgba(232,229,224,0.2)] rounded-xl overflow-hidden cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)] hover:border-[rgba(139,110,78,0.4)]">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                          <img src="https://storage.googleapis.com/forge-sites/b27fba50866c8ae14237bf35048a3a6056e9737348b76bca4619d8bcaffd05ba.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T033943Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=67bce0fe81bc3054733798359de5e5d95c852c07ef8523d6dde4bbe66e46853d47311bf9ab955b1004ac99fe75f469aad6e016b654e2b4bc531075edb4f0f55aa58b77a56a81e19b3033d0bd0ec4a24ec62f98efa9934a4a93fee3d59f33e6f37ceceec099247e3652fc463f3f28a3406c888f2c37bf44020633510be11842a8c04a004000e37f0c2e9f083be20b9792bf3cd36bfbacb64c3a18afd207338741dae0be6ac1e4e6bde134e6a8f3258ceddfddd8fea3fd63efd9a7f35976d51264b0b7e2f222ab078098333d03dba9cf7c5b5544833a3b1debb438b6c02cbcac8873f827a9cc6640e43e60d0a046f6657cb13eeaa5cccf2a58c7aa60baf73376b3" alt="Audemars Piguet Royal Oak 15400 in stainless steel with iconic blue tapisserie dial"                           className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]" />
                          <div className="absolute top-3 left-3 bg-[rgba(26,95,79,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5 shadow-[0_2px_8px_rgba(26,95,79,0.4)]">
                              <i className="fas fa-shield-check"></i>
                              VERIFIED
                          </div>
                          <button className="absolute top-3 right-3 w-10 h-10 bg-[rgba(255,255,255,0.9)] backdrop-blur-[10px] border-0 rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300 text-[#666666] hover:text-[#8B1E1E] hover:scale-110">
                              <i className="far fa-heart"></i>
                          </button>
                          <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-[#FAF8F3] text-[#0A0A0A] py-3 px-6 rounded-3xl border-0 text-[13px] font-semibold uppercase cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#8B6E4E] hover:text-[#FAF8F3]">
                                  <i className="fas fa-eye"></i>
                                  Quick View
                              </button>
                          </div>
                      </div>
                      <div className="p-6">
                          <span className="bg-[rgba(139,110,78,0.1)] text-[#8B6E4E] py-1 px-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.05em] inline-block mb-3">Watches                          </span>
                          <h3 className="text-xl  text-[#0A0A0A] mb-1.5 leading-[1.3] line-clamp-2 transition-colors font-ppagrandir duration-300 group-hover:text-[#8B6E4E]">Audemars Piguet Royal Oak 15400                          </h3>
                          <p className="text-sm text-[#666666] mb-4">Audemars Piguet                          </p>
                          <div className="flex justify-between items-center text-xs text-[#999999]">
                              <div className="flex gap-1.5">
                                  <span>2018</span>
                                  <span>•</span>
                                  <span>Very Good</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[#1A5F4F] font-semibold">
                                  <span className="w-1.5 h-1.5 bg-[#1A5F4F] rounded-full"></span>
                                  Verified
                              </div>
                          </div>
                          <div className="h-px bg-[#E8E5E0] my-4"></div>
                          <div className="mb-5">
                              <div className="text-[11px] uppercase text-[#999999] font-ppagrandir mb-1">Price</div>
                              <div className="font-['Figtree'] text-[28px] font-bold text-[#0A0A0A]">$54,000                              </div>
                          </div>
                          <button className="w-full h-11 rounded-[22px] text-[13px] font-semibold uppercase tracking-[0.05em] cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 bg-transparent border-2 border-[#E8E5E0] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] hover:border-[#0A0A0A]">View Asset</button>
                      </div>
                  </div>
  
                  {/* Asset Card 8: Supreme x LV Trunk */}
                  <div className="group bg-[#FAF8F3] border border-[rgba(232,229,224,0.2)] rounded-xl overflow-hidden cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)] hover:border-[rgba(139,110,78,0.4)]">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                          <img src="https://storage.googleapis.com/forge-sites/0f94d37bd676f43ec8347040990308c23549aad043c78abcd33a92199dcb5a36.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T033943Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=863aff55b8b96ea221d73e465a3b1f1fe2d784276d3183c0fad0c90b5669233ac534de998cc30899fe29a8d9faccd27b15b45bbd536f101598d796d08578b0b337a2571ed18b6fb4a1cfa729f8fbc1196e88d9439c7f1876cb358f6c1fc6fa53d93cb094961e3b3147b2ee1f20052094170ff4fdfcaf8e85f4874918cab99fe05d2a7832e893cc7672c0ce71e3f54d6cbdbaf37e2610f435173079e217c26623bd2dd6da2831522e4d9f901de88b7f8a3d9b73a81795affff8762dbbf24e7f0d037260d6e09c5432399a05bb496e692bbe2b84c504a48a42b75b6065a6c7d4e8091b4337cae1fd71f8bf40f79ffd3d85a8f962a5bcb97aaa271789083c61ec1e" alt="Supreme x Louis Vuitton collaboration trunk in red monogram canvas, limited edition"                           className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]" />
                          <div className="absolute top-3 left-3 bg-[rgba(26,95,79,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5 shadow-[0_2px_8px_rgba(26,95,79,0.4)]">
                              <i className="fas fa-shield-check"></i>
                              VERIFIED
                          </div>
                          <button className="absolute top-3 right-3 w-10 h-10 bg-[rgba(255,255,255,0.9)] backdrop-blur-[10px] border-0 rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300 text-[#666666] hover:text-[#8B1E1E] hover:scale-110">
                              <i className="far fa-heart"></i>
                          </button>
                          <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-[#FAF8F3] text-[#0A0A0A] py-3 px-6 rounded-3xl border-0 text-[13px] font-semibold uppercase cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#8B6E4E] hover:text-[#FAF8F3]">
                                  <i className="fas fa-eye"></i>
                                  Quick View
                              </button>
                          </div>
                      </div>
                      <div className="p-6">
                          <span className="bg-[rgba(139,110,78,0.1)] text-[#8B6E4E] py-1 px-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.05em] inline-block mb-3">Collectibles                          </span>
                          <h3 className="text-xl  text-[#0A0A0A] mb-1.5 leading-[1.3] line-clamp-2 transition-colors font-ppagrandir duration-300 group-hover:text-[#8B6E4E]">Supreme x Louis Vuitton Trunk                          </h3>
                          <p className="text-sm text-[#666666] mb-4">Supreme / Louis Vuitton                          </p>
                          <div className="flex justify-between items-center text-xs text-[#999999]">
                              <div className="flex gap-1.5">
                                  <span>2017</span>
                                  <span>•</span>
                                  <span>Mint</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[#1A5F4F] font-semibold">
                                  <span className="w-1.5 h-1.5 bg-[#1A5F4F] rounded-full"></span>
                                  Verified
                              </div>
                          </div>
                          <div className="h-px bg-[#E8E5E0] my-4"></div>
                          <div className="mb-5">
                              <div className="text-[11px] uppercase text-[#999999] font-ppagrandir mb-1">Price</div>
                              <div className="font-['Figtree'] text-[28px] font-bold text-[#0A0A0A]">$32,000                              </div>
                          </div>
                          <button className="w-full h-11 rounded-[22px] text-[13px] font-semibold uppercase tracking-[0.05em] cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 bg-transparent border-2 border-[#E8E5E0] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] hover:border-[#0A0A0A]">View Asset</button>
                      </div>
                  </div>
  
                  {/* Asset Card 9: Picasso Lithograph (Fractional) */}
                  <div className="group bg-[#FAF8F3] border border-[rgba(232,229,224,0.2)] rounded-xl overflow-hidden cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)] hover:border-[rgba(139,110,78,0.4)]">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                          <img src="https://storage.googleapis.com/forge-sites/945ae77951fc0ffcb02f7a16010024d0977ab31fbc085f6d40e56307f9de6175.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T033943Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=38f67aae03f2c15884b34f6d38a386111eaaee24f3831f57be782774d6a71b17c4eb02c5505abd2908a3d3e9c863f68ce234209f7afa171d49d3056569a48c3e44345248515c10bf150e2dda27cfb1abf5bf8df57c5e387d94e5e56712094c4094efd229ca70061ab75b3fcb447dd412b313cb667921beec4ec49274700bc6f60060dbbb2463d7ed839e27c59fcf017f2e2c95dd9a727441423d66f74b9270d5c043d4922f7c6e40841c5d20c1f0724ad2d1a79e9162bfebb1a5fe203f26a345a782aae1de43aacd2912a6d0c1b33673597b824cdeae4a457025281d5e26fdfaea1c0ad412b058b29dcd41225c558789cf89f7b670b4844bdd67048d9041648e" alt="Pablo Picasso Dove of Peace lithograph, signed limited edition print"                           className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]" />
                          <div className="absolute top-3 left-3 bg-[rgba(26,95,79,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5 shadow-[0_2px_8px_rgba(26,95,79,0.4)]">
                              <i className="fas fa-shield-check"></i>
                              VERIFIED
                          </div>
                          <div className="absolute top-3 right-3 bg-[rgba(30,58,95,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5">
                              <i className="fas fa-chart-pie"></i>
                              FRACTIONAL
                          </div>
                          <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-[#FAF8F3] text-[#0A0A0A] py-3 px-6 rounded-3xl border-0 text-[13px] font-semibold uppercase cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#8B6E4E] hover:text-[#FAF8F3]">
                                  <i className="fas fa-eye"></i>
                                  Quick View
                              </button>
                          </div>
                      </div>
                      <div className="p-6">
                          <span className="bg-[rgba(139,110,78,0.1)] text-[#8B6E4E] py-1 px-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.05em] inline-block mb-3">Fine Art                          </span>
                          <h3 className="text-xl  text-[#0A0A0A] mb-1.5 leading-[1.3] line-clamp-2 transition-colors font-ppagrandir duration-300 group-hover:text-[#8B6E4E]">Picasso Dove of Peace Lithograph                          </h3>
                          <p className="text-sm text-[#666666] mb-4">Pablo Picasso                          </p>
                          <div className="flex justify-between items-center text-xs text-[#999999]">
                              <div className="flex gap-1.5">
                                  <span>1949</span>
                                  <span>•</span>
                                  <span>Very Good</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[#1A5F4F] font-semibold">
                                  <span className="w-1.5 h-1.5 bg-[#1A5F4F] rounded-full"></span>
                                  Verified
                              </div>
                          </div>
                          <div className="h-px bg-[#E8E5E0] my-4"></div>
                          <div className="mb-5">
                              <div className="text-[11px] uppercase text-[#999999] font-ppagrandir mb-1">Share Price</div>
                              <div className="font-['Figtree'] text-2xl font-bold text-[#0A0A0A]">$85.00                              </div>
                              <div className="text-xs text-[#666666] mt-1">1,000 shares available                              </div>
                              <div className="text-xs text-[#999999]">$85,000 total value</div>
                          </div>
                          <button className="w-full h-11 rounded-[22px] text-[13px] font-semibold uppercase tracking-[0.05em] cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 bg-[#8B6E4E] border-0 text-[#FAF8F3] hover:bg-[#D4A574] hover:-translate-y-0.5">
                              <i className="fas fa-chart-pie"></i>
                              Buy Shares
                          </button>
                      </div>
                  </div>
  
                  {/* Asset Card 10: Omega Speedmaster */}
                  <div className="group bg-[#FAF8F3] border border-[rgba(232,229,224,0.2)] rounded-xl overflow-hidden cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)] hover:border-[rgba(139,110,78,0.4)]">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                          <img src="https://storage.googleapis.com/forge-sites/63c64ff03e90ba3835e8c7244c53e10ae6a2b37759e72bcef99d0b1587cb5eb0.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T033944Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=0795201be68382e76a54feba960f0fb48d0a1dae53bc0392786cc2e1a5187d29e9199dd5a9c6741623563fdaf5d4eea6ff3811a02f13993caa7b929d40ab6101b40a844073ecf8b0a07360e6b896a9badca63d1c54be7ebf70a10239043e235c983c19e5a3252c8030efd60353f7246a066c70bf7bf505f2ca825c02b2c55821cb31a9f407bd7bab7fda4cb0a645d4ce29d927127fc228cbe13e6d3a44d5564725b8e4715ae65b1de08acff5850e429ae26485cd3ed2c574adf2b2c9b6519678616d02fdb2900b146fe5cee24e380b53b5bf042948b144a5e18d8c7b152882cce3730f941ea0227756b169fcd43d8b7bbc2c8d938ac5f75b1f3db097fed71a54" alt="Omega Speedmaster Professional Moonwatch with hesalite crystal and steel bracelet"                           className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]" />
                          <div className="absolute top-3 left-3 bg-[rgba(26,95,79,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5 shadow-[0_2px_8px_rgba(26,95,79,0.4)]">
                              <i className="fas fa-shield-check"></i>
                              VERIFIED
                          </div>
                          <button className="absolute top-3 right-3 w-10 h-10 bg-[rgba(255,255,255,0.9)] backdrop-blur-[10px] border-0 rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300 text-[#666666] hover:text-[#8B1E1E] hover:scale-110">
                              <i className="far fa-heart"></i>
                          </button>
                          <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-[#FAF8F3] text-[#0A0A0A] py-3 px-6 rounded-3xl border-0 text-[13px] font-semibold uppercase cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#8B6E4E] hover:text-[#FAF8F3]">
                                  <i className="fas fa-eye"></i>
                                  Quick View
                              </button>
                          </div>
                      </div>
                      <div className="p-6">
                          <span className="bg-[rgba(139,110,78,0.1)] text-[#8B6E4E] py-1 px-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.05em] inline-block mb-3">Watches                          </span>
                          <h3 className="text-xl  text-[#0A0A0A] mb-1.5 leading-[1.3] line-clamp-2 transition-colors font-ppagrandir duration-300 group-hover:text-[#8B6E4E]">Omega Speedmaster Moonwatch                          </h3>
                          <p className="text-sm text-[#666666] mb-4">Omega                          </p>
                          <div className="flex justify-between items-center text-xs text-[#999999]">
                              <div className="flex gap-1.5">
                                  <span>2021</span>
                                  <span>•</span>
                                  <span>Excellent</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[#1A5F4F] font-semibold">
                                  <span className="w-1.5 h-1.5 bg-[#1A5F4F] rounded-full"></span>
                                  Verified
                              </div>
                          </div>
                          <div className="h-px bg-[#E8E5E0] my-4"></div>
                          <div className="mb-5">
                              <div className="text-[11px] uppercase text-[#999999] font-ppagrandir mb-1">Price</div>
                              <div className="font-['Figtree'] text-[28px] font-bold text-[#0A0A0A]">$6,800                              </div>
                          </div>
                          <button className="w-full h-11 rounded-[22px] text-[13px] font-semibold uppercase tracking-[0.05em] cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 bg-transparent border-2 border-[#E8E5E0] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] hover:border-[#0A0A0A]">View Asset</button>
                      </div>
                  </div>
  
                  {/* Asset Card 11: Van Cleef & Arpels Alhambra */}
                  <div className="group bg-[#FAF8F3] border border-[rgba(232,229,224,0.2)] rounded-xl overflow-hidden cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)] hover:border-[rgba(139,110,78,0.4)]">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                          <img src="https://storage.googleapis.com/forge-sites/76bafe9dc1de4325815aff879534623e190196cf5f011addd7b16c892a49da6f.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T033944Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=6dff4688c75f6b4fb798bc0493c342598c4eff4011afce2152ddcbcf8a9da56927015c84dfcbcc096ad0aa43863cc048003e319a41d9da132bc9cb4a8977cb9479b8a1942b15b5bf38281ab335b11805653f846e0ece5b751ce6c45eb97381d430cee7f973bec85661c9d02fd7a32178f8c5554bf9e01c6c4a0c3ea619cd19552fc3e6ec2949697c59ee48a03cc41a6bf55a75d4f42423afb89ea852623dbbdad26b307184df3cba7a29e3481b33c4ac3a2688af9579548ecc4841e6d0103361adbf19b2576fbfe5c5de7d47d5184690b5ee37b09c78a48955c9013508eac1262ccf4c7b8825c7b162fd8b2bef3a8a65b4e08c76c3266a95ed765ab7bb524d89" alt="Van Cleef &amp; Arpels Vintage Alhambra necklace in 18k gold with onyx motifs"                           className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]" />
                          <div className="absolute top-3 left-3 bg-[rgba(26,95,79,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5 shadow-[0_2px_8px_rgba(26,95,79,0.4)]">
                              <i className="fas fa-shield-check"></i>
                              VERIFIED
                          </div>
                          <button className="absolute top-3 right-3 w-10 h-10 bg-[rgba(255,255,255,0.9)] backdrop-blur-[10px] border-0 rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300 text-[#666666] hover:text-[#8B1E1E] hover:scale-110">
                              <i className="far fa-heart"></i>
                          </button>
                          <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-[#FAF8F3] text-[#0A0A0A] py-3 px-6 rounded-3xl border-0 text-[13px] font-semibold uppercase cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#8B6E4E] hover:text-[#FAF8F3]">
                                  <i className="fas fa-eye"></i>
                                  Quick View
                              </button>
                          </div>
                      </div>
                      <div className="p-6">
                          <span className="bg-[rgba(139,110,78,0.1)] text-[#8B6E4E] py-1 px-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.05em] inline-block mb-3">Jewelry                          </span>
                          <h3 className="text-xl  text-[#0A0A0A] mb-1.5 leading-[1.3] line-clamp-2 transition-colors font-ppagrandir duration-300 group-hover:text-[#8B6E4E]">Van Cleef &amp; Arpels Vintage Alhambra                          </h3>
                          <p className="text-sm text-[#666666] mb-4">Van Cleef &amp; Arpels                          </p>
                          <div className="flex justify-between items-center text-xs text-[#999999]">
                              <div className="flex gap-1.5">
                                  <span>2020</span>
                                  <span>•</span>
                                  <span>Mint</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[#1A5F4F] font-semibold">
                                  <span className="w-1.5 h-1.5 bg-[#1A5F4F] rounded-full"></span>
                                  Verified
                              </div>
                          </div>
                          <div className="h-px bg-[#E8E5E0] my-4"></div>
                          <div className="mb-5">
                              <div className="text-[11px] uppercase text-[#999999] font-ppagrandir mb-1">Price</div>
                              <div className="font-['Figtree'] text-[28px] font-bold text-[#0A0A0A]">$12,500                              </div>
                          </div>
                          <button className="w-full h-11 rounded-[22px] text-[13px] font-semibold uppercase tracking-[0.05em] cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 bg-transparent border-2 border-[#E8E5E0] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] hover:border-[#0A0A0A]">View Asset</button>
                      </div>
                  </div>
  
                  {/* Asset Card 12: Warhol Campbell's Soup */}
                  <div className="group bg-[#FAF8F3] border border-[rgba(232,229,224,0.2)] rounded-xl overflow-hidden cursor-pointer transition-all duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] relative hover:-translate-y-2 hover:shadow-[0_24px_48px_rgba(0,0,0,0.25)] hover:border-[rgba(139,110,78,0.4)]">
                      <div className="relative aspect-square bg-[#F5F5F5] overflow-hidden">
                          <img src="https://storage.googleapis.com/forge-sites/b845f771170e08a3774909b6d6c7a44289e4e090e4ab76f6a47d603857182daa.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T033944Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=918f15718dcdb61cf61b5a0b8e8061dcf606ecf85dd8d963c24438ae300bfbd3e4ca02098b95ea082efd2e37b7d99e77acda94ef8e39023c615c65688003f149ec2483f015efe97a912c4fa179d7e907c821e4012596476317004e63b2deab785ec2e7796d90c62701a74ecb62b14f4f510c8d3e81e3bf35b4a1cd623777d540b2d080f220377e5aea1599947b95b0ccffd00ed1ccb2ede6614b307ce6e99ae932afe60320c447b556ccd4eb3fcb12a9ec1c6c605ffb8f8b1490c1952dbbe3a23ef21462bf18c705a2b02fc2f55c20798860b5c863c3728af72ee4056245b2f97c77b012e3194a3e795e5f3a6e4d61d1f991ead12d290885d7637e6ac71a120f" alt="Andy Warhol Campbell's Soup Can screenprint, iconic pop art piece in vibrant colors"                           className="w-full h-full object-cover transition-transform duration-[600ms] ease-in-out group-hover:scale-[1.08]" />
                          <div className="absolute top-3 left-3 bg-[rgba(26,95,79,0.95)] backdrop-blur-[10px] py-1.5 px-3 rounded-2xl text-[11px] font-bold uppercase text-white flex items-center gap-1.5 shadow-[0_2px_8px_rgba(26,95,79,0.4)]">
                              <i className="fas fa-shield-check"></i>
                              VERIFIED
                          </div>
                          <button className="absolute top-3 right-3 w-10 h-10 bg-[rgba(255,255,255,0.9)] backdrop-blur-[10px] border-0 rounded-full flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300 text-[#666666] hover:text-[#8B1E1E] hover:scale-110">
                              <i className="far fa-heart"></i>
                          </button>
                          <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)] backdrop-blur-[10px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                              <button className="bg-[#FAF8F3] text-[#0A0A0A] py-3 px-6 rounded-3xl border-0 text-[13px] font-semibold uppercase cursor-pointer flex items-center gap-2 shadow-[0_4px_16px_rgba(0,0,0,0.3)] transition-all duration-300 hover:bg-[#8B6E4E] hover:text-[#FAF8F3]">
                                  <i className="fas fa-eye"></i>
                                  Quick View
                              </button>
                          </div>
                      </div>
                      <div className="p-6">
                          <span className="bg-[rgba(139,110,78,0.1)] text-[#8B6E4E] py-1 px-2.5 rounded-xl text-[10px] font-bold uppercase tracking-[0.05em] inline-block mb-3">Fine Art                          </span>
                          <h3 className="text-xl  text-[#0A0A0A] mb-1.5 leading-[1.3] line-clamp-2 transition-colors font-ppagrandir duration-300 group-hover:text-[#8B6E4E]">Andy Warhol Campbell's Soup                          </h3>
                          <p className="text-sm text-[#666666] mb-4">Andy Warhol                          </p>
                          <div className="flex justify-between items-center text-xs text-[#999999]">
                              <div className="flex gap-1.5">
                                  <span>1968</span>
                                  <span>•</span>
                                  <span>Good</span>
                              </div>
                              <div className="flex items-center gap-1.5 text-[#1A5F4F] font-semibold">
                                  <span className="w-1.5 h-1.5 bg-[#1A5F4F] rounded-full"></span>
                                  Verified
                              </div>
                          </div>
                          <div className="h-px bg-[#E8E5E0] my-4"></div>
                          <div className="mb-5">
                              <div className="text-[11px] uppercase text-[#999999] font-ppagrandir mb-1">Price</div>
                              <div className="font-['Figtree'] text-[28px] font-bold text-[#0A0A0A]">$38,000                              </div>
                          </div>
                          <button className="w-full h-11 rounded-[22px] text-[13px] font-semibold uppercase tracking-[0.05em] cursor-pointer transition-all duration-300 flex items-center justify-center gap-2 bg-transparent border-2 border-[#E8E5E0] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] hover:border-[#0A0A0A]">View Asset</button>
                      </div>
                  </div>
              </div>
  
              {/* Load More */}
              <div className="text-center my-16 mx-auto">
                  <button className="h-14 px-12 bg-transparent border-2 border-[#E8E5E0] rounded-[28px] text-sm font-semibold uppercase text-[#FAF8F3] cursor-pointer inline-flex items-center gap-3 transition-all duration-300 hover:bg-[#8B6E4E] hover:border-[#8B6E4E] hover:text-[#FAF8F3]">
                      Load More Assets
                      <i className="fas fa-chevron-down"></i>
                  </button>
                  <p className="text-[13px] text-[#666666] mt-4">Showing 12 of 1,234 assets</p>
              </div>
          </div>
      </div>
    </div>
  )
}

export default page