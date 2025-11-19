import React from 'react'
import './index.modules.css'
const page = () => {
  return (
    <>
       <div className="progress-bar-container">
          <div className="progress-steps">
              <div className="progress-fill"></div>
              <div className="progress-step active">
                  <div className="step-indicator">1</div>
                  <span className="step-label">Submit Asset</span>
              </div>
              <div className="progress-step">
                  <div className="step-indicator">2</div>
                  <span className="step-label">Authentication Preferences</span>
              </div>
              <div className="progress-step">
                  <div className="step-indicator">3</div>
                  <span className="step-label">Shipping Details</span>
              </div>
              <div className="progress-step">
                  <div className="step-indicator">4</div>
                  <span className="step-label">Review &amp; Payment</span>
              </div>
              <div className="progress-step">
                  <div className="step-indicator">5</div>
                  <span className="step-label">Confirmation</span>
              </div>
          </div>
      </div>
  
      {/* Main Form Container */}
      <div className="form-container">
          <div className="form-header">
              <h1 className="form-heading canela">Submit Your Asset for Authentication</h1>
              <p className="form-subheading">
                  <i className="fas fa-save"></i>
                  This should take about 5 minutes. Your progress is automatically saved.
              </p>
          </div>
  
          {/* Category Selection */}
          <div className="form-section">
              <label className="section-label">Select Asset Category</label>
              <div className="category-grid">
                  <div className="category-card selected" data-category="watches">
                      <i className="fas fa-clock category-icon"></i>
                      <div className="category-name">Watches</div>
                      <div className="category-count">1,234 verified</div>
                  </div>
                  <div className="category-card" data-category="art">
                      <i className="fas fa-palette category-icon"></i>
                      <div className="category-name">Fine Art</div>
                      <div className="category-count">567 verified</div>
                  </div>
                  <div className="category-card" data-category="jewelry">
                      <i className="fas fa-gem category-icon"></i>
                      <div className="category-name">Jewelry</div>
                      <div className="category-count">345 verified</div>
                  </div>
                  <div className="category-card" data-category="handbags">
                      <i className="fas fa-bag-shopping category-icon"></i>
                      <div className="category-name">Handbags</div>
                      <div className="category-count">178 verified</div>
                  </div>
                  <div className="category-card" data-category="sneakers">
                      <i className="fas fa-shoe-prints category-icon"></i>
                      <div className="category-name">Sneakers</div>
                      <div className="category-count">89 verified</div>
                  </div>
                  <div className="category-card" data-category="wine">
                      <i className="fas fa-wine-bottle category-icon"></i>
                      <div className="category-name">Wine</div>
                      <div className="category-count">34 verified</div>
                  </div>
                  <div className="category-card" data-category="collectibles">
                      <i className="fas fa-trophy category-icon"></i>
                      <div className="category-name">Collectibles</div>
                      <div className="category-count">156 verified</div>
                  </div>
                  <div className="category-card" data-category="vehicles">
                      <i className="fas fa-car category-icon"></i>
                      <div className="category-name">Vehicles</div>
                      <div className="category-count">23 verified</div>
                  </div>
              </div>
          </div>
  
          {/* Image Upload Section */}
          <div className="form-section">
              <div className="section-header">
                  <h2 className="section-title">Upload Photos</h2>
                  <p className="section-help">We need clear, well-lit photos from multiple angles. Minimum 6 images required.</p>
              </div>
  
              <div className="upload-requirements">
                  <i className="fas fa-info-circle"></i>
                  <div className="upload-requirements-text">
                      <strong>Pro Tip:</strong> Take photos in natural daylight with a clean background. Include close-ups of serial numbers, brand markings, and any unique identifiers. This helps our experts authenticate faster.
                  </div>
              </div>
  
              <div className="upload-grid">
                  <div>
                      <div className="upload-zone required uploaded" data-label="front">
                          <img src="https://storage.googleapis.com/forge-sites/236aeba7617b643774e187519139692be0b926f6961a4501d6d81ef4a5cacffc.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T041412Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=1ae9128342f03f32c0709f4069234f11a2ee3e736ec4e3916ab529c025087391d72d454b6297f88cf0dd20cee9434d6e0c728a32bdc4c127d0da2ba853e25b8ee7d72cafb2eb63ff640ddc069bdc86c15e5c660cd180053e358cc740b023fcc3b293da8e4d34d1358b6a5342dd8b2b47e159abc2f1a7244d710460d3afe556268f6312ad98ba9eb7eb029d486350440e77ecc87c031648107bf4926c7287ffe8537458552a7b93c15f0ec4681a56d86d0af7eb4c8c5831f33e4eda247a3c089e7d678cc776bbce4eb052b917c6a2ccc2d4c4c7db4c6abca65bf09b876459165f1f9cd35fcca0920699a11422033ee9bea494adb61a4013f2374de4c903fc9223" alt="Rolex Submariner watch front view on clean white background with clear dial details" className="upload-preview" />
                          <div className="upload-remove">
                              <i className="fas fa-times"></i>
                          </div>
                          <div className="upload-check">
                              <i className="fas fa-check"></i>
                          </div>
                      </div>
                      <div className="upload-label required">Front View</div>
                  </div>
  
                  <div>
                      <div className="upload-zone required uploaded" data-label="back">
                          <img src="https://storage.googleapis.com/forge-sites/5c223f928a03a2696d0d08afb3a8d957e2a236637010d66c71cf6430958c74fc.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T041412Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=531c8805d011b147e3b38911cbd5a9a0c9e1954756ef96fbfb5f5831359294cbc66d15f363fd5d4d5b3ad061f98c8b99304bd68b1837edcecbc5cf8d9ed86b54d81063bd33e9e69aaae9549ae9529d9a42a4b46a255b11cfaced9e16c490fed4e63c6afe521863fa35a04285cb1041fbdb335dd36ebc91983887b4ac53f7942f1759e2a665b6eae8e3353466ec8d03eb55a710c0b38cd4304117a1efb62678b9c9d84db4faba8b0c1aa68e6aa73a261deb75a32364252461152fff75e2607e25aaf032db4fd67dfd853d772ff0ebe08d6a071c584dfd24c04ea5ee11c64aaabcd5d21dafe078c3641e63fcfb95d222208c31291aed4a99f738e3accfe2de31b7" alt="Rolex Submariner watch case back showing serial number engraving in sharp detail" className="upload-preview" />
                          <div className="upload-remove">
                              <i className="fas fa-times"></i>
                          </div>
                          <div className="upload-check">
                              <i className="fas fa-check"></i>
                          </div>
                      </div>
                      <div className="upload-label required">Back View</div>
                  </div>
  
                  <div>
                      <div className="upload-zone required uploaded" data-label="serial">
                          <img src="https://storage.googleapis.com/forge-sites/d2b28cd3ba1d41311d3418c0ec56ed7701eb3accce2fd027386b20411a012f61.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T041412Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=730f3e0964a4481a127711cd06d8e333072e14538a192987a7bc6d7ec2b85c15dc55766364dc27426825e9eed6c95f6a5f2bbfd78c54fc41e60909fa31746c8ec740b0e79c06c880a16ce36dc58b85518f641b3c6ae63c5a5000cfdf5087becc7972eae2e86b1d2dcc9eefd476fa6879ef6cb6bc7c6a10e51d75dc3c902294ad2b36b321029d9ffef896739d34e75092967cbdd89ef61f4bcb59012eccd791a99f50abd127ca651236e9f3e2fd3ed4ac7af218f3d454d80ad79d15d319912d4173878c3a243290ff5b303404c0bb6b2272d070bc040ae51b3888c2bac3a0293b47e8d5afda37321b47002895915cf917fccc702a07f3914cc420bf3a0e57e5b8" alt="Macro photograph of watch serial number engraving showing clear alphanumeric characters" className="upload-preview" />
                          <div className="upload-remove">
                              <i className="fas fa-times"></i>
                          </div>
                          <div className="upload-check">
                              <i className="fas fa-check"></i>
                          </div>
                      </div>
                      <div className="upload-label required">Serial Number</div>
                  </div>
  
                  <div>
                      <div className="upload-zone" data-label="movement">
                          <i className="fas fa-cloud-upload-alt upload-icon"></i>
                          <div className="upload-text">Drag photo here</div>
                          <a href="#" className="upload-link">or click to browse</a>
                          <div className="upload-caption">Max 10MB, JPG/PNG</div>
                      </div>
                      <div className="upload-label">Movement</div>
                  </div>
  
                  <div>
                      <div className="upload-zone" data-label="case-detail">
                          <i className="fas fa-cloud-upload-alt upload-icon"></i>
                          <div className="upload-text">Drag photo here</div>
                          <a href="#" className="upload-link">or click to browse</a>
                          <div className="upload-caption">Max 10MB, JPG/PNG</div>
                      </div>
                      <div className="upload-label">Case Detail</div>
                  </div>
  
                  <div>
                      <div className="upload-zone" data-label="dial">
                          <i className="fas fa-cloud-upload-alt upload-icon"></i>
                          <div className="upload-text">Drag photo here</div>
                          <a href="#" className="upload-link">or click to browse</a>
                          <div className="upload-caption">Max 10MB, JPG/PNG</div>
                      </div>
                      <div className="upload-label">Dial Closeup</div>
                  </div>
  
                  <div>
                      <div className="upload-zone" data-label="box">
                          <i className="fas fa-cloud-upload-alt upload-icon"></i>
                          <div className="upload-text">Drag photo here</div>
                          <a href="#" className="upload-link">or click to browse</a>
                          <div className="upload-caption">Max 10MB, JPG/PNG</div>
                      </div>
                      <div className="upload-label">Box</div>
                  </div>
  
                  <div>
                      <div className="upload-zone" data-label="papers">
                          <i className="fas fa-cloud-upload-alt upload-icon"></i>
                          <div className="upload-text">Drag photo here</div>
                          <a href="#" className="upload-link">or click to browse</a>
                          <div className="upload-caption">Max 10MB, JPG/PNG</div>
                      </div>
                      <div className="upload-label">Papers</div>
                  </div>
  
                  <div>
                      <div className="upload-zone" data-label="additional">
                          <i className="fas fa-cloud-upload-alt upload-icon"></i>
                          <div className="upload-text">Drag photo here</div>
                          <a href="#" className="upload-link">or click to browse</a>
                          <div className="upload-caption">Max 10MB, JPG/PNG</div>
                      </div>
                      <div className="upload-label">Additional</div>
                  </div>
              </div>
          </div>
  
          {/* Asset Details Form */}
          <div className="form-section">
              <div className="section-header">
                  <h2 className="section-title">Asset Details</h2>
                  <p className="section-help">Provide as much information as possible to help our experts authenticate your asset.</p>
              </div>
  
              <div className="form-grid">
                  <div className="form-field">
                      <label className="field-label required">Brand/Manufacturer</label>
                      <input type="text" className="form-input" placeholder="e.g., Rolex" value="Rolex" />
                  </div>
  
                  <div className="form-field">
                      <label className="field-label required">Model/Title</label>
                      <input type="text" className="form-input" placeholder="e.g., Submariner Date" value="Submariner Date" />
                  </div>
  
                  <div className="form-field">
                      <label className="field-label required">Year</label>
                      <input type="text" className="form-input" placeholder="e.g., 2021" value="2021" />
                  </div>
  
                  <div className="form-field">
                      <label className="field-label required">
                          Serial Number
                          <i className="fas fa-question-circle help-icon" title="Find this engraved on the case between the lugs"></i>
                      </label>
                      <input type="text" className="form-input" placeholder="Enter serial number" value="V8xxxxxx" />
                      <span className="field-help">Keep last digits private for security</span>
                  </div>
  
                  <div className="form-field">
                      <label className="field-label required">Condition</label>
                      <select className="form-select">
                          <option value="">Select condition</option>
                          <option value="mint" selected>Mint / Unworn</option>
                          <option value="excellent">Excellent</option>
                          <option value="very-good">Very Good</option>
                          <option value="good">Good</option>
                          <option value="fair">Fair</option>
                      </select>
                  </div>
  
                  <div className="form-field">
                      <label className="field-label">Purchase Price (Optional)</label>
                      <input type="text" className="form-input" placeholder="$0.00" />
                      <span className="field-help">Helps with insurance valuation</span>
                  </div>
  
                  <div className="form-field full-width">
                      <label className="field-label">Additional Details</label>
                      <textarea className="form-textarea" placeholder="Tell us anything special about this item—provenance, service history, unique features, etc.">Purchased new from authorized dealer in February 2021. Never worn, still has protective stickers. Includes full box, papers, warranty card, and hang tags.</textarea>
                  </div>
  
                  <div className="form-field full-width">
                      <div className="checkbox-field">
                            <input type="checkbox" className="checkbox-input" id="papers" checked />
                          <label htmlFor="papers" className="checkbox-label">Box &amp; papers included</label>
                      </div>
                  </div>
              </div>
          </div>
  
          {/* Form Actions */}
          <div className="form-actions">
              <button className="btn-secondary">
                  <i className="fas fa-save"></i>
                  Save Draft
              </button>
              <button className="btn-primary">
                  Continue to Authentication Preferences
                  <i className="fas fa-arrow-right"></i>
              </button>
          </div>
      </div>
    </>
  )
}

export default page