import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { useBlog } from '../context/BlogContext';
import { useAuth } from '../context/AuthContext';
import BlogDetail from '../components/BlogDetail';
import BlogForm from '../components/BlogForm';
import '../styles/BlogDetail.css';

/**
 * PostDetail Page Component
 * Displays full blog post details with edit, delete, like, and comment functionality
 * Toggles between view and edit modes
 */
const PostDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getPostById, updatePost, deletePost, toggleLike, addComment, deleteComment } = useBlog();

  const [post, setPost] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();

  // Load the post when component mounts or ID changes
  useEffect(() => {
    const foundPost = getPostById(id);
    if (foundPost) {
      setPost(foundPost);
    }
    setLoading(false);
  }, [id, getPostById]);

  // Enter edit mode if ?edit=1 and user is author
  useEffect(() => {
    const shouldEdit = searchParams.get('edit') === '1';
    if (shouldEdit && post) {
      setIsEditing(true);
    }
  }, [searchParams, post]);

  // Handle entering edit mode
  const handleEdit = () => {
    setIsEditing(true);
  };

  // Handle form submission for updates
  const handleUpdate = (formData) => {
    const success = updatePost(parseInt(id), formData);
    if (success) {
      // Refresh the post data
      const updatedPost = getPostById(id);
      setPost(updatedPost);
      setIsEditing(false);
      console.log('Post updated successfully!');
    } else {
      alert('Failed to update post. Please try again.');
    }
  };

  // Handle canceling edit mode
  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  // Handle deleting the post
  const handleDelete = () => {
    const success = deletePost(parseInt(id));
    if (success) {
      console.log('Post deleted successfully!');
      // Navigation is handled in BlogDetail component
    } else {
      alert('Failed to delete post. Please try again.');
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="post-detail-page">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading post...</p>
        </div>
      </div>
    );
  }

  // Post not found
  if (!post) {
    return (
      <div className="post-detail-page">
        <div className="not-found-state">
          <span className="not-found-icon">❌</span>
          <h2>Post Not Found</h2>
          <p>The post you're looking for doesn't exist or has been deleted.</p>
          <button onClick={() => navigate('/')} className="back-home-btn">
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="post-detail-page">
      {isEditing ? (
        // Edit Mode
        <div className="edit-mode">
          <header className="page-header">
            <h1 className="page-title">Edit Post</h1>
            <p className="page-subtitle">Update your blog post</p>
          </header>
          <div className="form-container">
            <BlogForm
              onSubmit={handleUpdate}
              initialData={post}
              submitButtonText="Update Post"
            />
            <button onClick={handleCancelEdit} className="cancel-edit-btn">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        // View Mode
        <div className="view-mode">
          <button onClick={() => navigate('/')} className="back-btn">
            ← Back to Posts
          </button>
          <BlogDetail
            post={post}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onToggleLike={toggleLike}
            onAddComment={addComment}
            onDeleteComment={deleteComment}
          />
        </div>
      )}
    </div>
  );
};

export default PostDetail;
