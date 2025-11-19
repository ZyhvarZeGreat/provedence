import React from 'react'
import './index.modules.css'
const page = () => {
  return (
  <div className="dashboard-container">
          {/* Sidebar */}
          <aside className="sidebar">
              <nav className="sidebar-nav">
                  <div className="sidebar-section-title">Main Menu</div>
                  <a href="#" className="sidebar-nav-item active">
                      <i className="fas fa-chart-line"></i>
                      Dashboard
                  </a>
                  <a href="#" className="sidebar-nav-item">
                      <i className="fas fa-box"></i>
                      My Submissions
                      <span className="nav-badge">3</span>
                  </a>
                  <a href="#" className="sidebar-nav-item">
                      <i className="fas fa-file-alt"></i>
                      Documents
                  </a>
                  <a href="#" className="sidebar-nav-item">
                      <i className="fas fa-envelope"></i>
                      Messages
                      <span className="nav-badge">1</span>
                  </a>
                  <a href="#" className="sidebar-nav-item">
                      <i className="fas fa-user-circle"></i>
                      Account
                  </a>
              </nav>
  
              <div className="sidebar-support">
                  <h3>Need Help?</h3>
                  <p>Our authentication specialists are available 24/7 to answer your questions.</p>
                  <button className="support-chat-btn">
                      <i className="fas fa-comment-dots"></i>
                      Start Chat
                  </button>
              </div>
          </aside>
  
          {/* Main Content */}
          <main className="main-content">
              {/* Notification Banner */}
              <div className="notification-banner">
                  <div className="notification-icon">
                      <i className="fas fa-info-circle"></i>
                  </div>
                  <div className="notification-content">
                      <div className="notification-title">New Update Available</div>
                      <div className="notification-message">
                          Material testing shows 100% authentic 904L steel composition. 
                          <a href="#" className="notification-link">
                              View details
                              <i className="fas fa-arrow-right"></i>
                          </a>
                      </div>
                  </div>
              </div>
  
              {/* Page Header */}
              <div className="page-header">
                  <div className="breadcrumb">
                      <a href="#">Home</a>
                      <span className="breadcrumb-separator">/</span>
                      <a href="#">Dashboard</a>
                      <span className="breadcrumb-separator">/</span>
                      <span>Verification #DT-2024-001234</span>
                  </div>
                  <h1 className="page-title canela">Verification Status</h1>
              </div>
  
              {/* Content Grid */}
              <div className="content-grid">
                  {/* Left Column */}
                  <div className="left-column">
                      {/* Status Card */}
                      <div className="status-card">
                          <div className="status-main">
                              {/* Progress Ring */}
                              <div className="progress-ring-container">
                                  <svg className="progress-ring" width="140" height="140">
                                      <defs>
                                          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                              <stop offset="0%" stopColor="#1A5F4F"></stop>
                                              <stop offset="100%" stopColor="#2A8F7F"></stop>
                                          </linearGradient>
                                      </defs>
                                      <circle className="progress-ring-circle" cx="70" cy="70" r="62"></circle>
                                      <circle className="progress-ring-progress" cx="70" cy="70" r="62" strokeDasharray="389.557" strokeDashoffset="155.823"></circle>
                                  </svg>
                                  <div className="progress-ring-text">
                                      <div className="progress-step">3 of 5</div>
                                      <div className="progress-label">In Progress</div>
                                  </div>
                              </div>
  
                              {/* Status Info */}
                              <div className="status-info">
                                  <h2 className="status-phase">Material Testing</h2>
                                  <p className="status-description">
                                      Your Rolex Submariner is currently undergoing spectrometry analysis to verify the authenticity of the 904L stainless steel composition.
                                  </p>
                                  <div className="status-completion">
                                      <div className="completion-estimate">
                                          <strong>Expected completion:</strong> Dec 20, 2024 at 2:30 PM
                                      </div>
                                      <div className="countdown-timer">
                                          <i className="fas fa-clock"></i>
                                          18 hours 32 minutes remaining
                                      </div>
                                  </div>
                              </div>
                          </div>
  
                          {/* Progress Steps */}
                          <div className="progress-steps">
                              <div className="step-item completed">
                                  <div className="step-circle">
                                      <i className="fas fa-check"></i>
                                  </div>
                                  <div className="step-label">Submit</div>
                              </div>
                              <div className="step-item completed">
                                  <div className="step-circle">
                                      <i className="fas fa-check"></i>
                                  </div>
                                  <div className="step-label">Inspection</div>
                              </div>
                              <div className="step-item active">
                                  <div className="step-circle">
                                      <i className="fas fa-sync-alt"></i>
                                  </div>
                                  <div className="step-label">Testing</div>
                              </div>
                              <div className="step-item">
                                  <div className="step-circle">
                                      <i className="fas fa-cube"></i>
                                  </div>
                                  <div className="step-label">Blockchain</div>
                              </div>
                              <div className="step-item">
                                  <div className="step-circle">
                                      <i className="fas fa-flag-checkered"></i>
                                  </div>
                                  <div className="step-label">Complete</div>
                              </div>
                          </div>
                      </div>
  
                      {/* Timeline Feed */}
                      <div className="timeline-card">
                          <div className="timeline-header">
                              <h3 className="timeline-title">Activity Timeline</h3>
                              <a href="#" className="view-all-link">
                                  View All
                                  <i className="fas fa-arrow-right"></i>
                              </a>
                          </div>
  
                          <div className="timeline-feed">
                              <div className="timeline-event">
                                  <div className="event-time">15 min ago</div>
                                  <div className="event-icon-container">
                                      <i className="fas fa-microscope"></i>
                                  </div>
                                  <div className="event-content">
                                      <h4 className="event-title">Material testing started</h4>
                                      <p className="event-description">
                                          Spectrometry analysis initiated to verify 904L stainless steel composition and authenticity markers.
                                      </p>
                                      <a href="#" className="event-details-link">
                                          View test parameters
                                          <i className="fas fa-arrow-right"></i>
                                      </a>
                                  </div>
                              </div>
  
                              <div className="timeline-event">
                                  <div className="event-time">2 hours ago</div>
                                  <div className="event-icon-container">
                                      <i className="fas fa-check-circle"></i>
                                  </div>
                                  <div className="event-content">
                                      <h4 className="event-title">Expert inspection completed</h4>
                                      <p className="event-description">
                                          John Smith completed comprehensive in-person inspection. All authenticity markers verified as genuine.
                                      </p>
                                      <a href="#" className="event-details-link">
                                          View inspection report
                                          <i className="fas fa-arrow-right"></i>
                                      </a>
                                  </div>
                              </div>
  
                              <div className="timeline-event">
                                  <div className="event-time">5 hours ago</div>
                                  <div className="event-icon-container">
                                      <i className="fas fa-images"></i>
                                  </div>
                                  <div className="event-content">
                                      <h4 className="event-title">Photos uploaded successfully</h4>
                                      <p className="event-description">
                                          8 high-resolution images uploaded to secure storage. All required angles captured.
                                      </p>
                                      <a href="#" className="event-details-link">
                                          View gallery
                                          <i className="fas fa-arrow-right"></i>
                                      </a>
                                  </div>
                              </div>
  
                              <div className="timeline-event">
                                  <div className="event-time">6 hours ago</div>
                                  <div className="event-icon-container">
                                      <i className="fas fa-user-check"></i>
                                  </div>
                                  <div className="event-content">
                                      <h4 className="event-title">Expert assigned: John Smith</h4>
                                      <p className="event-description">
                                          Certified Rolex specialist with 20+ years experience assigned to your authentication.
                                      </p>
                                  </div>
                              </div>
  
                              <div className="timeline-event">
                                  <div className="event-time">6 hours ago</div>
                                  <div className="event-icon-container">
                                      <i className="fas fa-dollar-sign"></i>
                                  </div>
                                  <div className="event-content">
                                      <h4 className="event-title">Payment confirmed</h4>
                                      <p className="event-description">
                                          Premium verification package ($500) payment processed successfully.
                                      </p>
                                  </div>
                              </div>
  
                              <div className="timeline-event">
                                  <div className="event-time">7 hours ago</div>
                                  <div className="event-icon-container">
                                      <i className="fas fa-upload"></i>
                                  </div>
                                  <div className="event-content">
                                      <h4 className="event-title">Verification submitted</h4>
                                      <p className="event-description">
                                          Your Rolex Submariner 116610LN verification request has been received and is being processed.
                                      </p>
                                  </div>
                              </div>
                          </div>
                      </div>
                  </div>
  
                  {/* Right Column */}
                  <div className="right-column">
                      {/* Documents Panel */}
                      <div className="documents-panel">
                          <h3 className="panel-title">Your Documents</h3>
  
                          <div className="document-item">
                              <div className="document-icon pending">
                                  <i className="fas fa-certificate"></i>
                              </div>
                              <div className="document-info">
                                  <div className="document-name">Certificate of Authenticity</div>
                                  <div className="document-status pending">Pending</div>
                              </div>
                          </div>
  
                          <div className="document-item">
                              <div className="document-icon">
                                  <i className="fas fa-file-alt"></i>
                              </div>
                              <div className="document-info">
                                  <div className="document-name">Inspection Report</div>
                                  <div className="document-size">2.4 MB</div>
                              </div>
                              <button className="download-btn">
                                  <i className="fas fa-download"></i>
                              </button>
                          </div>
  
                          <div className="document-item">
                              <div className="document-icon pending">
                                  <i className="fas fa-flask"></i>
                              </div>
                              <div className="document-info">
                                  <div className="document-name">Material Test Results</div>
                                  <div className="document-status pending">In Progress</div>
                              </div>
                          </div>
  
                          <div className="document-item">
                              <div className="document-icon pending">
                                  <i className="fas fa-link"></i>
                              </div>
                              <div className="document-info">
                                  <div className="document-name">Blockchain Receipt</div>
                                  <div className="document-status pending">Pending</div>
                              </div>
                          </div>
  
                          <div className="document-item">
                              <div className="document-icon">
                                  <i className="fas fa-shield-alt"></i>
                              </div>
                              <div className="document-info">
                                  <div className="document-name">Insurance Appraisal</div>
                                  <div className="document-size">1.2 MB</div>
                              </div>
                              <button className="download-btn">
                                  <i className="fas fa-download"></i>
                              </button>
                          </div>
  
                          <button className="download-all-btn">
                              <i className="fas fa-file-archive"></i>
                              Download All Available (2)
                          </button>
                      </div>
  
                      {/* Expert Card */}
                      <div className="expert-card">
                          <div className="expert-header">
                              <img src="https://storage.googleapis.com/forge-sites/1ea0642f84066c32fe49ee34b9adf0062b254e432ed20b9d7b3ce3127bf09d95.webp?X-Goog-Algorithm=GOOG4-RSA-SHA256&amp;X-Goog-Credential=164061697651-compute%40developer.gserviceaccount.com%2F20251119%2Fauto%2Fstorage%2Fgoog4_request&amp;X-Goog-Date=20251119T041411Z&amp;X-Goog-Expires=86400&amp;X-Goog-SignedHeaders=host&amp;response-access-control-allow-origin=https%3A%2F%2Fforge.moonchild.ai&amp;X-Goog-Signature=1add55cf965c1d55d2b407b06d66a57388f3794dae2568809ee92c6b0e2bdfb32d768ba307f3d6db6baee5fac27b32e84c8f55b633efbfc1099d59a45edc505c8c96cdf862d9280f7a812e85e26101b62c5b0b0868296e7b46499a61c949fefecbc6d800f2404fc4f6272e1909857674fe53fd2c4af12904df965d7852ee8877f7f0be2b80e13053a215688da134bc30a2b8e2a94ec8c76b37eb0182e9af786d7b0cefdcc9c1e6dda0f96a98e625fc355e186fa89e6242a3889058ac6d759325381679479c6433b4838f6d7fd03cfb7a65340405ce5a17422aa9a2d854c1949b06374ece76b7a546cbc1fb1f4e42e7457e59c57eb95ac6711b32fce0b0ef4556" alt="John Smith, certified Rolex specialist examining a luxury watch with a loupe in a professional workshop" className="expert-photo" />
                              <div className="expert-info">
                                  <div className="expert-label">Your Authenticator</div>
                                  <h3 className="expert-name">John Smith</h3>
                                  <p className="expert-specialization">Certified Rolex Specialist</p>
                              </div>
                          </div>
  
                          <ul className="expert-credentials">
                              <li>
                                  <i className="fas fa-check-circle"></i>
                                  Rolex Certified Watchmaker
                              </li>
                              <li>
                                  <i className="fas fa-check-circle"></i>
                                  20+ years experience
                              </li>
                              <li>
                                  <i className="fas fa-check-circle"></i>
                                  WOSTEP Graduate
                              </li>
                              <li>
                                  <i className="fas fa-check-circle"></i>
                                  5,000+ watches authenticated
                              </li>
                          </ul>
  
                          <div className="expert-actions">
                              <button className="message-expert-btn">
                                  <i className="fas fa-comment"></i>
                                  Send Message
                              </button>
                              <a href="#" className="view-profile-link">
                                  <i className="fas fa-user"></i>
                                  View Full Profile
                              </a>
                          </div>
                      </div>
                  </div>
              </div>
          </main>
      </div>
  )
}

export default page