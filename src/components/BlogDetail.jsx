import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';
import { useToast } from '../context/ToastContext';
import ReadingProgress from './ReadingProgress';
import Comments from './Comments';
import '../styles/BlogDetail.css';

/**
 * BlogDetail Component
 * Displays full blog post content with edit, delete, like, and comment options
 * 
 * @param {Object} post - Blog post object
 * @param {Function} onEdit - Callback function to enter edit mode
 * @param {Function} onDelete - Callback function to delete the post
 * @param {Function} onToggleLike - Callback function to toggle like
 * @param {Function} onAddComment - Callback function to add comment
 * @param {Function} onDeleteComment - Callback function to delete comment
 */
const BlogDetail = ({ post, onEdit, onDelete, onToggleLike, onAddComment, onDeleteComment }) => {
  const navigate = useNavigate();
  const { currentUser, isAuthenticated } = useAuth();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { showToast } = useToast();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const isLiked = currentUser && post.likes?.includes(currentUser.id);
  const likesCount = post.likes?.length || 0;

  // Format date to readable format
  const formatDate = (dateString) => {
    const options = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Handle delete button click
  const handleDeleteClick = () => {
    setShowDeleteConfirm(true);
  };

  // Confirm deletion
  const handleConfirmDelete = () => {
    onDelete();
    navigate('/');
  };

  // Cancel deletion
  const handleCancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  // Format content with paragraph breaks
  const formatContent = (content) => {
    return content.split('\n').map((paragraph, index) => (
      <p key={index}>{paragraph}</p>
    ));
  };

  const sharePost = async () => {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Link copied to clipboard!', 'success');
    } catch {
      showToast('Unable to copy link', 'error');
    }
  };

  return (
    <article className="blog-detail">
      <ReadingProgress />
      {/* Post Header */}
      <header className="blog-detail-header">
        <h1 className="blog-detail-title">{post.title}</h1>
        
        <div className="blog-detail-meta">
          <span className="blog-detail-author">
            <span className="meta-icon">👤</span>
            {post.author}
          </span>
          <span className="blog-detail-date">
            <span className="meta-icon">📅</span>
            {formatDate(post.createdAt)}
          </span>
          {post.category && (
            <span className={`blog-detail-category cat-${post.category.toLowerCase()}`}>
              <span className="meta-icon">🏷️</span>
              {post.category}
            </span>
          )}
          {post.updatedAt && (
            <span className="blog-detail-updated">
              <span className="meta-icon">✏️</span>
              Updated: {formatDate(post.updatedAt)}
            </span>
          )}
        </div>
      </header>
      {/* Like & Quick Actions */}
      <div className="blog-detail-engagement">
        <button
          onClick={() => isAuthenticated && onToggleLike(post.id, currentUser.id)}
          className={`like-btn ${isLiked ? 'liked' : ''}`}
          disabled={!isAuthenticated}
          title={isAuthenticated ? (isLiked ? 'Unlike' : 'Like') : 'Login to like'}
        >
          {isLiked ? '❤️' : '🤍'} {likesCount} {likesCount === 1 ? 'Like' : 'Likes'}
        </button>
        <button
          onClick={sharePost}
          className="action-btn"
          title="Copy link"
        >
          🔗 Share
        </button>
        <button
          onClick={() => { toggleBookmark(post.id); showToast(isBookmarked(post.id) ? 'Removed bookmark' : 'Saved!', 'info'); }}
          className={`action-btn ${isBookmarked(post.id) ? 'edit-btn' : ''}`}
          title={isBookmarked(post.id) ? 'Remove bookmark' : 'Save for later'}
        >
          {isBookmarked(post.id) ? '🔖 Bookmarked' : '🔖 Bookmark'}
        </button>
      </div>

      {/* Action Buttons */}
      {isAuthenticated && (
        <div className="blog-detail-actions">
          <button onClick={onEdit} className="action-btn edit-btn">
            ✏️ Edit Post
          </button>
          <button onClick={handleDeleteClick} className="action-btn delete-btn">
            🗑️ Delete Post
          </button>
        </div>
      )}

      {/* Comments Section */}
      <Comments
        postId={post.id}
        comments={post.comments || []}
        onAddComment={onAddComment}
        onDeleteComment={onDeleteComment}
      />

      {currentUser && currentUser.username === post.author && (
        <div className="action-buttons">
          <button onClick={onEdit} className="action-btn edit-btn">
            ✏️ Edit Post
          </button>
          <button onClick={handleDeleteClick} className="action-btn delete-btn">
            🗑️ Delete Post
          </button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="delete-modal-overlay">
          <div className="delete-modal">
            <h3>Confirm Deletion</h3>
            <p>Are you sure you want to delete this post? This action cannot be undone.</p>
            <div className="delete-modal-actions">
              <button onClick={handleCancelDelete} className="modal-btn cancel-btn">
                Cancel
              </button>
              <button onClick={handleConfirmDelete} className="modal-btn confirm-btn">
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </article>
  );
};

export default BlogDetail;
