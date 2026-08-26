const { useState, useEffect, useMemo } = React;

const CATEGORY_ICONS = {
  systems: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>',
  webdev: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>',
  iot: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>'
};

function renderInline(text, keyPrefix) {
  const nodes = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  let last = 0;
  let match;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const token = match[0];
    if (token.startsWith('**')) {
      nodes.push(<strong key={keyPrefix + '-' + nodes.length}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('`')) {
      nodes.push(<code key={keyPrefix + '-' + nodes.length} className="inline-code">{token.slice(1, -1)}</code>);
    } else {
      nodes.push(<em key={keyPrefix + '-' + nodes.length}>{token.slice(1, -1)}</em>);
    }
    last = match.index + token.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function MarkdownBody({ text }) {
  const out = [];
  const segments = String(text).split(/```[^\n]*\n?([\s\S]*?)```/);

  segments.forEach((seg, i) => {
    if (i % 2 === 1) {
      out.push(
        <pre key={'code' + i} className="code-block">
          <code>{seg.replace(/\n$/, '')}</code>
        </pre>
      );
      return;
    }

    let para = [];
    let list = null;
    let math = null;

    const flushPara = () => {
      if (para.length) {
        out.push(<p key={'p' + out.length}>{renderInline(para.join(' '), 'p' + out.length)}</p>);
        para = [];
      }
    };
    const flushList = () => {
      if (list) {
        const Tag = list.ordered ? 'ol' : 'ul';
        out.push(
          <Tag key={'list' + out.length} className="md-list">
            {list.items.map((item, j) => (
              <li key={j}>{renderInline(item, 'li' + j)}</li>
            ))}
          </Tag>
        );
        list = null;
      }
    };
    const flushMath = () => {
      if (math) {
        out.push(<div key={'math' + out.length} className="math-block">{math.join('\n')}</div>);
        math = null;
      }
    };
    const flushAll = () => { flushPara(); flushList(); flushMath(); };

    seg.split('\n').forEach(raw => {
      const line = raw.trim();
      if (math !== null) {
        if (line.endsWith('$$')) {
          math.push(line.slice(0, -2));
          flushMath();
        } else {
          math.push(line);
        }
        return;
      }
      if (!line) { flushAll(); return; }

      if (line.startsWith('$$')) {
        flushAll();
        const rest = line.slice(2);
        if (rest.endsWith('$$') && rest.length >= 2) {
          math = rest.length > 2 ? [rest.slice(0, -2)] : [];
          flushMath();
        } else {
          math = [rest];
        }
        return;
      }

      if (/^#{1,6}\s/.test(line)) {
        flushAll();
        out.push(
          <h4 key={'h' + out.length} className="md-heading">
            {renderInline(line.replace(/^#{1,6}\s*/, ''), 'h' + out.length)}
          </h4>
        );
        return;
      }

      let bullet = /^[-*]\s+(.*)$/.exec(line);
      if (bullet) {
        flushPara();
        if (!list || list.ordered) { flushList(); list = { ordered: false, items: [] }; }
        list.items.push(bullet[1]);
        return;
      }

      let numbered = /^\d+\.\s+(.*)$/.exec(line);
      if (numbered) {
        flushPara();
        if (!list || !list.ordered) { flushList(); list = { ordered: true, items: [] }; }
        list.items.push(numbered[1]);
        return;
      }

      flushList();
      para.push(line);
    });

    flushAll();
  });

  return <>{out}</>;
}

function App() {
  const [posts, setPosts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePost, setActivePost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [bookmarks, setBookmarks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('blog_bookmarks') || '[]');
    } catch (e) {
      return [];
    }
  });

  useEffect(() => {
    if (Array.isArray(window.BLOG_POSTS)) {
      setPosts(window.BLOG_POSTS);
      setIsLoading(false);
      return;
    }
    fetch('posts.json')
      .then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(data => setPosts(data))
      .catch(err => {
        console.error('Error loading posts:', err);
        setLoadError(true);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const toggleBookmark = (id, e) => {
    e.stopPropagation();
    let updated;
    if (bookmarks.includes(id)) {
      updated = bookmarks.filter(bId => bId !== id);
    } else {
      updated = [...bookmarks, id];
    }
    setBookmarks(updated);
    localStorage.setItem('blog_bookmarks', JSON.stringify(updated));
  };

  const categories = useMemo(() => {
    const cats = ['All', ...new Set(posts.map(p => p.category))];
    if (bookmarks.length > 0) cats.push('Saved Articles');
    return cats;
  }, [posts, bookmarks]);

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      let matchesCategory = true;
      if (selectedCategory === 'Saved Articles') {
        matchesCategory = bookmarks.includes(post.id);
      } else if (selectedCategory !== 'All') {
        matchesCategory = post.category === selectedCategory;
      }

      return matchesSearch && matchesCategory;
    });
  }, [posts, searchQuery, selectedCategory, bookmarks]);

  return (
    <div>
      {/* Blog Nav Header */}
      <header className="blog-header">
        <div className="blog-nav">
          <a href="#" className="blog-brand">
            <span className="brand-dot"></span>
            <span>Technical Insights</span>
          </a>
          <span className="header-tag">WEEK 1 MINI PROJECT — REACT</span>
        </div>
      </header>

      <main className="blog-container">
        {/* Editorial Hero Banner */}
        <section className="blog-hero">
          <h1 className="blog-hero-title">Engineering Essays & Architectural Notes</h1>
          <p className="blog-hero-desc">
            A curated collection of technical writings on distributed systems, P2P mesh protocols, cryptography, and modern React state architecture.
          </p>
        </section>

        {/* Search & Filter Controls */}
        <div className="controls-bar">
          <div className="search-box">
            <span className="search-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></span>
            <input
              type="text"
              className="search-input"
              placeholder="Search essays by keyword, tag, or topic..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="category-pills">
            {categories.map(cat => (
              <button
                key={cat}
                className={`pill-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat} {cat === 'Saved Articles' ? `(${bookmarks.length})` : ''}
              </button>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        <div className="posts-grid">
          {isLoading ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)', padding: '5rem 0', fontFamily: 'var(--font-mono)' }}>
              Loading essays...
            </div>
          ) : loadError ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)', padding: '5rem 0', fontFamily: 'var(--font-mono)' }}>
              Could not load posts. Check that posts.js and posts.json are next to index.html, then reload.
            </div>
          ) : filteredPosts.length === 0 ? (
            <div style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)', padding: '5rem 0', fontFamily: 'var(--font-mono)' }}>
              No essays match your current filter query.
            </div>
          ) : (
            filteredPosts.map(post => (
              <article key={post.id} className="post-card" onClick={() => setActivePost(post)}>
                <div>
                  <div className="post-header-row">
                    <div className="post-meta-left">
                      <span className="post-icon" dangerouslySetInnerHTML={{__html: CATEGORY_ICONS[post.icon] || ''}}></span>
                      <span className="post-cat">{post.category}</span>
                    </div>
                    <button
                      className="bookmark-btn"
                      onClick={e => toggleBookmark(post.id, e)}
                      title="Save Article"
                    >
                      {bookmarks.includes(post.id)
                        ? <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                        : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
                      }
                    </button>
                  </div>

                  <h2 className="post-title">{post.title}</h2>
                  <p className="post-excerpt">{post.excerpt}</p>
                  
                  <div className="post-tags">
                    {post.tags.map(tag => (
                      <span key={tag} className="tag-item">#{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="post-footer">
                  <span>By {post.author} • {post.date}</span>
                  <span>{post.readTime}</span>
                </div>
              </article>
            ))
          )}
        </div>
      </main>

      {/* Reader Drawer Overlay & Drawer */}
      <div
        className={`reader-modal-overlay ${activePost ? 'open' : ''}`}
        onClick={() => setActivePost(null)}
      />
      <aside className={`reader-drawer ${activePost ? 'open' : ''}`}>
        {activePost && (
          <div>
            <button className="reader-close" onClick={() => setActivePost(null)}>&times;</button>
            <div className="reader-content">
              <span className="post-cat"><span dangerouslySetInnerHTML={{__html: CATEGORY_ICONS[activePost.icon] || ''}}></span> {activePost.category}</span>
              <h2 className="reader-title">{activePost.title}</h2>
              <div className="reader-meta">
                {activePost.author} • Published {activePost.date} • {activePost.readTime}
              </div>
              <div className="reader-text">
                <MarkdownBody text={activePost.content} />
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
