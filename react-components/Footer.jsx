function Footer({ copyrightText = '© 2026 Hafsa Aimen. All rights reserved.', socialLinks = [] }) {
  return (
    <footer className="react-footer">
      <div className="footer-content">
        <p>{copyrightText}</p>
        <div className="social-links">
          {socialLinks.map((item, index) => (
            <a key={index} href={item.url} target="_blank" rel="noopener noreferrer">
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
