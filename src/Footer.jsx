import React from 'react';
import 'bootstrap-icons/font/bootstrap-icons.css'; // Import Bootstrap Icons

const Footer = () => {
  return (
    <footer className="bg-dark text-white text-center py-4 mt-5">
      <div className="container">
        {/* Copyright Section */}
        <p className="mb-3">&copy; 2025 Engenix. All Rights Reserved.</p>

        {/* Footer Links */}
        <div className="d-flex justify-content-center flex-wrap mb-3">
          <a href="/terms" className="text-white mx-3 mb-2 mb-md-0">Terms of Service</a>
          <a href="/privacy" className="text-white mx-3 mb-2 mb-md-0">Privacy Policy</a>
          <a href="/contact" className="text-white mx-3 mb-2 mb-md-0">Contact Us</a>
        </div>

        {/* Social Media Links */}
        <div className="d-flex justify-content-center">
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="text-white mx-3 mb-2 mb-md-0">
            <i className="bi bi-facebook" style={{ fontSize: '1.5rem' }}></i> Facebook
          </a>
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="text-white mx-3 mb-2 mb-md-0">
            <i className="bi bi-instagram" style={{ fontSize: '1.5rem' }}></i> Instagram
          </a>
          <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white mx-3 mb-2 mb-md-0">
            <i className="bi bi-linkedin" style={{ fontSize: '1.5rem' }}></i> LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
