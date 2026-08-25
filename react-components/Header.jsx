function Header({ title = 'Portfolio Hub', navLinks = [], theme = 'dark', onToggleTheme }) {
  return (
    <header className={`react-header ${theme}`}>
      <div className="header-container">
        <h1 className="brand-title">{title}</h1>
        <nav className="header-nav">
          {navLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className={`nav-link-item ${link.active ? 'active' : ''}`}
              onClick={e => {
                if (link.onClick) { e.preventDefault(); link.onClick(); }
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
        {onToggleTheme && (
          <button className="theme-btn" onClick={onToggleTheme}>
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        )}
      </div>
    </header>
  );
}
