import React from 'react'

const Technology = () => {
  return (
    <section className="bg-[#faf8f3] text-[#0a0a0a] pt-40 pb-40">
      <div className="w-full max-w-[1440px] mx-auto px-6 lg:px-12 xl:px-24">
        <p className="text-[#8b6e4e] mb-6 text-xs font-semibold uppercase tracking-widest text-center" style={{ fontFamily: 'ppAgrandir, sans-serif', fontWeight: 500 }}>
          Powered By
        </p>
        <h2 className="font-ppagrandir text-[#0a0a0a] text-center mb-16 text-4xl lg:text-5xl font-light" >
          Military-Grade Technology Meets Museum-Quality Care
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-[1200px] mx-auto">
          <div className="bg-white border border-[#e8e5e0] rounded-xl py-8 px-6 min-h-[380px] flex flex-col text-center hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] hover:border-[rgba(139,110,78,0.4)] transition-all duration-300">
            <div className="w-[72px] h-[72px] rounded-2xl p-4 flex items-center justify-center mx-auto mb-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)] flex-shrink-0 bg-gradient-to-br from-[#1e3a5f] to-[#2a5b8f]">
              <i className="fas fa-cubes text-white text-[40px]"></i>
            </div>
            <h5 className="text-[#0a0a0a] mb-3 text-xl font-semibold">Ethereum Blockchain</h5>
            <p className="text-[#666666] text-[15px] mb-auto">
              Every asset is minted as an ERC-721 NFT on Ethereum mainnet, creating an immutable,
              publicly verifiable record of authenticity and ownership history that can never be
              altered or erased.
            </p>
            <p className="mt-6 pt-6 border-t border-[#f0f0f0] text-[13px] font-medium text-[#8b6e4e] tracking-[0.02em]">
              Network: Ethereum Mainnet • Standard: ERC-721
            </p>
          </div>
          <div className="bg-white border border-[#e8e5e0] rounded-xl py-8 px-6 min-h-[380px] flex flex-col text-center hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] hover:border-[rgba(139,110,78,0.4)] transition-all duration-300">
            <div className="w-[72px] h-[72px] rounded-2xl p-4 flex items-center justify-center mx-auto mb-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)] flex-shrink-0 bg-gradient-to-br from-[#1a5f4f] to-[#2a8f7f]">
              <i className="fas fa-wifi text-white text-[40px]"></i>
            </div>
            <h5 className="text-[#0a0a0a] mb-3 text-xl font-semibold">Military-Grade NFC Technology</h5>
            <p className="text-[#666666] text-[15px] mb-auto">
              Proprietary tamper-evident tags using NFC and GPS tracking continuously monitor
              location, temperature, humidity, and unauthorized access attempts. Powered by solar
              micro-cells for 10+ year battery life.
            </p>
            <p className="mt-6 pt-6 border-t border-[#f0f0f0] text-[13px] font-medium text-[#8b6e4e] tracking-[0.02em]">
              Technology: NFC Type 5 • Encryption: AES-256
            </p>
          </div>
          <div className="bg-white border border-[#e8e5e0] rounded-xl py-8 px-6 min-h-[380px] flex flex-col text-center hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] hover:border-[rgba(139,110,78,0.4)] transition-all duration-300">
            <div className="w-[72px] h-[72px] rounded-2xl p-4 flex items-center justify-center mx-auto mb-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)] flex-shrink-0 bg-gradient-to-br from-[#8b1e1e] to-[#b52e2e]">
              <i className="fas fa-brain text-white text-[40px]"></i>
            </div>
            <h5 className="text-[#0a0a0a] mb-3 text-xl font-semibold">Machine Learning Authentication</h5>
            <p className="text-[#666666] text-[15px] mb-auto">
              Computer vision models trained on 500,000+ verified luxury items detect counterfeits
              with 99.9% accuracy. Analyzes micro-details invisible to the human eye—tool marks,
              material composition, aging patterns.
            </p>
            <p className="mt-6 pt-6 border-t border-[#f0f0f0] text-[13px] font-medium text-[#8b6e4e] tracking-[0.02em]">
              Accuracy: 99.9% • Training Set: 500K+ items
            </p>
          </div>
          <div className="bg-white border border-[#e8e5e0] rounded-xl py-8 px-6 min-h-[380px] flex flex-col text-center hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] hover:border-[rgba(139,110,78,0.4)] transition-all duration-300">
            <div className="w-[72px] h-[72px] rounded-2xl p-4 flex items-center justify-center mx-auto mb-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)] flex-shrink-0 bg-gradient-to-br from-[#5f3a1e] to-[#8f5a2e]">
              <i className="fas fa-database text-white text-[40px]"></i>
            </div>
            <h5 className="text-[#0a0a0a] mb-3 text-xl font-semibold">IPFS & Arweave Archival</h5>
            <p className="text-[#666666] text-[15px] mb-auto">
              High-resolution imagery, authentication reports, and provenance documents stored
              permanently across distributed networks. Your asset's history can never be lost—even
              if we cease to exist.
            </p>
            <p className="mt-6 pt-6 border-t border-[#f0f0f0] text-[13px] font-medium text-[#8b6e4e] tracking-[0.02em]">
              Storage: IPFS + Arweave • Redundancy: 1000+ nodes
            </p>
          </div>
          <div className="bg-white border border-[#e8e5e0] rounded-xl py-8 px-6 min-h-[380px] flex flex-col text-center hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] hover:border-[rgba(139,110,78,0.4)] transition-all duration-300">
            <div className="w-[72px] h-[72px] rounded-2xl p-4 flex items-center justify-center mx-auto mb-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)] flex-shrink-0 bg-gradient-to-br from-[#3a1e5f] to-[#5a2e8f]">
              <i className="fas fa-shield-alt text-white text-[40px]"></i>
            </div>
            <h5 className="text-[#0a0a0a] mb-3 text-xl font-semibold">Instant Insurance Quotes</h5>
            <p className="text-[#666666] text-[15px] mb-auto">
              Real-time valuation data and verified condition reports enable instant coverage
              quotes from Lloyd's of London and other tier-1 carriers. Your asset's blockchain
              history reduces premiums by up to 30%.
            </p>
            <p className="mt-6 pt-6 border-t border-[#f0f0f0] text-[13px] font-medium text-[#8b6e4e] tracking-[0.02em]">
              Partners: Lloyd's, Chubb • Discount: Up to 30%
            </p>
          </div>
          <div className="bg-white border border-[#e8e5e0] rounded-xl py-8 px-6 min-h-[380px] flex flex-col text-center hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.1)] hover:border-[rgba(139,110,78,0.4)] transition-all duration-300">
            <div className="w-[72px] h-[72px] rounded-2xl p-4 flex items-center justify-center mx-auto mb-6 shadow-[0_8px_24px_rgba(0,0,0,0.2)] flex-shrink-0 bg-gradient-to-br from-[#1e5f5f] to-[#2e8f8f]">
              <i className="fas fa-lock text-white text-[40px]"></i>
            </div>
            <h5 className="text-[#0a0a0a] mb-3 text-xl font-semibold">Bank-Grade Security</h5>
            <p className="text-[#666666] text-[15px] mb-auto">
              Assets requiring multi-signature approval for transfers. Private keys stored in
              HSM-secured cold wallets. SOC 2 Type II certified infrastructure with continuous
              penetration testing.
            </p>
            <p className="mt-6 pt-6 border-t border-[#f0f0f0] text-[13px] font-medium text-[#8b6e4e] tracking-[0.02em]">
              Certification: SOC 2 Type II • Audits: Quarterly
            </p>
          </div>
        </div>
        <div className="mt-24 text-center">
          <p className="text-[#999999] mb-6 text-sm">Powered by industry leaders</p>
          <div className="flex justify-center flex-wrap gap-12">
            <img 
              src="https://storage.googleapis.com/forge-sites/7d9794adbe2f6f1cf8bf358dd4d92478e99c3c62dbac6feeea54ec50caaedbfe.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032649Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=5eaa3e3e0a8b3d43df7f0d6232898e0cb0dbfde13d65214210bd1a8c1fc15f52e96586c1fb65468cf32629616c9369e6c74c783c11d89d9437e9a9993c3f5a3d049b1dafd5c664e5ffea9c9dc59bdc76ad526475a5691c5067952907d76f33c50a2a41fb930a232cf9ecc45cde27328e10895311ec8662ac331866d68578fdf237941a1e34c27baa02975996d198f45f5753df4f1f47c5507b5997c91a0ae515643687a067d2fc1dec82191b0376cdae9d517f22443bd91fa4b53475a53a38af5a50f9e69fd5cf285db3b1e416503d3792892f8a965fddc5a36776a851d88754542c3749af4f3bececa2930f4f4ed7eaa3545295ecef30e499dce3871a68bd77" 
              alt="Ethereum Foundation logo"
              className="h-10 max-w-[100px] grayscale opacity-50 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:scale-105"
            />
            <img 
              src="https://storage.googleapis.com/forge-sites/44cd27c1c8717e601cf9d7b4fddacf51f96b3340148ae0213cc1d10491dedb76.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=44bd54fb8f60f4c2f127c670fa0fd01395cface60b6faded99c0d7353ed28ab7c6aa8e92adbd34fb792f6af6c6dffd7da2ce0846d67ae889fbf43b0011d72ac8461642c2394db1a1b48fe778b7c3738dfa5dd6080eeab0ec8c5d1d641423281991d83ebe47f4fac9814d86cd9ca77d31d9c522ec1fe1e9e4223b0d3aac13c5b0339b54b58c23a1d8ac1d5fc572dc7d200fff38bebb262e98bff9aa0c2a421a67e683bce89b576efb5bf2ad01e49f65fcccba64c94d9cddbb206b14d11c532cc7920d875cf6375e8d539ab2d45604e9c8fa08e6b0fd6671cc8ac96bac407eafb0cb8534f8c5ae50a5bea1a1fb78992f0057111057e627b841c804dcbf66723411" 
              alt="Chainlink logo"
              className="h-10 max-w-[100px] grayscale opacity-50 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:scale-105"
            />
            <img 
              src="https://storage.googleapis.com/forge-sites/8e1124650f2b5fa0f50d18fcdb9bece48ef6a2b1ddec2121fcd2b3a28a5bc420.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032648Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=5081f53375664870bcdba60f33d5551c158122667d51fccdd00f96f59296970e533c1b292a23504d7dba3e5b241a3403c38927a3e938c7a82d589d9c3e995544d0fd43d5b0fe427f5a031c79f54d759b286ba5d1e995cf0174b34ea5884f217573816cb5c20bd09cc5b458c013bc199fc170f67ceb2c0f2059c2e52d4dc3ee2d9711cbadf5630f7877949a1ac85c1ea24699eb9ed60a1e657aef2afac5a3b3be411820e5e43ec633fcd12c583d3c4ad93f6114d44c4e0935b3abcf63d60b7b94f3721bbe4930f368cca545a0c2743cfd2b23945f3dc03316ece01a1c5850029cbace4ccf5174cab9e0659ffd41d527f2e46c2b773309c840d7a714d092bf5dca" 
              alt="Amazon Web Services logo"
              className="h-10 max-w-[100px] grayscale opacity-50 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:scale-105"
            />
            <img 
              src="https://storage.googleapis.com/forge-sites/27161ace62223ecc92c6cfb20406edc8ff30ef1d6065e27a78542175c8486479.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032649Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=2155119a58ff9fdcc337b5e87d90eecf865e2e1836b85179314259e07ef07a60cb48a9453736edd82764c117c15395a2b2cab4cb31c4d538931f0ba6822144b13eec2e6d25c69869c0cc4a7990771c3324b2c2f0e805f033745a9b4dafdb95ac9ed6ebc5b0fe65e7917328a319cf416d73185d37f3a83b670307c112b105c5909b3901aa601dee04f8acd2cd83d572fb9fe1d43148935d91e5ef32d8e633569dda7db15f6815cd145750fa21b4caf9d426d48b223ed97c47332a49d6a9be4c58969c53cf8a6e6656eb73c0249c181fc147a4306f9c7b171ebcb223a24f1dbf1a347ff5ff016c77a170e679ac47466c876a419f57838b20b8a0a8c88ca6f7692c" 
              alt="Arweave logo"
              className="h-10 max-w-[100px] grayscale opacity-50 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:scale-105"
            />
            <img 
              src="https://storage.googleapis.com/forge-sites/45f1ffa5822716235081e93a63bcb33e3bb99c6c93611a066b4b6de4d7533e23.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032649Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=49808bdae7f832f26c42c771c61f6a69d43e9a93efe294cb2e2a2facf1e486859e0ff5c00c10650229713524c92158a710d964c6289865da7ceb17b5a17375153adb2aa84daa0af454dcc1e137b9a3403a21f14404871099ab7673b89bbe901c9f48eb77720ab6dd6a8f3595250f152b823b8f9f8147faf984c85433865d776272824e4e7004442b22dd4964623d8f5653271b075e6899bfdc3f76d6204640c27f763bf434803bfb9d8b0bbdeff3243ad74dfc3a9a257604e3d760c6e1ff9775e263a4bda97289fc06b3a1e8f34dd0227aacb7fced3859ef86536a8301961333bacc6667ffc9903db0a29492af2156a4505bdc48143fdb4abbfa7850e7a8d3b4" 
              alt="Ledger hardware wallet logo"
              className="h-10 max-w-[100px] grayscale opacity-50 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:scale-105"
            />
            <img 
              src="https://storage.googleapis.com/forge-sites/2b7b020913abf0da90abc8649e2912a7b946334e106fffb7ac93812bfa596ad1.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032649Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=2b8808f4727d7523afcc86530426330443fdfe83cea04bd3f869b154f9c1ac00c3662f1ea65f9246fb387560fb1176b161384a52733f0ac3f914b6381667d1c6296f4f3ad46d67c54e655ba9b3a0339c6e7a125037e216ce05d9b0ed19c7c70a90e85c52e560c3b04247150d7a86c570cfdf05983d097b07de08de3a795b65c18dd896572a2a27be42b4bf6dd85cb9cc3746e8941ac8c2b97202b09dbd87e925b809f9bf8ea8434d20ff11ebd0cc53894fda1f6c8fbb9fb2189eee38caed8e82e71f761f506f510902054997a631d77e859b78d15a0ae6f0260f1a1c24c28c1493691e5d2f59c2925b111ae067ce544031f35ad5f3a163c0befdf7c58f5f8095" 
              alt="OpenZeppelin logo"
              className="h-10 max-w-[100px] grayscale opacity-50 transition-all duration-300 hover:grayscale-0 hover:opacity-100 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Technology
