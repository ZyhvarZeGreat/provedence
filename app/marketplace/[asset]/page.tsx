import React from 'react'
import './verification.css'
const page = () => {
  return (
    <div className="content-wrapper">
    <div className="breadcrumb">
        <a href="#" className="back-button">
            <i className="fas fa-arrow-left"></i>
            Back to Marketplace
        </a>
        <a href="#">Home</a>
        <span>/</span>
        <a href="#">Marketplace</a>
        <span>/</span>
        <a href="#">Watches</a>
        <span>/</span>
        <a href="#">Rolex</a>
        <span>/</span>
        <span className="active">Submariner 116610LN</span>
    </div>

    <div className="main-layout">
        <div className="gallery-section">
            <div className="main-image-container">
                <img src="https://storage.googleapis.com/forge-sites/fb7d1b2ea3cbbe37d80cf761a1cafefacc4eb2aafe7907b3909223e6c328728a.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034930Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=287e9b571586e3ff4f29155233ba3195b65a524ce381ffb0e6210017d60239579cfd62458c02edd042478f1196e1e6f797b37f10f5f458f90256b5b145b0b06fbd7037e612d800aa64d0d2a99e29faf351ddf1cabacdd71c22aab118636c15d428275eb5c5df0d63f9bdbacce36f457a5c12ed02453a7e26bb69e2dcf2771731dd61ec005e1a2aa19216946ead1853ae5fd62605bda8333b60ca177839dcab51260f94db9073325b79f9fc213c4d482b0d0812e88c3df007e034517e9476ae2906bc3510bcd60a798f202669fdbc37add247c55fa1d4d18bdf7aa32c0899b8db8c8a07d65a47fa4bff95590c91d98a632c8aefe510b90783c44077578c96be3c" alt="Rolex Submariner Date 116610LN - Black dial, black ceramic bezel, stainless steel case and bracelet, luxury dive watch on dark background" />
                
                <div className="badge badge-verified">
                    <i className="fas fa-shield-check"></i>
                    VERIFIED AUTHENTIC
                </div>
                
                <div className="badge badge-blockchain">
                    <i className="fas fa-cube"></i>
                    ON-CHAIN VERIFIED
                </div>
                
                <div className="badge badge-iot">
                    <i className="fas fa-wave-square"></i>
                    LIVE TRACKING
                </div>
                
                <button className="btn-360">
                    <i className="fas fa-arrows-rotate"></i>
                </button>
                
                <div className="image-counter">
                    <button className="counter-btn">
                        <i className="fas fa-chevron-left"></i>
                    </button>
                    <span className="counter-text">1 / 8</span>
                    <button className="counter-btn">
                        <i className="fas fa-chevron-right"></i>
                    </button>
                </div>
            </div>

            <div className="thumbnail-gallery">
                <div className="thumbnail active">
                    <img src="https://storage.googleapis.com/forge-sites/e0d164e9fdd6dc97c488313d0602847da7284ef76efc14a2efda97d892f1a5b0.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034930Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=97d80cc07ca85895dac052ce721dbcd80e6852ac20871d6bdee2a9dc4d27e0cb0ca4efb56f5bcf69991cabdd1cd3da103186124ffacd44e19c7407833c2ee636f20045b403eda01a741977abb0b1b416855d9d82079d7685769c729fad0c4b5186a92f977d16bc84f912209a8efa6958a9e562bb021563e886a4e91f733d98e1bcb5d740b54bff4a07f746c4019b8baaaf3758f3fe9f011b5515ef8106f641a00df40e3fac8cb67eff1e91ad728faba3ee673cea8021ac61712773bca97b2fc68768c7952c3bbe592325d73c2d27f6ea62572d9cf0ee5b95db386ded3abfa586e920dd9ec6f8dac0bfcf714eaa9b56ddad4798b22793cc129a88b1922ab35b5b" alt="Main view of Rolex Submariner" />
                </div>
                <div className="thumbnail">
                    <img src="https://storage.googleapis.com/forge-sites/68da6f7ebf67cefa8c712eb9a80f829644047f1746335a27e310aaa7e8c7df6f.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034930Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=7e3fd6c8bc40c146ef2b6407436cae985496e932e59d09b380e751c92bd70c213a71aa80396ad721e8f6de737e8962b99a5cc8ff66823570df8a688285dd63b38427bbe5fb721048bb9c49aca170814857c422bda663e42dabaae0299a1e3b67f4c4545f874984dd513b8201ea508deea9ec9cd3f9550bcc85366905de1c86ceb5dfd783714943fc63d57702fc2284c29ed45e76b75a03fc25b866446e50cf327f4564c96eb9fcb4b917b26da79a3ae00b85e7cd9a7657add384f96b4182f6db200ba22726fad28d69c2259987cdf4baee44b60d47ff240ae3cb52b7d5cb64a305593c3e1347463763d72069a2dc2b15679993ccdb6486dbff0ce2c9c2c33e8a" alt="Rolex Caliber 3135 automatic movement close-up" />
                </div>
                <div className="thumbnail">
                    <img src="https://storage.googleapis.com/forge-sites/dde19bf90197469feb3212247adc7c2c8120ec8cd7df9f4fe1729a6f6dfded7b.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034930Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=69d0424854c5e02c01906cace1d5b705148d49e4d4897d53bef04cf15c8cc453f885d27be130bac63431f5fda1a246cf6fa51f5d03f47059ab2557ef9f7f983096cd5ca992ba3d7108a06b2a858bb39fa388ce510d9e66e7f2481584e7998c514d5ecb82a371a855f5c260b30a107c0af68b640b057efe4cb1c53bbdacbb52bfb77d17083a1e9454eedf4a70d2d71b3144bfc1bc8c2fa819b8e0277ea25d054fc18580a7f08377144c9aedb017a0e567a751272a2a82812c4d93b93a54aa796677cc3647e2053e61365a200ac86fe191b612c96d476224387bae6c8072e3d49974ff997c671b59f716ba280b2218119987e150bd3609c2e2c6128e83dbfeee29" alt="Rolex case back with serial number engraving" />
                </div>
                <div className="thumbnail">
                    <img src="https://storage.googleapis.com/forge-sites/bab422451931936af520229a87321ea15161a90dfbb1e49730aa8d46ef398e15.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034930Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=697baa7fb7f2033be4574cc92df1313cf8a3d72c001c2c97366319f5eb459343ece35719ba6c10b9e73f7a2b3e052860f41217f3ed4e21e0d437bbe0f4a69f30b78683aac17375de8e7db8b4c53bfb1454065de328e84fd7ec367122de0db73c83a5f2f47e5d7227d8d6a7d67ca280fd12879c85f8e9101e85c71d41c27236bfc7cbdbec32d2c71d9537d12feea5fdcb43d6124fc2e21b013b2099e01cdd3e40e091b24e64d34d49792bd6203ea90672634acd1c62d74ac2e144e488ccf2e8537f4a71041b45acfc402233a0509c31c7e5c32b4709371fefd80828e41355e974269709849908fbd29e5b4cc5901c83fb2858b7a5b6c369d13d6620f089bc8fae" alt="Black dial with Mercedes hands and luminous hour markers" />
                </div>
                <div className="thumbnail">
                    <img src="https://storage.googleapis.com/forge-sites/2c0d8ddec21e07cc668934160db59cd39ad5e8e0b7f0184e6f3199a167dc5b7a.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034930Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=4851541918169a6c027f6f24ac382984129b772a719487d7065deae5dd4f80465038f19046baf6a1c8d8f21889091636d932f7fed38a06b6882f8269f9ef7430a6da168e4c491e2aeaa03d1e1e314c05676edae14d6137d112ec7a866fdb51dcf5739639f4b4d65fe3b242d27e3d29de82784a329cacdc5dc93ef3e4d6a11b4f0f6d5964494d880d5c879fac33ad037c2c81c47fa5b8324ea2c66c1df477b641a1331d115881e04b9e312483162830bd5a624025015b75e1cac1847fb167e06aeb7600ae7b8952c514e9543e02d7bdc9c0598f9f9ca651a54cde41add94a8898e75225ee6c32e4ceede579c162d3fdf6de8a4b0b048be014c4db694d7b2d0c48" alt="Oyster bracelet with Glidelock extension system" />
                </div>
                <div className="thumbnail">
                    <img src="https://storage.googleapis.com/forge-sites/0e5c76b8db994652f7933f9137d3c8a4d2a517665a9ca1e0e246a1356c98d53d.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034930Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=057c403a8eb2959e1dd604aff93157cd2c8dc8c311cd4d7e8c77d5e0b365f6a49597c280bf41e74954644b142911963755ca6c6d347dbbcdee031f35cccbdc6222e92f6e208c3a2fd06649948c47adfb09cc4de07dcd9d40b94f0853b7360609bea376105d22bb17ed68cd2eabddda2669bbb375ecded005384c99b14389ab3901c8f61b0cb6cb85c3a437e0e0c138a3021cec0c324993ed837650af526ad2e22cd3e1eeab3938bb5aff56aba1c493c26c5ec2eda16fac33714accfb8539d422056c308d6b54d066ae251c71f9f511fc00525c28fa2c159e55aaecdbef4deefdc86d4cf25398e93d57b1b32e24e283c5dd5ca11bacbedbd01394f7675801274c" alt="Rolex green presentation box with warranty card and papers" />
                </div>
                <div className="thumbnail">
                    <img src="https://storage.googleapis.com/forge-sites/74ab9018ff98653119c04080ad177b10e971aa86e927a82048f2d472495eee0a.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034931Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=74f0ca158d6288aaf883cd722d325e9e715a93f85b1291f67fed201b6527d04736fbbf4fc7e623931ad8100af0bd8070423f17b9f255df671e5ee2a698ad83e9a049f477fe827cfec3c1e7c726dd6098ef214ce5edbdc32f38ec4246a5de865e31c47435257a9f0945252aade53c21043cd7484966b2dfc73b1ce0dd903f845c308019621bdf9fad4d8c6e761bd18db662f9703bd4723896f7cc206b210ef0da7031e4de7bfdbac8c141919eb9e02f64584b5d8c94dede995b6445edcf8eb341c13d2bd1cc57ad35ae4af814ca12a60cec9ea015b03f1e2f3ea3faa980ea1b754fb2e4ed4015e1b814bfe1e61225daa45f660eec4866cf840806465c3737ba53" alt="Chromalight lume glowing blue-green in darkness" />
                </div>
                <div className="thumbnail">
                    <img src="https://storage.googleapis.com/forge-sites/f3e960162d4ff029a5fa32fee71adc9348dc423f67d5b587bc27ffcd4200cd2b.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034931Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=8e96887ed2e1ae4a9d017ab1640c92ff2fec4cf8af0571084910bf76a5d25f419b2717a06ecb60e386824c25b4e62636e103494de932f2f9387236fdad078927ccad5c296480e222b901c72dc31fbab020bb6428eb05942a9e8f3909be82db6f039bd65dc9cfdfeba56d3a69b1fa133b3b9e2f87e6c68e7268ecc8c5002743f4b9c74ba2ff698734eeb2d308474caf14d6c66ecaa4e78ea45c03d23ed59dc68ee771d78bdfdba12d2b148e55db1a1179348d374baf6ed1ed015f7bff4a85d16aa5c49790f000719b887273516bd2ef8d94e0e1b8d033ad7a007129890d19db908953f80ff751c083775cebccbf70b704a510842f44633b2477fad7fc7fc1b4e1" alt="Authentication certificate and warranty card" />
                </div>
            </div>

            <div className="action-buttons">
                <button className="action-btn">
                    <i className="fas fa-share-nodes"></i>
                    Share
                </button>
                <button className="action-btn">
                    <i className="fas fa-heart"></i>
                    Save
                </button>
                <button className="action-btn">
                    <i className="fas fa-arrows-left-right"></i>
                    Compare
                </button>
                <button className="action-btn">
                    <i className="fas fa-flag"></i>
                    Report
                </button>
            </div>
        </div>

        <div className="details-section">
            <span className="category-badge">LUXURY WATCH</span>
            
            <h1 className="asset-title">Rolex Submariner Date 116610LN</h1>
            
            <div className="brand-name">Rolex</div>
            
            <div className="asset-id">
                Ref: 116610LN
                <i className="fas fa-copy copy-icon"></i>
            </div>

            <div className="metadata-row">
                <div className="metadata-item">
                    <span className="metadata-label">Year</span>
                    <span className="metadata-value">2021</span>
                </div>
                <div className="metadata-item">
                    <span className="metadata-label">Condition</span>
                    <span className="metadata-value">Mint / Unworn</span>
                </div>
                <div className="metadata-item">
                    <span className="metadata-label">Serial</span>
                    <span className="metadata-value">V8xxxxxx</span>
                </div>
                <div className="metadata-item">
                    <span className="metadata-label">Box &amp; Papers</span>
                    <span className="metadata-value success">Complete Set</span>
                </div>
            </div>

            <div className="verification-card">
                <div className="verification-header">
                    <i className="fas fa-shield-check verification-icon"></i>
                    <span className="verification-title">Verified Authentic</span>
                    <span className="verification-date">Dec 18, 2024</span>
                </div>
                <div className="verification-grid">
                    <div className="verification-item">
                        <i className="fas fa-check"></i>
                        <span>Expert Authentication</span>
                    </div>
                    <div className="verification-item">
                        <i className="fas fa-check"></i>
                        <span>Blockchain Certified</span>
                    </div>
                    <div className="verification-item">
                        <i className="fas fa-check"></i>
                        <span>IoT Tag Active</span>
                    </div>
                    <div className="verification-item">
                        <i className="fas fa-check"></i>
                        <span>Provenance Documented</span>
                    </div>
                    <div className="verification-item">
                        <i className="fas fa-check"></i>
                        <span>Insurance Eligible</span>
                    </div>
                    <div className="verification-item">
                        <i className="fas fa-check"></i>
                        <span>Condition Verified</span>
                    </div>
                </div>
                <button className="btn-report">
                    <i className="fas fa-external-link"></i>
                    View Full Report
                </button>
            </div>

            <div className="price-section">
                <div className="price-label">Current Price</div>
                <div className="price-value">$48,500</div>
                <div className="price-includes">Includes authentication &amp; vault storage (1 year)</div>
                
                <div className="price-history">
                    <div className="price-stat">
                        <span className="price-stat-label">Original Price</span>
                        <span className="price-stat-value">$45,000</span>
                    </div>
                    <div className="price-stat">
                        <span className="price-stat-label">Appreciation</span>
                        <span className="price-stat-value positive">
                            <i className="fas fa-arrow-up"></i> +7.8%
                        </span>
                    </div>
                </div>

                <div className="sparkline">
                    <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="sparkGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%"></stop>
                                <stop offset="100%"></stop>
                            </linearGradient>
                        </defs>
                        <path d="M0,50 L40,48 L80,45 L120,40 L160,35 L200,30" stroke="#8B6E4E" stroke-width="2" fill="none"></path>
                        <path d="M0,50 L40,48 L80,45 L120,40 L160,35 L200,30 L200,60 L0,60 Z" fill="url(#sparkGradient)"></path>
                    </svg>
                </div>
            </div>

            <div className="cta-buttons">
                <button className="btn-primary">
                    <i className="fas fa-lock"></i>
                    Purchase Asset
                </button>
                <button className="btn-secondary">
                    <i className="fas fa-tag"></i>
                    Make an Offer
                </button>
            </div>

            <div className="trust-indicators">
                <div className="trust-item">
                    <i className="fas fa-check"></i>
                    Secure payment
                </div>
                <div className="trust-item">
                    <i className="fas fa-check"></i>
                    Instant verification
                </div>
                <div className="trust-item">
                    <i className="fas fa-check"></i>
                    Money-back guarantee
                </div>
                <div className="trust-item">
                    <i className="fas fa-check"></i>
                    Insured shipping
                </div>
            </div>

            <div className="payment-accordion">
                <div className="accordion-header">
                    <span className="accordion-title">Payment Options</span>
                    <i className="fas fa-chevron-down accordion-icon"></i>
                </div>
            </div>

            <div className="tabs">
                <button className="tab active">Overview</button>
                <button className="tab">Authentication</button>
                <button className="tab">Provenance</button>
                <button className="tab">Specifications</button>
                <button className="tab">Condition Report</button>
                <button className="tab">Location &amp; Storage</button>
            </div>

            <div className="tab-content active">
                <div className="overview-section">
                    <h3>About This Asset</h3>
                    <p className="overview-description">
                        The Rolex Submariner Date reference 116610LN represents the pinnacle of dive watch engineering. Introduced in 2010, this iconic timepiece features a 40mm Oyster case in 904L stainless steel, unidirectional rotating bezel with Cerachrom insert, and the legendary Caliber 3135 movement. Water-resistant to 300 meters, this watch combines technical excellence with timeless elegance.
                    </p>
                    <p className="overview-description">
                        This particular example is in mint, unworn condition with all original papers, box, and warranty card dated 2021. The watch has been authenticated by our certified Rolex specialists and carries our lifetime authenticity guarantee.
                    </p>

                    <div className="key-features">
                        <h4>Key Features</h4>
                        <div className="features-grid">
                            <div className="feature-item">
                                <i className="fas fa-check-circle"></i>
                                <span>Caliber 3135 automatic movement</span>
                            </div>
                            <div className="feature-item">
                                <i className="fas fa-check-circle"></i>
                                <span>904L stainless steel Oyster case</span>
                            </div>
                            <div className="feature-item">
                                <i className="fas fa-check-circle"></i>
                                <span>Cerachrom ceramic bezel insert</span>
                            </div>
                            <div className="feature-item">
                                <i className="fas fa-check-circle"></i>
                                <span>Triplock winding crown</span>
                            </div>
                            <div className="feature-item">
                                <i className="fas fa-check-circle"></i>
                                <span>Oyster bracelet with Glidelock</span>
                            </div>
                            <div className="feature-item">
                                <i className="fas fa-check-circle"></i>
                                <span>Superluminova hands and markers</span>
                            </div>
                            <div className="feature-item">
                                <i className="fas fa-check-circle"></i>
                                <span>Date display with Cyclops lens</span>
                            </div>
                            <div className="feature-item">
                                <i className="fas fa-check-circle"></i>
                                <span>COSC certified chronometer</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div className="related-section">
        <div className="related-header">
            <h2 className="related-title">Similar Assets You May Like</h2>
            <a href="#" className="view-all">
                View All
                <i className="fas fa-arrow-right"></i>
            </a>
        </div>

        <div className="carousel-container">
            <button className="carousel-nav prev">
                <i className="fas fa-chevron-left"></i>
            </button>
            <div className="carousel">
                <div className="carousel-card">
                    <div className="carousel-image">
                        <img src="https://storage.googleapis.com/forge-sites/56f4ef836341c199fdfd0714266ded0b68b0d6e1ff2a6ee2bbe1f19e61ac6439.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034931Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=09b4a077d643a01bf676bef1c8f2ccc543740b13f189d4dc7be7571b52e4361b4a49abe9215753105bbfd0f990f8e306f4d8287673ef7fbb63655a3a00ef7b760f35c5bddaa33f59747d39478aff571206c6c3600ac9b9c5f74f4f55dde50f79c0c2deb344bdc9dc192595cd42179a2ac9668591ee769cf264786565f1e4a708435012627a3e339393d3171fea7a9410c0b2b21ff30590aeaa8b65f23c18aa4c07a87b6878797e07e6e67890d3ff59b83dcf595f824c4dca50ccb7872aa48f2fa58d3603584596bc2cf4bfd0bf823e43a956f2321181f9b0282da092c1bfb6d48a801f805cd239db4684bf10d2669189bc94b95772586a4dca009beff037b0cf" alt="Rolex Cosmograph Daytona 116500LN white dial chronograph" />
                    </div>
                    <div className="carousel-content">
                        <span className="carousel-category">LUXURY WATCH</span>
                        <h3 className="carousel-title">Rolex Daytona 116500LN</h3>
                        <p className="carousel-brand">Rolex</p>
                        <div className="carousel-price">$52,000</div>
                    </div>
                </div>

                <div className="carousel-card">
                    <div className="carousel-image">
                        <img src="https://storage.googleapis.com/forge-sites/b115240ef6a07d05dfffd67459d3ffb5b63455238fd534c646950fe57eb6845d.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034931Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=295d407ee6de983fa007ea8fae7e02cf65f554abcf172206ee0360e90af42b77b69604784e2db1c750525adbb9f66680e2d106566218772831e419e344d1dc5136cd8ae6c95e1a175d5126f6e21116cff939a0fa16c508fa31d9f8e06a9a7d7d7e583933cdeb441797f98b02b94cf01ea66f5ed60913b67859833f348186d1562797f96f16cee3201e435214316f22464fb3ec3c10c5638785061ba615c02da037c5fc552054476ff23d5b58e4222aad52330d5ada6aee10b9752ab21afba92ea3eb38861832c87965b2ae1d032ee2be32340855c6962d8e844a7cf3c14391f887be2a9f53dcca065a6f1a3c02764d1b333ea33c9b213456c27ff361c148bdb8" alt="Rolex GMT-Master II 126710BLNR blue and black Jubilee" />
                    </div>
                    <div className="carousel-content">
                        <span className="carousel-category">LUXURY WATCH</span>
                        <h3 className="carousel-title">GMT-Master II "Batman"</h3>
                        <p className="carousel-brand">Rolex</p>
                        <div className="carousel-price">$45,900</div>
                    </div>
                </div>

                <div className="carousel-card">
                    <div className="carousel-image">
                        <img src="https://storage.googleapis.com/forge-sites/922a91eb4cb27fded9d1489ac7d23fe3d5da0b8c1749fe2a9c92b6fe878229d8.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034931Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=61aa7c247be95edc650f5f716e5a85cba909f983fac441a42c0588736895874d447ba230feb989f9c8c9c0fef81c7975062f485ba2055ecdf77454f73046dd42a1249b4e426f13f3a1d20706ba6365673ada749f910f3e0957ae062b35b22f74456d8bf70e59490797a28f3c6db56c0b8e07b0de87996168d6a4cb6da069814fae2fddd6766bc2a382a72c9fc5fbefc9e52c1344f1c2683198ee34d7b8abbd05ef56f5ab56bdb400a2cc9fa11be5db6c3a3655b781f0345d698b88fba86ffd94ef6cda0b2f1587adae4dc43b063f0d2a968667f96fe63661e21ed2bb1306d9d013357882923bdfc98c551cb0c3ea5de4a714e792668fff2d2318a43cbdf63886" alt="Rolex Sea-Dweller 126600 red text dial" />
                    </div>
                    <div className="carousel-content">
                        <span className="carousel-category">LUXURY WATCH</span>
                        <h3 className="carousel-title">Sea-Dweller 126600</h3>
                        <p className="carousel-brand">Rolex</p>
                        <div className="carousel-price">$38,500</div>
                    </div>
                </div>

                <div className="carousel-card">
                    <div className="carousel-image">
                        <img src="https://storage.googleapis.com/forge-sites/0584bd73bde202d83bf786997f1b7561a17ba9e38cc38ab3ce6dc1bbf816d4be.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T034931Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=99e78e48aa76325c6cf18c351266a38ae3a0509e76ccb5a0a5354d472197a3ad5449c6d87e15b7b4cca1aed485ba27c6688da957f9e2c636dcf1b519e99f87470009119d561843acf0037cac7a03336cdd90bb5463a798e42ec5d7bd2aa73475d55acc572e770607f854e87afe86b587046de6b2e3b9bdcce8b149e49fa87e9507ce6979d7cd880dfaff7de6a29f2e0f3dbb343cbc5fa04aa9d5c0394dba904cac255ee01870dd46a43aca447f317be854eb2ab3fc58900370c142e5d5cbe6d2fa10ecfa2c09537b648526c451994ad7846143954ec3650795fb1a2c8357064ebf0b4cb63d5c9fc591105caaaf437184683d41a489e6b2cc1d8a3b8f051200de" alt="Rolex Yacht-Master 126622 rhodium dial on Oystersteel" />
                    </div>
                    <div className="carousel-content">
                        <span className="carousel-category">LUXURY WATCH</span>
                        <h3 className="carousel-title">Yacht-Master 126622</h3>
                        <p className="carousel-brand">Rolex</p>
                        <div className="carousel-price">$42,800</div>
                    </div>
                </div>
            </div>
            <button className="carousel-nav next">
                <i className="fas fa-chevron-right"></i>
            </button>
        </div>
    </div>
</div>
  )
}

export default page