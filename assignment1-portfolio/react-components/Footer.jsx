import React from 'react';

/**
 * Reusable Footer Component
 * @param {string} copyrightText - Text for copyright line
 * @param {Array<{label: string, href: string}>} socialLinks - Array of footer links
 */
export function Footer({ copyrightText = '© 2026 Hafsa Aimen. All rights reserved.', socialLinks = [] }) {
  return (
    <footer className="react-footer">
      <div className="footer-container">
        <div className="footer-left">
          <p>{copyrightText}</p>
        </div>

        {socialLinks.length > 0 && (
          <div className="footer-links">
            {socialLinks.map((link, idx) => (
              <a key={idx} href={link.href} target="_blank" rel="noopener noreferrer" className="footer-link">
                {link.label}
              </a>
            ))}
          </div>
        )}

        <div className="footer-right">
          <a href="#top" className="back-top-link">Back to Top ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
