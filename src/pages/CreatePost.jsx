import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBlog } from '../context/BlogContext';
import { useAuth } from '../context/AuthContext';
import BlogForm from '../components/BlogForm';
import '../styles/BlogForm.css';

/**
 * CreatePost Page Component
 * Provides a form to create new blog posts
 * Redirects to home page after successful creation
 */
const CreatePost = () => {
  const navigate = useNavigate();
  const { addPost } = useBlog();
  const { currentUser } = useAuth();

  // Handle form submission
  const handleSubmit = (formData) => {
    // Add the new post using context with current user as author
    const postData = {
      ...formData,
      author: currentUser.username,
      authorId: currentUser.id,
    };
    const newPost = addPost(postData);

    // Show success message (you can enhance this with a toast notification)
    console.log('Post created successfully!', newPost);

    // Force navigation to home with state update
    setTimeout(() => {
      navigate('/', { replace: true });
      window.scrollTo(0, 0);
    }, 100);
  };

  return (
    <div className="create-post-page">
      {/* Page Header */}
      <header className="page-header">
        <h1 className="page-title">Create New Post</h1>
        <p className="page-subtitle">
          Share your thoughts and ideas with the world
        </p>
      </header>

      {/* Blog Form */}
      <div className="form-container">
        <BlogForm onSubmit={handleSubmit} submitButtonText="Publish Post" />
      </div>
    </div>
  );
};

export default CreatePost;
