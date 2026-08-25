import React from 'react';

/**
 * Reusable Header Component
 * @param {string} title - Brand title or logo text
 * @param {Array<{label: string, href: string}>} links - Array of nav links
 * @param {React.ReactNode} actions - Optional right-aligned action elements
 */
export function Header({ title = 'My Portfolio', links = [], actions }) {
  return (
    <header className="react-header">
      <div className="header-container">
        <a href="#top" className="header-brand">
          <span className="brand-dot">•</span> {title}
        </a>

        {links.length > 0 && (
          <nav className="header-nav">
            {links.map((link, idx) => (
              <a key={idx} href={link.href} className="header-nav-link">
                {link.label}
              </a>
            ))}
          </nav>
        )}

        {actions && <div className="header-actions">{actions}</div>}
      </div>
    </header>
  );
}

export default Header;
