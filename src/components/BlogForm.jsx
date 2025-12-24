import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/BlogForm.css';

/**
 * BlogForm Component
 * Reusable form for creating and editing blog posts
 * Uses controlled inputs with validation
 * 
 * @param {Function} onSubmit - Callback function when form is submitted
 * @param {Object} initialData - Initial form data for editing (optional)
 * @param {string} submitButtonText - Text for submit button (default: "Publish Post")
 */
const BlogForm = ({ onSubmit, initialData = null, submitButtonText = 'Publish Post' }) => {
  const { currentUser } = useAuth();
  // Form state with controlled inputs
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    author: '',
    category: 'General',
  });

  // Error state for validation
  const [errors, setErrors] = useState({});

  // Character count state for textarea
  const [contentLength, setContentLength] = useState(0);

  // Category options
  const categories = ['General', 'Technology', 'Lifestyle', 'Travel', 'Food', 'Health', 'Business', 'Other'];

  // Populate form with initial data if editing
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        content: initialData.content || '',
        author: initialData.author || currentUser?.username || '',
        category: initialData.category || 'General',
      });
      setContentLength(initialData.content?.length || 0);
    } else if (currentUser && !initialData) {
      // Set author for new posts
      setFormData((prev) => ({
        ...prev,
        author: currentUser.username,
      }));
    }
  }, [initialData, currentUser]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Update content length for textarea
    if (name === 'content') {
      setContentLength(value.length);
    }

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  // Validate form data
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.trim().length < 3) {
      newErrors.title = 'Title must be at least 3 characters';
    }

    if (!formData.content.trim()) {
      newErrors.content = 'Content is required';
    } else if (formData.content.trim().length < 10) {
      newErrors.content = 'Content must be at least 10 characters';
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Author name is required';
    } else if (formData.author.trim().length < 2) {
      newErrors.author = 'Author name must be at least 2 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate before submitting
    if (!validateForm()) {
      return;
    }

    // Trim whitespace and submit
    const cleanedData = {
      title: formData.title.trim(),
      content: formData.content.trim(),
      author: formData.author.trim(),
      category: formData.category,
    };

    onSubmit(cleanedData);
  };

  return (
    <form className="blog-form" onSubmit={handleSubmit}>
      {/* Title Input */}
      <div className="form-group">
        <label htmlFor="title" className="form-label">
          Title <span className="required">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={`form-input ${errors.title ? 'form-input-error' : ''}`}
          placeholder="Enter an engaging title..."
          maxLength="100"
        />
        {errors.title && <span className="form-error">{errors.title}</span>}
      </div>

      {/* Author Input */}
      <div className="form-group">
        <label htmlFor="author" className="form-label">
          Author <span className="required">*</span>
        </label>
        <input
          type="text"
          id="author"
          name="author"
          value={formData.author}
          onChange={handleChange}
          className={`form-input ${errors.author ? 'form-input-error' : ''}`}
          placeholder="Your name..."
          maxLength="50"
        />
        {errors.author && <span className="form-error">{errors.author}</span>}
      </div>

      {/* Category Select */}
      <div className="form-group">
        <label htmlFor="category" className="form-label">
          Category
        </label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="form-select"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Content Textarea */}
      <div className="form-group">
        <label htmlFor="content" className="form-label">
          Content <span className="required">*</span>
        </label>
        <textarea
          id="content"
          name="content"
          value={formData.content}
          onChange={handleChange}
          className={`form-textarea ${errors.content ? 'form-input-error' : ''}`}
          placeholder="Write your blog content here..."
          rows="12"
        />
        <div className="form-footer">
          {errors.content && <span className="form-error">{errors.content}</span>}
          <span className="character-count">{contentLength} characters</span>
        </div>
      </div>

      {/* Submit Button */}
      <button type="submit" className="form-submit-btn">
        {submitButtonText}
      </button>
    </form>
  );
};

export default BlogForm;
