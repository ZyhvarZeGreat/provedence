import React from 'react'

const HowItWorks = () => {
  return (
    <section className="bg-[#0a0a0a] relative pt-40 pb-40" id="how-it-works">
      {/* Pattern Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23666666' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zm0 17v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0 17v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0 17v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM2 34v-4h-2v4H0v2h2v4h2v-4H2zm0-30V0h-2v4H0v2h2v4h2V6H2zm0 17v-4h-2v4H0v2h2v4h2v-4H2zm0 17v-4h-2v4H0v2h2v4h2v-4H2zm0 17v-4h-2v4H0v2h2v4h2v-4H2zM17 3v-2h-4v2h-2v4h2v4h4V7h2V3h-2zm0 17v-2h-4v2h-2v4h2v4h4v-7h2v-2h-2zm0 17v-2h-4v2h-2v4h2v4h4v-7h2v-2h-2zm0 17v-2h-4v2h-2v4h2v4h4v-7h2v-2h-2zM32 3v-2h-4v2h-2v4h2v4h4V7h2V3h-2zm0 17v-2h-4v2h-2v4h2v4h4v-7h2v-2h-2zm0 17v-2h-4v2h-2v4h2v4h4v-7h2v-2h-2zm0 17v-2h-4v2h-2v4h2v4h4v-7h2v-2h-2zM47 3v-2h-4v2h-2v4h2v4h4V7h2V3h-2zm0 17v-2h-4v2h-2v4h2v4h4v-7h2v-2h-2zm0 17v-2h-4v2h-2v4h2v4h4v-7h2v-2h-2zm0 17v-2h-4v2h-2v4h2v4h4v-7h2v-2h-2zM62 3v-2h-4v2h-2v4h2v4h4V7h2V3h-2zm0 17v-2h-4v2h-2v4h2v4h4v-7h2v-2h-2zm0 17v-2h-4v2h-2v4h2v4h4v-7h2v-2h-2zm0 17v-2h-4v2h-2v4h2v4h4v-7h2v-2h-2z'%3E%3C/path%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }}
      />
      
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-24 relative z-10 text-center">
        <p className="text-[#8b6e4e] font-ppagrandir mb-6 text-xs font-semibold uppercase tracking-widest" >
          The Verification Process
        </p>
        <h2 className="font-ppagrandir text-[#faf8f3] max-w-[700px] mx-auto mb-8 text-5xl lg:text-6xl font-light" >
          From Physical Asset to Digital Twin
        </h2>
        <p className="text-xl leading-relaxed text-[#e8e5e0] max-w-[650px] mx-auto mb-24">
          Every item undergoes a rigorous authentication process, creating an immutable record that
          lives forever on the blockchain.
        </p>

        <div className="relative max-w-[1200px] mx-auto pl-24">
          {/* Timeline Line */}
          <div className="absolute left-20 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#8b6e4e] to-[rgba(139,110,78,0.2)]"></div>

          {/* Step 1 */}
          <div className="flex items-start gap-12 mb-24 relative">
            <div className="w-20 h-20 min-w-[80px] rounded-full bg-[#1a1a1a] border-[3px] border-[#8b6e4e] flex items-center justify-center text-[32px] font-semibold text-[#8b6e4e] relative z-10 shadow-[0_0_0_12px_#0a0a0a] transition-all duration-300 hover:border-[#d4a574] hover:shadow-[0_0_0_12px_#0a0a0a,0_0_32px_rgba(139,110,78,0.6)] hover:scale-105">
              1
            </div>
            <div className="max-w-[900px] text-left">
              <h3 className="font-ppagrandir text-[#faf8f3] mb-4 text-3xl font-light" >
                Expert Verification
              </h3>
              <p className="text-base leading-relaxed text-[#cccccc] max-w-[600px] mb-8">
                Certified specialists examine every detail—serial numbers, craftsmanship,
                materials. Using decades of expertise and advanced tools like spectrometry and
                microscopy.
              </p>
              <img 
                src="https://storage.googleapis.com/forge-sites/700845f0973616061452b42f27144b36a491af2e7e617f1a98b6fbd51d3e499e.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=52cb141a97b277d248251df3f39ea15b6aca71af22cb1ddaba979683221e78c5ecc6b11a27c615214f79921c5fce3ea173d4a2db5a2eab863476cbd41672bf2694be5213efef30e97ed7b01ab82d12933160887b3f8322829e859aedc1ee353abd010fc692b7ee3b190349bdd80c2a280f7ad5f8c4fe47623ba149634749e1665fac4043f79f04766f54ef3b14a2c1c81bee90cbd99854d6dd493dfcff08690a6b77c6946626b1873b3bf73609fa80294747e910bce5e01dfbb39d5e98433aebc7a928ea0d34b162efafe6ef95f40f0d7eb7f3247c6435c0c0f84babd723374945add27c9dd14571da6951c8474218b6de6fbf27429b91c192cabc4e47549e73" 
                alt="A skilled authenticator meticulously examining a luxury watch movement with a jeweler's loupe, highlighting the detailed inspection process." 
                className="w-full max-w-[700px] aspect-video rounded-lg border border-[rgba(232,229,224,0.1)] object-cover shadow-[0_16px_48px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
              />
              <ul className="mt-6 flex flex-col gap-3 text-[#e8e5e0] text-[15px]">
                <li className="flex items-center"><i className="fas fa-check-circle text-[#1a5f4f] mr-2"></i> In-person inspection</li>
                <li className="flex items-center"><i className="fas fa-check-circle text-[#1a5f4f] mr-2"></i> Multi-point verification</li>
                <li className="flex items-center"><i className="fas fa-check-circle text-[#1a5f4f] mr-2"></i> Authenticity certificate</li>
              </ul>
            </div>
          </div>

          {/* Step 2 */}
          <div className="flex items-start gap-12 mb-24 relative">
            <div className="w-20 h-20 min-w-[80px] rounded-full bg-[#1a1a1a] border-[3px] border-[#8b6e4e] flex items-center justify-center text-[32px] font-semibold text-[#8b6e4e] relative z-10 shadow-[0_0_0_12px_#0a0a0a] transition-all duration-300 hover:border-[#d4a574] hover:shadow-[0_0_0_12px_#0a0a0a,0_0_32px_rgba(139,110,78,0.6)] hover:scale-105">
              2
            </div>
            <div className="max-w-[900px] text-left">
              <h3 className="font-ppagrandir text-[#faf8f3] mb-4 text-3xl font-light" >
                Tamper-Proof Digital Identity
              </h3>
              <p className="text-base leading-relaxed text-[#cccccc] max-w-[600px] mb-8">
                A proprietary NFC chip is discreetly attached—tracking location, temperature, and
                any tampering attempts. Your asset's digital twin is born.
              </p>
              <img 
                src="https://storage.googleapis.com/forge-sites/4799e5067a21e51285cc3931c6f65df1471bda147458e18952434e82ec5477fb.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=2247d2ca064aa0217370696f688528bf87fc18efb89eed152e6e957ea0b43635389b91e82f4359aa3620a31411e122bff740762ee59c5b55edb3697bf8287d9cce069605976c6d780f5af6502db4b23f40fca74f83d4c5303fc608979692c741f9f759d13154a76734650bc0d3fb62372e960a2271d2e2613eff583202ef3a2fe7c2c66d2afa5a515dbf69d0e0bf126ae6e6f8803e971bacb0b35d0e083cf6d1c817ee95e8fe0a71e85f9053a14572c66b9fa19b9650ae387dd8dd6f6e675d55da3e02de319119c66dfe97f9faa2bd374015753415004ce1969ed59352a192895c82f44e2b73bd852be4cf95a008ecba79f25e3c204737fff08b4c918e9bb551" 
                alt="A close-up view of a sleek, tiny NFC smart tag embedded elegantly onto the clasp of a luxury watch, showcasing its discreet integration." 
                className="w-full max-w-[700px] aspect-video rounded-lg border border-[rgba(232,229,224,0.1)] object-cover shadow-[0_16px_48px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
              />
              <ul className="mt-6 flex flex-col gap-3 text-[#e8e5e0] text-[15px]">
                <li className="flex items-center"><i className="fas fa-check-circle text-[#1a5f4f] mr-2"></i> Aerospace-grade NFC technology</li>
                <li className="flex items-center"><i className="fas fa-check-circle text-[#1a5f4f] mr-2"></i> Continuous monitoring</li>
                <li className="flex items-center"><i className="fas fa-check-circle text-[#1a5f4f] mr-2"></i> Tamper detection</li>
              </ul>
            </div>
          </div>

          {/* Step 3 */}
          <div className="flex items-start gap-12 mb-24 relative">
            <div className="w-20 h-20 min-w-[80px] rounded-full bg-[#1a1a1a] border-[3px] border-[#8b6e4e] flex items-center justify-center text-[32px] font-semibold text-[#8b6e4e] relative z-10 shadow-[0_0_0_12px_#0a0a0a] transition-all duration-300 hover:border-[#d4a574] hover:shadow-[0_0_0_12px_#0a0a0a,0_0_32px_rgba(139,110,78,0.6)] hover:scale-105">
              3
            </div>
            <div className="max-w-[900px] text-left">
              <h3 className="font-ppagrandir text-[#faf8f3] mb-4 text-3xl font-light" >
                Immutable Record Creation
              </h3>
              <p className="text-base leading-relaxed text-[#cccccc] max-w-[600px] mb-8">
                All verification data, photos, and provenance are encrypted and minted as an NFT
                on Ethereum. Creating a permanent, unforgeable certificate of authenticity.
              </p>
              <img 
                src="https://storage.googleapis.com/forge-sites/3bc165ee40cc05733e5912f9fb0c0ea55feb72f846d588fe1b6e5d7a1514300f.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=7b587bbd68e3fe1d6ca5461603a9290a9010aad624e99e0b7ea9c83b598f2bee2d86e113d3bb5b005f868f2fb333bebdf99cacfd3c208705664dffd6d70728574768064db381c04e45b2681a61a0249eaf5b5dcc5ceaefdc98e08c578ee34f34fcdb110e4dcc26ece008c229793f84b4a1288e3a2652503ccc574db8674c88a38dd173761c7bf597e03ce5396f6a1319bc3a54f6f5bdcb302f216daea5efc9b255402abe82c3588724924dabc98cca4e9636bef1e10f649dc0beca31cf2fcc80529b115028bec34d32207b03f3b11f4742c7bb01f7e46d789f95616850b5e33a9a2dd3a33917083b28f302ce1c0c0da7853aedd978097b412117940fb5174b63" 
                alt="A dynamic 3D visualization of interconnected glowing blockchain blocks, representing the immutable record creation process on a secure network." 
                className="w-full max-w-[700px] aspect-video rounded-lg border border-[rgba(232,229,224,0.1)] object-cover shadow-[0_16px_48px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
              />
              <ul className="mt-6 flex flex-col gap-3 text-[#e8e5e0] text-[15px]">
                <li className="flex items-center"><i className="fas fa-check-circle text-[#1a5f4f] mr-2"></i> Ethereum blockchain</li>
                <li className="flex items-center"><i className="fas fa-check-circle text-[#1a5f4f] mr-2"></i> IPFS storage</li>
                <li className="flex items-center"><i className="fas fa-check-circle text-[#1a5f4f] mr-2"></i> Permanent provenance</li>
              </ul>
            </div>
          </div>

          {/* Step 4 */}
          <div className="flex items-start gap-12 mb-24 relative">
            <div className="w-20 h-20 min-w-[80px] rounded-full bg-[#1a1a1a] border-[3px] border-[#8b6e4e] flex items-center justify-center text-[32px] font-semibold text-[#8b6e4e] relative z-10 shadow-[0_0_0_12px_#0a0a0a] transition-all duration-300 hover:border-[#d4a574] hover:shadow-[0_0_0_12px_#0a0a0a,0_0_32px_rgba(139,110,78,0.6)] hover:scale-105">
              4
            </div>
            <div className="max-w-[900px] text-left">
              <h3 className="font-ppagrandir text-[#faf8f3] mb-4 text-3xl font-light" >
                Trade with Confidence
              </h3>
              <p className="text-base leading-relaxed text-[#cccccc] max-w-[600px] mb-8">
                Your authenticated asset is now tradeable—full ownership or fractional shares.
                Every future transaction adds to its immutable history.
              </p>
              <img 
                src="https://storage.googleapis.com/forge-sites/264af06b787e2e80d1d88c4779f4a9d48e1e8dd6389c06226c9e4f6b0380d898.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=2f1c4027e1d922191b22508944d3bc0f2d6d8a1a5caf79426d44c169bda8998b16b0100ad09fcb6942abac21ff22ede6a8b3fbb0f4c0c074fc95c3c349426f32332cd91b4655496bc47f44ac900db258d1be92786a5c3ce70fe63577cf142f50544cd71c5a8f0e661442f1f52ae59ba408a10ea9396c6cba8e3fd7c9f56c0022b0a51c429dee5e6a943f2f6c13bebcf71b8bf273cd798e74005d437a2212db696c04727b66a91473e994ce9d629876dcb3f68b3da1ba1c4842fd30a688db75b4f6e67d35b48ab9605b14b2f0935eb41ed92640aa77fc8db3d3e2ef05286e267c1139e31f201cee631e5a301eb99b96b24c074bbe14f2549d8a02eb7fd5bbf553" 
                alt="An elegant, minimalist digital marketplace interface displaying a luxury watch listing with clear pricing and 'Buy Now' options, set against a sophisticated dark background." 
                className="w-full max-w-[700px] aspect-video rounded-lg border border-[rgba(232,229,224,0.1)] object-cover shadow-[0_16px_48px_rgba(0,0,0,0.3)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
              />
              <ul className="mt-6 flex flex-col gap-3 text-[#e8e5e0] text-[15px]">
                <li className="flex items-center"><i className="fas fa-check-circle text-[#1a5f4f] mr-2"></i> Instant liquidity</li>
                <li className="flex items-center"><i className="fas fa-check-circle text-[#1a5f4f] mr-2"></i> Fractional ownership</li>
                <li className="flex items-center"><i className="fas fa-check-circle text-[#1a5f4f] mr-2"></i> Verified provenance transfer</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-[rgba(139,110,78,0.08)] border border-[rgba(139,110,78,0.2)] py-12 px-16 rounded-lg max-w-[800px] mx-auto mt-24 text-center text-[#faf8f3]">
          <h4 className="mb-6 text-2xl font-medium" >
            Ready to authenticate your collection?
          </h4>
          <a 
            href="#cta" 
            className="group relative h-14 px-12 rounded-sm text-sm font-semibold uppercase tracking-[0.05em] cursor-pointer inline-flex items-center justify-center no-underline overflow-hidden bg-[#8b6e4e] text-[#faf8f3] border border-[#d4a574] shadow-[0_8px_24px_rgba(139,110,78,0.3)] hover:-translate-y-px hover:shadow-[0_12px_30px_rgba(139,110,78,0.4)] active:scale-[0.98] active:bg-[#7b6245] active:shadow-[0_4px_12px_rgba(139,110,78,0.2)] transition-all duration-300 before:content-[''] before:absolute before:top-0 before:left-[-75%] before:w-1/2 before:h-full before:bg-gradient-to-r before:from-transparent before:to-[rgba(255,255,255,0.3)] before:skew-x-[-20deg] before:transition-all before:duration-600 hover:before:left-[125%]"
            
          >
            Start Verification Process
          </a>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
