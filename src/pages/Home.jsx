import React, { useMemo, useState } from 'react';
import { useBlog } from '../context/BlogContext';
import { useBookmarks } from '../context/BookmarkContext';
import BlogList from '../components/BlogList';
import '../styles/BlogList.css';

/**
 * Home Page Component
 * Displays the main blog list with search and category filter functionality
 * Allows users to filter posts by title, author, or category
 */
const Home = () => {
  const { posts, getCategories } = useBlog();
  const { bookmarks, isBookmarked } = useBookmarks();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('All'); // 'All' | 'Bookmarks'
  const [sortBy, setSortBy] = useState('Latest'); // 'Latest' | 'Most Liked' | 'Most Commented'
  const [page, setPage] = useState(1);
  const pageSize = 6;

  const categories = getCategories();

  // Debug: Log posts for troubleshooting
  React.useEffect(() => {
    console.log('Home: Total posts:', posts.length, posts);
  }, [posts]);

  // Filter posts based on search query and category
  const filteredPosts = posts.filter((post) => {
    const title = typeof post.title === 'string' ? post.title : '';
    const author = typeof post.author === 'string' ? post.author : '';
    const category = typeof post.category === 'string' ? post.category : 'General';

    const matchesSearch = searchQuery.trim()
      ? title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        author.toLowerCase().includes(searchQuery.toLowerCase())
      : true;

    const matchesCategory = selectedCategory === 'All' || category === selectedCategory;
    const matchesBookmarks = viewMode === 'All' ? true : isBookmarked(post.id);
    return matchesSearch && matchesCategory && matchesBookmarks;
  });

  // Sort posts based on selection
  const sortedPosts = [...filteredPosts].sort((a, b) => {
    if (sortBy === 'Latest') {
      return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
    }
    if (sortBy === 'Most Liked') {
      return (b.likes?.length || 0) - (a.likes?.length || 0);
    }
    if (sortBy === 'Most Commented') {
      return (b.comments?.length || 0) - (a.comments?.length || 0);
    }
    return 0;
  });

  // Pagination
  const totalPages = Math.max(1, Math.ceil(sortedPosts.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pagedPosts = sortedPosts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  // Clear search
  const handleClearSearch = () => {
    setSearchQuery('');
  };

  // Reset page when filters change
  React.useEffect(() => {
    setPage(1);
  }, [searchQuery, selectedCategory, viewMode, sortBy]);

  return (
    <div className="home-page">
      {/* Page Header */}
      <header className="home-header">
        <h1 className="home-title">Welcome to React Blog</h1>
        <p className="home-subtitle">
          Discover amazing stories and share your own
        </p>
      </header>

      {/* Removed Reset Demo Content */}

      {/* View Tabs */}
      <div className="home-tabs">
        <button
          className={`home-tab ${viewMode === 'All' ? 'active' : ''}`}
          onClick={() => setViewMode('All')}
        >
          All Posts
        </button>
        <button
          className={`home-tab ${viewMode === 'Bookmarks' ? 'active' : ''}`}
          onClick={() => setViewMode('Bookmarks')}
          title={`Saved: ${bookmarks.length}`}
        >
          🔖 Bookmarks
        </button>
        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <label htmlFor="sortBy" style={{ fontWeight: 600 }}>Sort:</label>
          <select id="sortBy" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option>Latest</option>
            <option>Most Liked</option>
            <option>Most Commented</option>
          </select>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-container">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          {searchQuery && (
            <button className="search-clear" onClick={handleClearSearch}>
              ✕
            </button>
          )}
        </div>
        <p style={{ marginTop: '8px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Total posts: {posts.length} | Showing: {pagedPosts.length}
        </p>
      </div>

      {/* Category Filter */}
      <div className="category-filter">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results Info */}
      {(searchQuery || selectedCategory !== 'All') && (
        <p className="search-results-info">
          Found {filteredPosts.length} post{filteredPosts.length !== 1 ? 's' : ''}
        </p>
      )}

      {/* Blog List */}
      <BlogList posts={pagedPosts} />

      {/* Pagination Controls */}
      {sortedPosts.length > pageSize && (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', marginTop: '16px' }}>
          <button
            className="category-btn"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            ← Prev
          </button>
          <span style={{ fontWeight: 600 }}>
            Page {currentPage} of {totalPages}
          </span>
          <button
            className="category-btn"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
          >
            Next →
          </button>
        </div>
      )}

      {/* Recent Edits */}
      {useMemo(() => {
        const recent = posts
          .filter((p) => !!p.updatedAt)
          .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
          .slice(0, 5);
        if (recent.length === 0) return null;
        return (
          <div className="recent-edits">
            <h3 className="recent-title">Recent edits</h3>
            <ul className="recent-list">
              {recent.map((p) => (
                <li key={p.id} className="recent-item">
                  <span className="recent-name">{p.title}</span>
                  <span className="recent-meta">by {p.author}</span>
                  <span className="recent-time">
                    {new Date(p.updatedAt).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );
      }, [posts])}
    </div>
  );
};

export default Home;
