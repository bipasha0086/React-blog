import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';
import { useToast } from '../context/ToastContext';
import '../styles/BlogCard.css';

/**
 * BlogCard Component
 * Displays a single blog post preview in a card format
 * Shows title, author, date, content snippet, category, and likes
 * 
 * @param {Object} post - Blog post object
 * @param {number} post.id - Unique post identifier
 * @param {string} post.title - Post title
 * @param {string} post.author - Post author name
 * @param {string} post.content - Full post content
 * @param {string} post.createdAt - ISO date string of creation
 * @param {string} post.category - Post category
 * @param {Array} post.likes - Array of user IDs who liked the post
 * @param {Array} post.comments - Array of comments
 */
const BlogCard = ({ post }) => {
  // Format the date to a readable format
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const d = dateString ? new Date(dateString) : new Date();
    try {
      return d.toLocaleDateString(undefined, options);
    } catch {
      return '';
    }
  };

  // Create content snippet (first 100 characters + "...")
  const getContentSnippet = (content) => {
    if (typeof content !== 'string' || !content) return 'No content';
    if (content.length <= 100) {
      return content;
    }
    return content.substring(0, 100) + '...';
  };

  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { currentUser } = useAuth();
  const { showToast } = useToast();

  const onToggleBookmark = (e) => {
    e.preventDefault();
    toggleBookmark(post.id);
    showToast(isBookmarked(post.id) ? 'Removed bookmark' : 'Saved!', 'info');
  };

  return (
    <div className="blog-card" style={{ opacity: 1, transform: 'translateY(0)', display: 'flex' }}>
      <Link to={`/post/${post.id}`} className="blog-card-link">
        <div className="blog-card-content">
          {/* Quick Bookmark */}
          <button
            className={`card-bookmark ${isBookmarked(post.id) ? 'active' : ''}`}
            onClick={onToggleBookmark}
            title={isBookmarked(post.id) ? 'Remove bookmark' : 'Bookmark'}
          >
            🔖
          </button>
          {/* Quick Edit for author */}
          {currentUser && currentUser.username === post.author && (
            <Link
              to={`/post/${post.id}?edit=1`}
              className="card-edit"
              title="Quick edit"
              onClick={(e) => e.stopPropagation()}
            >
              ✏️
            </Link>
          )}
          {/* Post Title */}
          <h2 className="blog-card-title">{post.title}</h2>

          {/* Post Metadata */}
          <div className="blog-card-meta">
            <span className="blog-card-author">👤 {typeof post.author === 'string' ? post.author : ''}</span>
            <span className="blog-card-date">📅 {formatDate(post.createdAt)}</span>
            {post.category && (
              <span className={`blog-card-category cat-${String(post.category).toLowerCase()}`}>🏷️ {post.category}</span>
            )}
          </div>

          {/* Content Snippet */}
          <p className="blog-card-snippet">{getContentSnippet(post.content)}</p>

          {/* Card Footer with Stats */}
          <div className="blog-card-footer">
            <span className="blog-card-read-more">Read more →</span>
            <div className="blog-card-stats">
              <span className="stat-item">❤️ {post.likes?.length || 0}</span>
              <span className="stat-item">💬 {post.comments?.length || 0}</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default BlogCard;
