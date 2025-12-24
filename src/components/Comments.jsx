import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/Comments.css';

/**
 * Comments Component
 * Displays and manages comments on blog posts
 */
const Comments = ({ postId, comments = [], onAddComment, onDeleteComment }) => {
  const { currentUser, isAuthenticated } = useAuth();
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;

    return date.toLocaleDateString();
  };

  // Handle comment submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!commentText.trim()) return;

    setIsSubmitting(true);

    const commentData = {
      text: commentText.trim(),
      author: currentUser.username,
      authorId: currentUser.id,
      avatar: currentUser.avatar,
    };

    setTimeout(() => {
      onAddComment(postId, commentData);
      setCommentText('');
      setIsSubmitting(false);
    }, 300);
  };

  // Handle delete comment
  const handleDelete = (commentId) => {
    if (window.confirm('Delete this comment?')) {
      onDeleteComment(postId, commentId);
    }
  };

  return (
    <div className="comments-section">
      <h3 className="comments-title">
        💬 Comments ({comments.length})
      </h3>

      {/* Comment Form */}
      {isAuthenticated ? (
        <form className="comment-form" onSubmit={handleSubmit}>
          <div className="comment-input-wrapper">
            <span className="comment-avatar">{currentUser.avatar}</span>
            <textarea
              className="comment-input"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              rows="3"
              disabled={isSubmitting}
            />
          </div>
          <button
            type="submit"
            className="comment-submit-btn"
            disabled={!commentText.trim() || isSubmitting}
          >
            {isSubmitting ? 'Posting...' : 'Post Comment'}
          </button>
        </form>
      ) : (
        <div className="comment-login-prompt">
          <p>Please login to comment</p>
        </div>
      )}

      {/* Comments List */}
      <div className="comments-list">
        {comments.length === 0 ? (
          <div className="no-comments">
            <p>No comments yet. Be the first to comment!</p>
          </div>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <div className="comment-header">
                <span className="comment-avatar">{comment.avatar || '👤'}</span>
                <div className="comment-info">
                  <span className="comment-author">{comment.author}</span>
                  <span className="comment-date">{formatDate(comment.createdAt)}</span>
                </div>
                {currentUser && currentUser.id === comment.authorId && (
                  <button
                    className="comment-delete-btn"
                    onClick={() => handleDelete(comment.id)}
                    title="Delete comment"
                  >
                    🗑️
                  </button>
                )}
              </div>
              <p className="comment-text">{comment.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Comments;
