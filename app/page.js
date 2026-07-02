"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // Mobile Menu Toggle
    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    const handleMenuToggle = () => {
      navMenu.classList.toggle("active");
      menuToggle.classList.toggle("fa-bars");
      menuToggle.classList.toggle("fa-times");
    };
    menuToggle.addEventListener("click", handleMenuToggle);

    // Close menu when clicking on a link
    const navLinks = document.querySelectorAll(".nav-menu a");
    const handleLinkClick = () => {
      navMenu.classList.remove("active");
      menuToggle.classList.add("fa-bars");
      menuToggle.classList.remove("fa-times");
    };
    navLinks.forEach((link) => link.addEventListener("click", handleLinkClick));

    // Active menu item on scroll
    const sections = document.querySelectorAll("section");
    const handleScrollActive = () => {
      let current = "";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
          current = section.getAttribute("id");
        }
      });

      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href").substring(1) === current) {
          link.classList.add("active");
        }
      });
    };
    window.addEventListener("scroll", handleScrollActive);

    // Fade in animation on scroll
    const fadeElements = document.querySelectorAll(".fade-in");
    const fadeInOnScroll = () => {
      fadeElements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        if (elementTop < window.innerHeight - elementVisible) {
          element.classList.add("visible");
        }
      });
    };
    window.addEventListener("scroll", fadeInOnScroll);
    fadeInOnScroll();

    return () => {
      menuToggle.removeEventListener("click", handleMenuToggle);
      navLinks.forEach((link) => link.removeEventListener("click", handleLinkClick));
      window.removeEventListener("scroll", handleScrollActive);
      window.removeEventListener("scroll", fadeInOnScroll);
    };
  }, []);

  return (
    <>
      {/* Header */}
      <header>
        <div className="container header-container">
          <div className="logo">
            <img src="/images/sipra.png" alt="Company Logo" className="logo-img" />
            <h1>
              SIPRA & <span>COMPANY (PVT) LIMITED</span>
            </h1>
          </div>
          <div className="menu-toggle" id="menu-toggle">
            <i className="fas fa-bars"></i>
          </div>
          <ul className="nav-menu" id="nav-menu">
            <li>
              <a href="#home" className="active">
                Home
              </a>
            </li>
            <li>
              <a href="#founder">Founder&apos;s Message</a>
            </li>
            <li>
              <a href="#services">Our Services</a>
            </li>
            <li>
              <a href="#clients">Our Clients</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="container">
          <div className="hero-content">
            <h2>LOSS ADJUSTERS AND ASSESSORS</h2>
            <p>VALUATORS, SHIPMENT INSPECTORS, ENGINEERING AND TELECOMMUNICATION CONSULTANTS</p>
            <div className="hero-buttons">
              <a href="#services" className="btn">
                Our Services
              </a>
              <a href="#contact" className="btn btn-outline">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Founder's Message Section */}
      <section className="founder" id="founder">
        <div className="container">
          <div className="section-title">
            <h2>Founder&apos;s Message</h2>
          </div>
          <div className="founder-content">
            <div className="founder-image fade-in">
              <img src="/images/sb.jpeg" alt="Founder" />
            </div>

            <div className="founder-text fade-in" style={{ textAlign: "justify" }}>
              <p>
                I would like to take this opportunity to introduce the SIPRA & COMPANY (PVT)
                LTD. as the acknowledged leader in the field of Loss Assessing/Adjusting,
                Valuation, Engineering Inspection, Risk Management, Pre/Post Shipment
                Inspection etc.
              </p>

              <p>
                For the last two decades we are recognized not only in Pakistan but also all
                around the world for providing our clients with quality, efficient and timely
                services. And I am sure that we will continue to provide our extraordinary
                services.
              </p>

              <p>
                Someone once said that there are three groups of people with regards to the
                future. There are &apos;those who make it happen&apos;, &apos;those who let it
                happen&apos; and finally there are &apos;those who wonder what
                happened&apos;. We choose to remain in the first group, and be masters of our
                own destiny.
              </p>

              <p className="signature" style={{ textAlign: "right" }}>
                Shabbir Sipra (Late)
                <br />
                Founder
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services" id="services">
        <div className="container">
          <div className="section-title">
            <h2>Our Services</h2>
            <p>Comprehensive professional services to meet your business needs</p>
          </div>
          <div className="services-grid">
            <div className="service-card fade-in">
              <div className="service-content">
                <h3>
                  <i className="fas fa-clipboard-list"></i> LOSS ADJUSTER AND ASSESSORS
                </h3>
                <p>
                  Our Loss Adjustment department along with Pre-Insurance is our oldest
                  department. Loss Adjusting and surveying go hand in hand. The cause and
                  extent of the loss are to be determined on an independent basis.
                </p>
              </div>
            </div>
            <div className="service-card fade-in">
              <div className="service-content">
                <h3>
                  <i className="fas fa-chart-line"></i> VALUATORS
                </h3>
                <p>
                  This Division encompasses Valuation of Land & Building, Plant & Machinery
                  and Current Assets and Commodities. We have involved ourself in valuation of
                  various industries like Oil Mills, Cement Factories, Textile Mills, etc.
                </p>
              </div>
            </div>
            <div className="service-card fade-in">
              <div className="service-content">
                <h3>
                  <i className="fas fa-search"></i> QUALITY INSPECTION
                </h3>
                <p>
                  Our Quality Inspection Department helps service companies and manufacturing
                  industries to work under certain standards and identify loopholes in their
                  process. Not only this, we also help in rectifying these loopholes.
                </p>
              </div>
            </div>
            <div className="service-card fade-in">
              <div className="service-content">
                <h3>
                  <i className="fas fa-satellite-dish"></i> TELECOMMUNICATION CONSULTANTS
                </h3>
                <p>
                  Installation and Deployment, delivery model transformation, RFP responses and
                  E2E project management. We deal in multiple domain and technologies and have
                  collaboration with companies all around the world.
                </p>
              </div>
            </div>
            <div className="service-card fade-in">
              <div className="service-content">
                <h3>
                  <i className="fas fa-ship"></i> PRE/POST SHIPMENT INSPECTION
                </h3>
                <p>
                  Our Pre/Post Shipment Inspection department is where we have grown and
                  specialized considerably for sometime now. Our timely and efficient services
                  have proved us to be as one of the leading organization of Pakistan.
                </p>
              </div>
            </div>
            <div className="service-card fade-in">
              <div className="service-content">
                <h3>
                  <i className="fas fa-clipboard-check"></i> PRE-INSURANCE INSPECTION
                </h3>
                <p>
                  We are considered as one of the best in the market in Pre-Insurance
                  Inspection. Our state of art organizational structure and our excellent track
                  record make us the pioneers in this business.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="clients" id="clients">
        <div className="container">
          <div className="section-title">
            <h2>Our Clients</h2>
            <p>We are proud to serve these distinguished organizations</p>
          </div>
          <div className="client-categories">
            <div className="client-category fade-in">
              <h3>Insurance Companies</h3>
              <ul className="client-list">
                <li>ADAMJEE INSURANCE</li>
                <li>EFU INSURANCE</li>
                <li>Jubilee Insurance Company Limited</li>
                <li>Habib Insurance Company Limited</li>
                <li>IGI General Insurance Limited</li>
              </ul>
            </div>
            <div className="client-category fade-in">
              <h3>Banks</h3>
              <ul className="client-list">
                <li>Habib Bank Limited</li>
                <li>Bank Alfalah Limited</li>
                <li>National Bank of Pakistan</li>
                <li>Summit Bank Limited</li>
                <li>UBL Bank Limited</li>
                <li>MCB Bank Limited</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="container">
          <div className="section-title">
            <h2>Contact Us</h2>
            <p>
              Do you want to learn all about your assets&apos; worth or want to investigate a
              loss or inspect your shipment?
            </p>
          </div>
          <div className="contact-content">
            <div className="contact-info fade-in">
              <p>
                Even if you&apos;re just curious about an evaluation, contact us today and find
                out your asset&apos;s true value.
              </p>
              <div className="contact-details">
                <p>
                  <i className="fas fa-building"></i> SIPRA & COMPANY (PVT) LIMITED
                </p>
                <p>
                  <i className="fas fa-map-marker-alt"></i> Suit # 1906, 19th Floor, Saima
                  Trade Tower - B, I.I Chundrigar Road, Karachi.
                </p>
                <p>
                  <i className="fas fa-phone"></i> +92-021 - 32631518 - 32211265, 32626846 -
                  32633891
                </p>
                <p>
                  <i className="fas fa-envelope"></i> sipra@sipra.net
                </p>
              </div>
            </div>
            <div
              className="map fade-in"
              style={{ width: "100%", height: "400px", border: "none", marginTop: "20px" }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.9068043643067!2d67.0168497!3d24.8512065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e0bd8a0dd2f%3A0x7e44b5df9175804b!2sSaima%20Trade%20Tower!5e0!3m2!1sen!2s!4v1695044990000!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "8px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>SIPRA & COMPANY (PVT) LTD</h3>
              <p className="company-text">
                Professional assessment and consulting services with decades of experience in
                loss adjusting, valuation, and inspection services.
              </p>
            </div>
            <div className="footer-section">
              <h3>Quick Links</h3>
              <ul className="footer-links">
                <li>
                  <a href="#home">
                    <i className="fas fa-chevron-right"></i> Home
                  </a>
                </li>
                <li>
                  <a href="#founder">
                    <i className="fas fa-chevron-right"></i> Founder&apos;s Message
                  </a>
                </li>
                <li>
                  <a href="#services">
                    <i className="fas fa-chevron-right"></i> Our Services
                  </a>
                </li>
                <li>
                  <a href="#clients">
                    <i className="fas fa-chevron-right"></i> Our Clients
                  </a>
                </li>
                <li>
                  <a href="#contact">
                    <i className="fas fa-chevron-right"></i> Contact
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-section">
              <h3>Contact Info</h3>
              <ul className="footer-links">
                <li>
                  <a href="tel:+922132631518">
                    <i className="fas fa-phone"></i> +92-21-32631518
                  </a>
                </li>
                <li>
                  <a href="mailto:sipra@sipra.net">
                    <i className="fas fa-envelope"></i> sipra@sipra.net
                  </a>
                </li>
                <li>
                  <a href="#">
                    <i className="fas fa-map-marker-alt"></i> Saima Trade Tower, Karachi
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 SIPRA & COMPANY (PVT) LTD. All Rights Reserved.</p>
            <p className="developer-info">
              Developed by <strong>Babar Ahmed</strong> | <i className="fas fa-phone"></i> +92
              345 2390089 |{" "}
              <a href="http://www.babarahmed.com" target="_blank" rel="noreferrer">
                www.babarahmed.com
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
