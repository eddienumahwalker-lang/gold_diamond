import { useState } from 'react';
import goldImg from "./assets/gold-medien.png";
import stockImg from "./assets/stock-stone.png";
import promoVideo from "./assets/video-output-B95EB292-7418-4191-A17E-228464C6C7F7-2.mov";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    telephone: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');

    try {
      const response = await fetch('https://gold-diamond.onrender.com/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          commodity: formData.email, // using email as contact reference
          telephone: formData.telephone,
          message: formData.message
        }),
      });

      if (response.ok) {
        setStatus('Inquiry sent successfully!');
        setFormData({ name: '', email: '', telephone: '', message: '' });
      } else {
        setStatus('Failed to send inquiry.');
      }
    } catch (err) {
      console.error(err);
      setStatus('Server connection error.');
    }
  };

  return (
    <>
      {/* Sidebar/menu */}
      <nav
        className="w3-sidebar w3-collapse w3-white w3-animate-left"
        style={{ zIndex: 3, width: '300px', display: sidebarOpen ? 'block' : undefined }}
        id="mySidebar"
      >
        <div className="w3-container w3-padding-16">
          <button onClick={() => setSidebarOpen(false)} className="w3-button w3-hide-large w3-right w3-jumbo" title="Close menu">×</button>
          <img src="https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=400&q=80" alt="Gold Bullion" className="w3-round" style={{ width: '45%' }} />
          <h4><b>International Gold & Diamond</b></h4>
          <p className="w3-text-grey">Trade & Verification Desk</p>
        </div>
        <div className="w3-bar-block">
          <a href="#portfolio" onClick={() => setSidebarOpen(false)} className="w3-bar-item w3-button w3-padding w3-text-teal">
            <i className="fa fa-th-large fa-fw w3-margin-right"></i>COMMODITIES
          </a>
          <a href="#about" onClick={() => setSidebarOpen(false)} className="w3-bar-item w3-button w3-padding">
            <i className="fa fa-user fa-fw w3-margin-right"></i>ABOUT
          </a>
          <a href="#contact" onClick={() => setSidebarOpen(false)} className="w3-bar-item w3-button w3-padding">
            <i className="fa fa-envelope fa-fw w3-margin-right"></i>CONTACT
          </a>
        </div>
      </nav>

      {/* Overlay effect for small screens */}
      {sidebarOpen && (
        <div
          className="w3-overlay w3-hide-large w3-animate-opacity"
          onClick={() => setSidebarOpen(false)}
          style={{ cursor: 'pointer', display: 'block' }}
          id="myOverlay"
        ></div>
      )}

      {/* Page content */}
      <div className="w3-main" style={{ marginLeft: '300px' }}>

        {/* Header */}
        <header id="portfolio">
          <button className="w3-button w3-hide-large w3-xxlarge w3-hover-text-grey" onClick={() => setSidebarOpen(true)}>
            <i className="fa fa-bars"></i>
          </button>
          <div className="w3-container">
            <h1><b> International Gold & Diamond</b></h1>
            <div className="w3-section w3-bottombar w3-padding-16">
              <span className="w3-margin-right">Filter:</span>
              <button className="w3-button w3-black">ALL</button>
              <button className="w3-button w3-white"><i className="fa fa-diamond w3-margin-right"></i>Diamonds</button>
              <button className="w3-button w3-white w3-hide-small"><i className="fa fa-sun-o w3-margin-right"></i>Gold Bullion</button>
            </div>
          </div>
        </header>

        {/* Commodity Grid */}
        <div className="w3-grid w3-padding" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: '16px' }}>
          <article>
            <img src="https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=600&q=80" alt="Gold Bullion" className="w3-hover-opacity" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div className="w3-container w3-white">
              <p><b>Unrefined and Refined Gold Bullion</b></p>
              <p>Direct sourcing with certified 22k+ purity assays and international shipping permits.</p>
            </div>
          </article>

          <article>
            <img
              src={stockImg}
              alt="Export & Logistics"
              className="w3-hover-opacity"
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <div className="w3-container w3-white">
              <p><b>Export & Logistics</b></p>
              <p>Third-party testing, weight check, and sealed batch verification reporting.</p>
            </div>
          </article>

          <article>
            <img
              src={goldImg}
              alt="gold stone"
              className="w3-hover-opacity"
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <div className="w3-container w3-white">
              <p><b>Assay & Verification</b></p>
              <p>Third-party testing, weight check, and sealed batch verification reporting.</p>
            </div>
          </article>

          <div>
            <video src={promoVideo}  className="w3-hover-opacity" controls style={{ width: "100%", height: "200px", objectFit: "cover" }} />
            <p><b>Export & Logistics</b></p>
            <p>Third-party testing, weight check, and sealed batch verification reporting.</p>
          </div>

          <div>
            <iframe
              style={{ width: "100%", height: "200px", border: 0 }}
              src="https://www.youtube.com/embed/QkGeoIsoJJ4?si=qeODcCnyKC3XaOd4"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen  className="w3-hover-opacity"
            ></iframe>
            <p><b>Export & Logistics</b></p>
            <p>Third-party testing, weight check, and sealed batch verification reporting.</p>
          </div>

          <article>
            <img src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=600&q=80" alt="Diamonds" className="w3-hover-opacity" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div className="w3-container w3-white">
              <p><b>Rough and Cut, Polished Diamond Parcels</b></p>
              <p>KPCS certified rough and Cut Polished diamonds offered for international buyer verification.</p>
            </div>
          </article>
        </div>

        {/* About Section */}
        <section className="w3-container w3-padding-large" id="about" style={{ marginBottom: '32px' }}>
          <h4><b>About Our Enterprise</b></h4>
          <p>We connect licensed African mineral concessions with verified international buyers while adhering to strict OECD guidelines and Kimberley Process standards.</p>
          <hr />

          <h4>International Gold & Diamond Compliance</h4>
          <p>Kimberley Process Certification</p>
          <div className="w3-grey">
            <div className="w3-container w3-dark-grey w3-padding w3-center" style={{ width: '100%' }}>100% Compliant</div>
          </div>
          <p>Assay Purity Standard</p>
          <div className="w3-grey">
            <div className="w3-container w3-dark-grey w3-padding w3-center" style={{ width: '95%' }}>95%+ Assayed</div>
          </div>
        </section>

        {/* Contact Section connected to Express Backend */}
        <section className="w3-container w3-padding-large w3-grey" id="contact">
          <h4><b>Contact International Gold & Diamond</b></h4>
          {status && <p className="w3-tag w3-black w3-padding">{status}</p>}
          <form onSubmit={handleSubmit}>
            <div className="w3-section">
              <label>Name / Company</label>
              <input className="w3-input w3-border" type="text" name="name" value={formData.name} onChange={handleInputChange} required />
            </div>
            <div className="w3-section">
              <label>Email</label>
              <input className="w3-input w3-border" type="email" name="email" value={formData.email} onChange={handleInputChange} required />
            </div>
            <div className="w3-section">
              <label>Telephone</label>
              <input className="w3-input w3-border" type="tel" name="telephone" value={formData.telephone} onChange={handleInputChange} required />
            </div>
            <div className="w3-section">
              <label>Inquiry Details / Commodity Requirements</label>
              <input className="w3-input w3-border" type="text" name="message" value={formData.message} onChange={handleInputChange} required />
            </div>
            <button type="submit" className="w3-button w3-black w3-margin-bottom">
              <i className="fa fa-paper-plane w3-margin-right"></i>Send Trade Inquiry
            </button>
          </form>
        </section>

        {/* Footer */}
        <footer className="w3-black w3-center w3-padding-24">
          created by Eddie Numah Walker A.K.A Software Doctor <a href="https://github.com/eddienumahwalker-lang" target="_blank" rel="noreferrer" className="w3-hover-opacity">Software-Doctor</a>
        </footer>

      </div>
    </>
  );
}