'use client'

import React from 'react'

const CTA = () => {
  return (
    <section 
      className="relative overflow-hidden text-center"
      id="cta"
      style={{
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #2a1810 100%)'
      }}
    >
      {/* Noise Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'%3E%3C/feTurbulence%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(https://storage.googleapis.com/forge-sites/e451e69784ec923d880dc9df66320128ebc2c784731508dfcc69eec921772393.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032650Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=7a003ff6ab9ad10cfbe247257d8da35daaecd8654301e419e405af46a550246ca557fa66967db1a60d83bddf6962216745be2e0ff3f0e9d1dfe1f9de6f0cfc40beef96bd81b39ef170e00f03b40135c592278d7eb495679fdf3781ee60246a2e7d8cea562f72802c2e0e5d67f0bd9dd23a01af875f7c818881b895800297c9a65a4ee461f7ad1bbb6f1e72095e2cbc9a8633a707bb90f5e0c3aaa810fbdcd387ba0e45eb74f1b9c9697e6ddcaf9a1dfdc29b379a50868644bb78c8aa2bc5a8bd06a85cd596b12104a034afac8501c150166ce3ea7fa25614bc376cf5b1c1f5c46140b6732100be9e1f79ed8a4001a68f52749034788b862cd733f180d64c97b9)'%3E%3C/rect%3E%3C/svg%3E")`,
          backgroundSize: '100px',
          opacity: 0.05
        }}
      />
      
      {/* Floating Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg 
          fill="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg" 
          className="absolute opacity-[0.03] text-[#8b6e4e] w-20 h-20"
          style={{
            top: '10%',
            left: '15%',
            animation: 'rotate-float 15s infinite ease-in-out alternate',
            animationDelay: '0s'
          }}
        >
          <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.148L20 8.049V15.95L12 19.852L4 15.95V8.049L12 4.148ZM12 9.4L18 12.3L12 15.2L6 12.3L12 9.4Z"></path>
        </svg>
        <svg 
          fill="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg" 
          className="absolute opacity-[0.03] text-[#8b6e4e] w-[120px] h-[120px]"
          style={{
            bottom: '20%',
            right: '10%',
            animation: 'rotate-float 15s infinite ease-in-out alternate',
            animationDelay: '2s'
          }}
        >
          <circle cx="12" cy="12" r="10"></circle>
          <path d="M12 2L12 22M2 12L22 12M5.636 5.636L18.364 18.364M5.636 18.364L18.364 5.636"></path>
        </svg>
        <svg 
          fill="currentColor" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg" 
          className="absolute opacity-[0.03] text-[#8b6e4e] w-[60px] h-[60px]"
          style={{
            top: '40%',
            left: '30%',
            animation: 'rotate-float 15s infinite ease-in-out alternate',
            animationDelay: '4s'
          }}
        >
          <path d="M12 2L2 7V17L12 22L22 17V7L12 2ZM12 4.148L20 8.049V15.95L12 19.852L4 15.95V8.049L12 4.148ZM12 9.4L18 12.3L12 15.2L6 12.3L12 9.4Z"></path>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-1 max-w-[900px] mx-auto text-[#faf8f3] pt-40 pb-40 px-6 lg:px-12 xl:px-24">
        <span className="inline-block bg-[rgba(139,110,78,0.15)] border border-[rgba(139,110,78,0.3)] text-[#d4a574] py-2.5 px-5 rounded-3xl mb-8 tracking-widest text-xs font-semibold uppercase" style={{ fontFamily: 'ppAgrandir, sans-serif', fontWeight: 500 }}>
          Launching Soon
        </span>
        <h1 className="text-[64px] leading-[1.1] tracking-[-0.02em] font-light mb-6" style={{ fontFamily: 'var(--font-playfair), serif' }}>
          Ready to Authenticate Your Collection?
        </h1>
        <p className="text-[#e8e5e0] max-w-[650px] mx-auto mb-12 text-lg leading-relaxed">
          Join leading collectors, institutions, and investors securing luxury assets with
          blockchain verification.
        </p>
        <div className="flex justify-center gap-6 flex-wrap mb-6">
          <a 
            href="#" 
            className="inline-flex h-16 px-12 rounded-sm text-sm font-semibold uppercase tracking-[0.05em] cursor-pointer items-center justify-center no-underline overflow-hidden bg-[#8b6e4e] text-[#faf8f3] border border-[#d4a574] shadow-[0_8px_32px_rgba(139,110,78,0.4)] hover:shadow-[0_12px_40px_rgba(139,110,78,0.6)] hover:-translate-y-px transition-all duration-300"
            style={{ fontFamily: 'ppAgrandir, sans-serif', fontWeight: 500 }}
          >
            Get Early Access <i className="fas fa-arrow-right ml-2"></i>
          </a>
          <a 
            href="#" 
            className="inline-flex h-16 px-12 rounded-sm text-sm font-semibold uppercase tracking-[0.05em] cursor-pointer items-center justify-center no-underline bg-transparent border border-[#e8e5e0] text-[#faf8f3] hover:bg-[#1a1a1a] hover:border-[#8b6e4e] hover:-translate-y-px hover:shadow-[0_4px_8px_rgba(0,0,0,0.1)] transition-all duration-300"
            style={{ fontFamily: 'ppAgrandir, sans-serif', fontWeight: 500 }}
          >
            Request Authentication
          </a>
        </div>
        <div className="flex justify-center gap-6 mt-8 flex-wrap">
          <span className="text-[13px] text-[#999999] flex items-center gap-1.5">
            <i className="fas fa-check text-[#1a5f4f]"></i> No credit card required
          </span>
          <span className="text-[13px] text-[#999999] flex items-center gap-1.5">
            <i className="fas fa-check text-[#1a5f4f]"></i> First authentication free
          </span>
          <span className="text-[13px] text-[#999999] flex items-center gap-1.5">
            <i className="fas fa-check text-[#1a5f4f]"></i> White-glove service
          </span>
        </div>

        {/* Email Signup */}
        <div className="max-w-[500px] mx-auto mt-12">
          <form 
            className="flex h-16 border border-[rgba(232,229,224,0.15)] rounded-[32px] bg-[rgba(250,248,243,0.08)] py-1 px-1 pl-6"
            id="email-signup-form"
          >
            <input 
              type="email" 
              placeholder="Enter your email for early access" 
              aria-label="Enter your email"
              className="flex-1 bg-transparent border-none text-[#faf8f3] text-base outline-none placeholder:text-[#666666]"
            />
            <button 
              type="submit"
              className="h-12 px-8 rounded-3xl bg-[#8b6e4e] text-[#faf8f3] text-sm font-semibold border-none cursor-pointer hover:bg-[#d4a574] transition-colors duration-300"
            >
              Join Waitlist
            </button>
          </form>
          <p 
            className="mt-4 text-[#1a5f4f] text-sm opacity-0 h-0 overflow-hidden transition-all duration-300"
            id="signup-success-message"
          >
            <i className="fas fa-check-circle"></i> You're on the list! Check your email for next
            steps.
          </p>
        </div>

        {/* Social Proof */}
        <div className="mt-16">
          <p className="text-[#666666] mb-6 text-sm">Trusted by collectors worldwide</p>
          <div className="flex justify-center flex-wrap gap-12">
            <img 
              src="https://storage.googleapis.com/forge-sites/4e02afafa6eaa3c771ea90bbb5ed2c8aa80d0c9a6f6a005e98cd5e3abe1fd928.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032649Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=17d5f1c9864e8f2e534a27d07e62ae1ad907f7b4e49353481b91723746d44a82fda4d7be4e06e7e4cff756b56398959cd96eced2a0fc7af95bc8958091bad1cb58508f1975b3750b275d26352aab12d302c476ea72d81dfbcbf56bb28f9706ab8f65b183edfced1aa2fdbf0b0c9f5889adcd35ac251d444f41eed7b3c1e66f7d49fc7457e39e2f13f9f05e7d28a610efbe5d0cb4513efc36c5c2808868b697355b67454428ff4eb4e832c8d5d82efe8481873339dcdd9a1678d3c7dccf59e2a02e7d4bc097e765c7ad192f9936ef6e3b711ecbb4778c97c16a4d7bee2cd4ab9f63f2ca52e71d099f66274fd17b4b5ceaf058968c391c62c686e1ac358bf69d60" 
              alt="Art Basel logo"
              className="h-10 max-w-[100px] grayscale opacity-30"
            />
            <img 
              src="https://storage.googleapis.com/forge-sites/89f75d34f6916d7e9413dbaef003f746bf2daa0da10fd8ed3380c132f09bbd25.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032650Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=30dd10dc211a418726b8dd5e18bd6fd5d3ecfe33c24c19909178b09e7047b76cc2234ce7cbcd76a377a2145645cadc5cef18461d07848cc02752d4cd5a0d98805643571f9e79dc1aacd4537a73ef436b2d2dd175b5b2a0b56b62a8fca3018d54fe89202bdffb73ff604af2688fca13daa82d97aeaf40c2fa8cc9ef8d1dc8df2e451256ec225523b38396af57dc3e09aebb0fcfd5f251044bdc43d0694f3afb43d16de9eca4ab7e3c65581039fcc40a6c37117412bbc72e944d75b4c36b4a7650e3059a9e748058b0c7014d82ad354659deb925f7e14e28b797733d1edca3596b3c72c50479d347fb33d650aa10f278918ae9ffe2a5273657e1ec344ccce4b491" 
              alt="Interpol Art Crime Unit logo"
              className="h-10 max-w-[100px] grayscale opacity-30"
            />
            <img 
              src="https://storage.googleapis.com/forge-sites/0eb8a8387e2284e1bd6721634bba4c0a384acc10e341e8c286a487f7da274ad7.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032650Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=83f39002cd3e149f7d132e1691d6f84885dfd79a11cee7bfbaa138fd5abffeff774abba4ed7dcf7aace630398ff8e0e61e27ff3153ad90c1d6cddb8b16c396ebba306539c77a54996bbac07efbf44ffe806647a950c074e06a461b84e373cc23c90b8d234e52b4765bc968f2e197ac09d5f2cdf5facf54cd09630b4eb78b1a5041a7eb1534d459b22102bc1b1a316296c263e1974200fe8d1e9e7fabebd56b62debe831c5fd4f1a2fc2b168d4409c0e16643731bfc9d10d75bb6dc22b4890113642515436d44b80c0b6665db255ff7eff9d70c148b2e5bad5953c248200e32ebf8b4e805425f7a15b5e366216b237285baebf2f69671e56e1c4fce0a7c059998" 
              alt="Luxury Institute logo"
              className="h-10 max-w-[100px] grayscale opacity-30"
            />
            <img 
              src="https://storage.googleapis.com/forge-sites/a89ba05742c9a7fed24edfc2e6050adc56b5f6301a62b81656d132eab248366d.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032650Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=6b2af95626ce1ac9e510035b9ab4ae11705e44b6af3c5f76c8001a574067cf73a46677cdb6db28ad9b36e91e7206059b96effe230ea430cb9c2d4bea6bc04d50032ba3385cee22cd17464522406571eb86d979fbf27494a03b7649abf1bcda4e7fb8ddb43e84f21d63141207892f37aa4534b8cc9fc917c9325c16e33a37704e2c34ab1eb0144e7842bafbdcf79d547056226c0afa8f9cc1850bbec2e79e1ad43f08cd52cffe9b7ace39afa9655951519ce365eca62e07c571cdc406ccaae78cca4867d3882de56b7b7c6ac6220e7e2a4e42f0dd9bc20ef35edec9f61dc2e035cf9c030a811c285a66618d57ea4703365e80ee45732335dc97753c2493f75e74" 
              alt="Bloomberg logo"
              className="h-10 max-w-[100px] grayscale opacity-30"
            />
            <img 
              src="https://storage.googleapis.com/forge-sites/796540a5f308478814005d100652d37779102b9e61f3ff05b397f7cf401de1d8.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&X-Goog-Date=20251119T032650Z&X-Goog-Expires=86400&X-Goog-SignedHeaders=host&response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&X-Goog-Signature=52bff5deb7f04e099c81516190e5820970a7e2e77ee27109da27307ebec221af97e105b0bc5a32ad6459334480022610f72bd7f6eec779efb3730ac3e82bac7914662ae9df0a3b07fc7578496112f35cefd2aa17a56c9b013ce3462c4be9d841d448184dc47ce0f63a04597788894afb08547d0b1b4be56feb7067ae27e1e9b6351fcc325833d5edd04790ca567f5b4c9788088d2baf771c275d666c1a14779c457b300adb1c206dee0ec53f83bae9e561f543bc6b85a0a4957c5a0f4756286b1078000eecff76e166f11644456c4719b3427656c324bb929d7c14abadcc1a2fb2f81a1058f38b406c86270b042e6a96296b32bebb45bc6ade965de3e46d5d99" 
              alt="Forbes logo"
              className="h-10 max-w-[100px] grayscale opacity-30"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
